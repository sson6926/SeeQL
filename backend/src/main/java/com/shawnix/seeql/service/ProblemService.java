package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemDetailResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSampleCase;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.dto.response.topic.TopicRefResponse;
import com.shawnix.seeql.dto.response.user.UserRefResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.ProblemTopic;
import com.shawnix.seeql.entity.Topic;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.ProblemTopicRepository;
import com.shawnix.seeql.repository.SchemaRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.repository.TopicRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Pageable;

import java.time.LocalDateTime;
import com.shawnix.seeql.enums.Difficulty;
import java.util.Comparator;
import java.util.List;
import java.util.Set;
import java.util.Map;
import java.util.UUID;
import com.shawnix.seeql.util.ProblemSlug;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProblemService {

    private final ProblemRepository problemRepository;
    private final UserRepository userRepository;
    private final MinioService minioService;
    private final TopicRepository topicRepository;
    private final ProblemTopicRepository problemTopicRepository;
    private final SchemaRepository schemaRepository;
    private final TestCaseRepository testCaseRepository;
    private final com.shawnix.seeql.repository.ProblemDialectRepository problemDialectRepository;

    @Transactional
    public ProblemResponse createProblem(CreateProblemRequest request, Long creatorId) {
        String requestedSlug = ProblemSlug.normalize(request.getSlug());
        if (request.getSlug() != null && !request.getSlug().isBlank()
                && (requestedSlug.isEmpty() || requestedSlug.length() > 300)) {
            throw new AppException(ErrorCode.INVALID_SLUG);
        }
        User createdBy = userRepository.findByIdAndDeletedAtIsNull(creatorId)
            .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        Problem problem = Problem.builder()
            .title(request.getTitle())
            .slug("__pending__" + UUID.randomUUID())
            .contentKey(null)
            .questionType(request.getQuestionType())
            .difficulty(request.getDifficulty())
            .status(request.getStatus())
            .timeLimit(request.getTimeLimit())
            .createdBy(createdBy)
            .build();

        Problem savedProblem = problemRepository.save(problem);
        String slug = requestedSlug.isEmpty()
                ? ProblemSlug.fromTitle(request.getTitle(), savedProblem.getId()) : requestedSlug;
        if (problemRepository.existsBySlug(slug)) throw new AppException(ErrorCode.SLUG_CONFLICT);
        savedProblem.setSlug(slug);
        replaceTopics(savedProblem, request.getTopicIds() == null ? Set.of() : request.getTopicIds());

        String contentKey = "problems/" + savedProblem.getId() + "/content.txt";
        minioService.saveText(request.getContent(), contentKey);
        savedProblem.setContentKey(contentKey);
        return toResponse(savedProblem);
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ProblemSummaryResponse> searchProblems(Long topicId, Difficulty difficulty,
                                                                      String keyword, Pageable pageable) {
        if (topicId != null && !topicRepository.existsById(topicId)) {
            throw new AppException(ErrorCode.TOPIC_NOT_FOUND);
        }
        String normalizedKeyword = keyword == null || keyword.isBlank() ? null : keyword.trim();
        var page = problemRepository.search(topicId, difficulty, normalizedKeyword, pageable);
        var topics = getTopicSummaries(page.getContent().stream().map(Problem::getId).toList());
        return PaginationResponse.from(page,
                problem -> toSummary(problem, topics.getOrDefault(problem.getId(), List.of())));
    }

    public ProblemResponse getProblemById(Long id) {
        Problem problem = getProblemEntity(id);
        requirePublished(problem);
        return toResponse(problem);
    }

    public ProblemDetailResponse getProblemBySlug(String slug) {
        Problem problem = problemRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        requirePublished(problem);
        return toDetail(problem);
    }

    // Unpublished problems must be indistinguishable from missing ones.
    private void requirePublished(Problem problem) {
        if (problem.getStatus() != QuestionStatus.PUBLISHED) {
            throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        }
    }

    @Transactional
    public ProblemResponse updateProblem(Long id, UpdateProblemRequest request) {
        Problem problem = lockProblem(id);

        if (request.getTitle() != null) {
            problem.setTitle(request.getTitle());
        }
        if (request.getQuestionType() != null) {
            problem.setQuestionType(request.getQuestionType());
        }
        if (request.getDifficulty() != null) {
            problem.setDifficulty(request.getDifficulty());
        }
        if (request.getStatus() != null) {
            problem.setStatus(request.getStatus());
        }
        if (request.getTimeLimit() != null) {
            problem.setTimeLimit(request.getTimeLimit());
        }

        if (request.getTopicIds() != null) {
            replaceTopics(problem, request.getTopicIds());
        }

        if (request.getContent() != null) {
            String contentKey = problem.getContentKey() == null
                    ? "problems/" + id + "/content.txt" : problem.getContentKey();
            minioService.saveText(request.getContent(), contentKey);
            problem.setContentKey(contentKey);
        }

        return toResponse(problem);
    }

    @Transactional
    public void deleteProblem(Long id) {
        Problem problem = lockProblem(id);
        problem.setDeletedAt(LocalDateTime.now());
        problemRepository.save(problem);
    }

    @Transactional
    public void updateSolution(Long problemId, String solutionSql) {
        Problem problem = lockProblem(problemId);
        // A fixed key keeps the write idempotent: overwriting the same object
        // instead of leaving the previous one orphaned in the bucket.
        String solutionObjectKey = solutionKey(problemId);
        minioService.saveText(solutionSql, solutionObjectKey);
        problem.setSolutionQueryKey(solutionObjectKey);
    }

    public String getSolution(Long problemId) {
        Problem problem = getProblemEntity(problemId);
        String key = problem.getSolutionQueryKey();
        if (key == null) {
            throw new AppException(ErrorCode.SOLUTION_NOT_FOUND);
        }
        return minioService.readText(key);
    }

    private String solutionKey(Long problemId) {
        return "problems/" + problemId + "/solutions/solution.sql";
    }

    private Problem getProblemEntity(Long id) {
        return problemRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private Problem lockProblem(Long id) {
        return problemRepository.findActiveByIdForUpdate(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private void replaceTopics(Problem problem, Set<Long> topicIds) {
        List<Topic> topics = topicRepository.findAllById(topicIds);
        if (topics.size() != topicIds.size()) throw new AppException(ErrorCode.TOPIC_NOT_FOUND);

        List<ProblemTopic> existing = problemTopicRepository.findAllByProblem_Id(problem.getId());
        Set<Long> existingIds = existing.stream().map(pt -> pt.getTopic().getId()).collect(Collectors.toSet());
        problemTopicRepository.deleteAll(existing.stream()
                .filter(pt -> !topicIds.contains(pt.getTopic().getId())).toList());
        problemTopicRepository.saveAll(topics.stream()
                .filter(topic -> !existingIds.contains(topic.getId()))
                .map(topic -> ProblemTopic.builder().problem(problem).topic(topic).build()).toList());
    }

    private ProblemResponse toResponse(Problem problem) {
        return ProblemResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .slug(problem.getSlug())
                .content(minioService.readText(problem.getContentKey()))
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .status(problem.getStatus())
                .timeLimit(problem.getTimeLimit())
                .createdAt(problem.getCreatedAt())
                .author(UserRefResponse.builder()
                        .id(problem.getCreatedBy().getId())
                        .name(problem.getCreatedBy().getName())
                        .build())
                .topics(getTopicSummaries(List.of(problem.getId())).getOrDefault(problem.getId(), List.of()))
                .build();
    }

    private ProblemDetailResponse toDetail(Problem problem) {
        String schema = schemaRepository.findByProblem_Id(problem.getId())
                .map(entity -> minioService.readText(entity.getSchemaContentKey()))
                .orElse(null);

        List<ProblemSampleCase> sampleTestCases = testCaseRepository
                .findByProblem_IdAndIsSampleTrueOrderById(problem.getId()).stream()
                .map(testCase -> ProblemSampleCase.builder()
                        .id(testCase.getId())
                        .seed(testCase.getSeedDataKey() == null
                                ? null : minioService.readText(testCase.getSeedDataKey()))
                        .build())
                .toList();

        List<com.shawnix.seeql.enums.SqlDialect> supportedDialects = problemDialectRepository
                .findByProblem_IdAndIsActiveTrue(problem.getId()).stream()
                .map(com.shawnix.seeql.entity.ProblemDialect::getDialect)
                .toList();

        return ProblemDetailResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .slug(problem.getSlug())
                .content(minioService.readText(problem.getContentKey()))
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .status(problem.getStatus())
                .timeLimit(problem.getTimeLimit())
                .createdAt(problem.getCreatedAt())
                .author(UserRefResponse.builder()
                        .id(problem.getCreatedBy().getId())
                        .name(problem.getCreatedBy().getName())
                        .build())
                .topics(getTopicSummaries(List.of(problem.getId())).getOrDefault(problem.getId(), List.of()))
                .schema(schema)
                .sampleTestCases(sampleTestCases)
                .supportedDialects(supportedDialects)
                .build();
    }

    private ProblemSummaryResponse toSummary(Problem problem, List<TopicRefResponse> topics) {
        return ProblemSummaryResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .slug(problem.getSlug())
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .topics(topics)
                .build();
    }

    private Map<Long, List<TopicRefResponse>> getTopicSummaries(List<Long> problemIds) {
        if (problemIds.isEmpty()) return Map.of();
        return problemTopicRepository.findWithTopicsByProblemIds(problemIds).stream()
                .sorted(Comparator.comparing(pt -> pt.getTopic().getName(), String.CASE_INSENSITIVE_ORDER))
                .collect(Collectors.groupingBy(pt -> pt.getProblem().getId(), Collectors.mapping(
                        pt -> TopicRefResponse.builder().id(pt.getTopic().getId())
                                .name(pt.getTopic().getName()).build(), Collectors.toList())));
    }
}
