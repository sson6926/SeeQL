package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.dto.response.topic.TopicSummaryResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.ProblemTopic;
import com.shawnix.seeql.entity.Schema;
import com.shawnix.seeql.entity.Topic;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.ProblemTopicRepository;
import com.shawnix.seeql.repository.SchemaRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.repository.TopicRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import com.shawnix.seeql.enums.Difficulty;
import java.util.Comparator;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class ProblemService {

    private final ProblemRepository problemRepository;
    private final UserRepository userRepository;
    private final MinioService minioService;
    private final SchemaRepository schemaRepository;
    private final TopicRepository topicRepository;
    private final ProblemTopicRepository problemTopicRepository;

    @Transactional
    public ProblemResponse createProblem(CreateProblemRequest request, Long creatorId) {
        User createdBy = userRepository.findByIdAndDeletedAtIsNull(creatorId)
            .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        Problem problem = Problem.builder()
            .title(request.getTitle())
            .contentKey(null)
            .questionType(request.getQuestionType())
            .difficulty(request.getDifficulty())
            .status(request.getStatus())
            .timeLimit(request.getTimeLimit())
            .createdById(createdBy.getId())
            .build();

        Problem savedProblem = problemRepository.save(problem);
        replaceTopics(savedProblem.getId(), request.getTopicIds() == null ? Set.of() : request.getTopicIds());

        String content = "problems/" + savedProblem.getId() + "/content.txt";
        minioService.saveText(request.getContent(), content);
        savedProblem.setContentKey(content);

        return toResponse(problemRepository.save(savedProblem));
    }

    public String addSchema(Long problemId, MultipartFile file) {
        Problem problem = getProblemEntity(problemId);

        String filename = "schema.sql";
        String objectKey = "problems/" + problemId + "/schema/" + filename;
        minioService.uploadFile(file, objectKey);

        Schema schema = Schema.builder()
            .problemId(problem.getId())
            .name(filename)
            .schemaContentKey(objectKey)
            .build();

        schemaRepository.save(schema);
        return objectKey;
    }

    public String addSchemaFromText(Long problemId, String name, String content) {
        Problem problem = getProblemEntity(problemId);


        String filename = "schema.sql";
        String objectKey = "problems/" + problemId + "/schema/" + filename;

        minioService.saveText(content, objectKey);

        Schema schema = Schema.builder()
            .problemId(problem.getId())
            .name(filename)
            .schemaContentKey(objectKey)
            .build();

        schemaRepository.save(schema);
        return objectKey;
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ProblemSummaryResponse> searchProblems(Long topicId, Difficulty difficulty,
                                                                      String keyword, Pageable pageable) {
        if (topicId != null && !topicRepository.existsById(topicId)) {
            throw new AppException(ErrorCode.TOPIC_NOT_FOUND);
        }
        String normalizedKeyword = keyword == null || keyword.isBlank() ? null : keyword.trim();
        return PaginationResponse.from(problemRepository.search(topicId, difficulty, normalizedKeyword, pageable),
                this::toSummary);
    }

    public ProblemResponse getProblemById(Long id) {
        return toResponse(getProblemEntity(id));
    }

    @Transactional
    public ProblemResponse updateProblem(Long id, UpdateProblemRequest request) {
        Problem problem = getProblemEntity(id);
        String content = problem.getContentKey();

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

        Problem savedProblem = problemRepository.save(problem);

        if (request.getTopicIds() != null) {
            replaceTopics(savedProblem.getId(), request.getTopicIds());
        }

        if (request.getContent() != null) {
            minioService.saveText(request.getContent(), content);
        }

        return toResponse(savedProblem);
    }

    public void deleteProblem(Long id) {
        Problem problem = getProblemEntity(id);
        problem.setDeletedAt(LocalDateTime.now());
        problemRepository.save(problem);
    }

    private Problem getProblemEntity(Long id) {
        return problemRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
    }

    private void replaceTopics(Long problemId, Set<Long> topicIds) {
        if (topicRepository.findAllById(topicIds).size() != topicIds.size()) {
            throw new AppException(ErrorCode.TOPIC_NOT_FOUND);
        }

        problemTopicRepository.deleteAllByProblemId(problemId);
        problemTopicRepository.saveAll(topicIds.stream()
                .map(topicId -> ProblemTopic.builder()
                        .problemId(problemId)
                        .topicId(topicId)
                        .build())
                .toList());
    }

    private ProblemResponse toResponse(Problem problem) {
        return ProblemResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
            .content(minioService.readText(problem.getContentKey()))
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .status(problem.getStatus())
                .timeLimit(problem.getTimeLimit())
                .createdAt(problem.getCreatedAt())
                .createdById(problem.getCreatedById())
                .topics(getTopicSummaries(problem.getId()))
                .build();
    }

    private ProblemSummaryResponse toSummary(Problem problem) {
        return ProblemSummaryResponse.builder()
                .id(problem.getId())
                .title(problem.getTitle())
                .questionType(problem.getQuestionType())
                .difficulty(problem.getDifficulty())
                .topics(getTopicSummaries(problem.getId()))
                .build();
    }

    private List<TopicSummaryResponse> getTopicSummaries(Long problemId) {
        List<Long> topicIds = problemTopicRepository.findAllByProblemId(problemId).stream()
                .map(ProblemTopic::getTopicId)
                .toList();

        return topicRepository.findAllById(topicIds).stream()
                .sorted(Comparator.comparing(Topic::getName, String.CASE_INSENSITIVE_ORDER))
                .map(topic -> TopicSummaryResponse.builder()
                        .id(topic.getId())
                        .name(topic.getName())
                        .build())
                .toList();
    }

}
