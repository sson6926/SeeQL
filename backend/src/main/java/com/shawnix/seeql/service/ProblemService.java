package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.dto.request.problem.CreateProblemRequest;
import com.shawnix.seeql.dto.request.problem.UpdateProblemRequest;
import com.shawnix.seeql.dto.response.problem.ProblemDetailResponse;
import com.shawnix.seeql.dto.response.problem.ProblemResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSampleCase;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.dto.response.topic.TopicRefResponse;
import com.shawnix.seeql.dto.response.user.UserRefResponse;
import com.shawnix.seeql.entity.Problem;
import com.shawnix.seeql.entity.ProblemDialect;
import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ProblemDialectRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.ProblemTopicRepository;
import com.shawnix.seeql.repository.SchemaRepository;
import com.shawnix.seeql.repository.TestCaseRepository;
import com.shawnix.seeql.repository.TopicRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProblemService {

    private final ProblemRepository problemRepository;
    private final TopicRepository topicRepository;
    private final ProblemTopicRepository problemTopicRepository;
    private final TestCaseRepository testCaseRepository;
    private final SchemaRepository schemaRepository;
    private final ProblemDialectRepository problemDialectRepository;
    private final MinioService minioService;
    private final AdminProblemService adminProblemService;

    public PaginationResponse<ProblemSummaryResponse> searchProblems(
            Long topicId,
            Difficulty difficulty,
            SqlDialect dialect,
            String keyword,
            Pageable pageable
    ) {
        if (topicId != null && !topicRepository.existsById(topicId)) {
            throw new AppException(ErrorCode.TOPIC_NOT_FOUND);
        }
        String normalizedKeyword = (keyword == null || keyword.isBlank()) ? null : keyword.trim();
        Page<Problem> page = problemRepository.search(topicId, difficulty, dialect, normalizedKeyword, pageable);

        List<Long> problemIds = page.getContent().stream().map(Problem::getId).toList();
        Map<Long, List<TopicRefResponse>> topicsMap = getTopicSummaries(problemIds);

        return PaginationResponse.from(page, problem -> toSummary(problem, topicsMap.getOrDefault(problem.getId(), List.of())));
    }

    public PaginationResponse<ProblemSummaryResponse> searchProblems(
            Long topicId,
            Difficulty difficulty,
            String keyword,
            Pageable pageable
    ) {
        return searchProblems(topicId, difficulty, null, keyword, pageable);
    }

    public ProblemResponse getProblemById(Long id) {
        Problem problem = problemRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        requirePublished(problem);
        return toResponse(problem);
    }

    public ProblemDetailResponse getProblemBySlug(String slug) {
        return getProblemBySlug(slug, null);
    }

    public ProblemDetailResponse getProblemBySlug(String slug, SqlDialect requestedDialect) {
        Problem problem = problemRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        requirePublished(problem);
        return toDetail(problem, requestedDialect);
    }

    // --- Backward compatibility delegates (to AdminProblemService) ---

    @Transactional
    public ProblemResponse createProblem(CreateProblemRequest request, Long creatorId) {
        var detail = adminProblemService.createProblem(request, creatorId);
        Problem problem = problemRepository.findById(detail.getId())
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return toResponse(problem);
    }

    @Transactional
    public ProblemResponse updateProblem(Long id, UpdateProblemRequest request) {
        adminProblemService.updateProblem(id, request);
        Problem problem = problemRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        return toResponse(problem);
    }

    @Transactional
    public void deleteProblem(Long id) {
        adminProblemService.deleteProblem(id);
    }

    @Transactional
    public void updateSolution(Long problemId, String solutionSql) {
        adminProblemService.saveSolution(problemId, SqlDialect.MYSQL, solutionSql);
    }

    public String getSolution(Long problemId) {
        return adminProblemService.getSolution(problemId, SqlDialect.MYSQL);
    }

    // --- Helpers ---

    private void requirePublished(Problem problem) {
        if (problem.getStatus() != QuestionStatus.PUBLISHED) {
            throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        }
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

    private ProblemDetailResponse toDetail(Problem problem, SqlDialect requestedDialect) {
        List<ProblemDialect> activeDialects = problemDialectRepository.findByProblem_IdAndIsActiveTrue(problem.getId());

        List<SqlDialect> supportedDialects = activeDialects.stream()
                .map(ProblemDialect::getDialect)
                .toList();

        ProblemDialect selectedDialect = null;
        if (requestedDialect != null) {
            selectedDialect = activeDialects.stream()
                    .filter(pd -> pd.getDialect() == requestedDialect)
                    .findFirst()
                    .orElse(null);
        }

        if (selectedDialect == null && !activeDialects.isEmpty()) {
            selectedDialect = activeDialects.stream()
                    .filter(pd -> pd.getDialect() == SqlDialect.MYSQL)
                    .findFirst()
                    .orElse(activeDialects.get(0));
        }

        String schema = null;
        List<ProblemSampleCase> sampleTestCases = List.of();
        SqlDialect currentDialect = null;

        if (selectedDialect != null) {
            currentDialect = selectedDialect.getDialect();
            if (selectedDialect.getSchemaContentKey() != null && !selectedDialect.getSchemaContentKey().isBlank()) {
                schema = minioService.readText(selectedDialect.getSchemaContentKey());
            }
            sampleTestCases = testCaseRepository
                    .findByDialect_IdAndIsSampleTrueOrderByOrderIndexAscIdAsc(selectedDialect.getId()).stream()
                    .map(tc -> ProblemSampleCase.builder()
                            .id(tc.getId())
                            .seed(tc.getSeedDataKey() != null ? minioService.readText(tc.getSeedDataKey()) : null)
                            .build())
                    .toList();
        } else {
            // Fallback for legacy problems (e.g. unit tests without ProblemDialect)
            schema = schemaRepository.findByProblem_Id(problem.getId())
                    .map(s -> minioService.readText(s.getSchemaContentKey()))
                    .orElse(null);
            sampleTestCases = testCaseRepository.findByProblem_IdAndIsSampleTrueOrderById(problem.getId()).stream()
                    .map(tc -> ProblemSampleCase.builder()
                            .id(tc.getId())
                            .seed(tc.getSeedDataKey() != null ? minioService.readText(tc.getSeedDataKey()) : null)
                            .build())
                    .toList();
            if (schema != null && supportedDialects.isEmpty()) {
                supportedDialects = List.of(SqlDialect.MYSQL);
                currentDialect = SqlDialect.MYSQL;
            }
        }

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
                .currentDialect(currentDialect)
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

