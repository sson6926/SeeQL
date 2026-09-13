package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.topic.CreateTopicRequest;
import com.shawnix.seeql.dto.request.topic.UpdateTopicRequest;
import com.shawnix.seeql.dto.response.topic.TopicResponse;
import com.shawnix.seeql.dto.response.problem.ProblemSummaryResponse;
import com.shawnix.seeql.dto.common.PaginationResponse;
import com.shawnix.seeql.entity.Topic;
import com.shawnix.seeql.entity.ProblemTopic;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.TopicRepository;
import com.shawnix.seeql.repository.ProblemRepository;
import com.shawnix.seeql.repository.ProblemTopicRepository;
import com.shawnix.seeql.enums.Difficulty;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class TopicService {

    private final TopicRepository topicRepository;
    private final ProblemRepository problemRepository;
    private final ProblemTopicRepository problemTopicRepository;
    private final ProblemService problemService;

    @Transactional
    public TopicResponse createTopic(CreateTopicRequest request) {
        String name = request.getName().trim();
        if (topicRepository.existsByNameIgnoreCase(name)) {
            throw new AppException(ErrorCode.TOPIC_EXISTED);
        }

        Topic topic = Topic.builder()
                .name(name)
                .build();

        return toResponse(topicRepository.save(topic));
    }

    @Transactional(readOnly = true)
    public List<TopicResponse> getAllTopics() {
        return topicRepository.findAllByOrderByNameAsc().stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public TopicResponse getTopicById(Long id) {
        return toResponse(getTopicEntity(id));
    }

    @Transactional
    public TopicResponse updateTopic(Long id, UpdateTopicRequest request) {
        Topic topic = getTopicEntity(id);
        String name = request.getName().trim();

        if (topicRepository.existsByNameIgnoreCaseAndIdNot(name, id)) {
            throw new AppException(ErrorCode.TOPIC_EXISTED);
        }

        topic.setName(name);
        return toResponse(topicRepository.save(topic));
    }

    @Transactional
    public void deleteTopic(Long id) {
        Topic topic = getTopicEntity(id);
        problemTopicRepository.deleteAllByTopic_Id(id);
        topicRepository.delete(topic);
    }

    @Transactional
    public void addProblems(Long topicId, Set<Long> problemIds) {
        Topic topic = getTopicEntity(topicId);
        if (problemIds.isEmpty()) return;
        var problems = problemRepository.findActiveByIdsForUpdate(problemIds);
        if (problems.size() != problemIds.size()) throw new AppException(ErrorCode.PROBLEM_NOT_FOUND);
        if (problemTopicRepository.existsByTopic_IdAndProblem_IdIn(topicId, problemIds)) {
            throw new AppException(ErrorCode.PROBLEM_ALREADY_IN_TOPIC);
        }
        List<ProblemTopic> relations = problems.stream()
                .map(problem -> ProblemTopic.builder().problem(problem).topic(topic).build()).toList();
        problemTopicRepository.saveAll(relations);
    }

    @Transactional
    public void removeProblem(Long topicId, Long problemId) {
        getTopicEntity(topicId);
        problemRepository.findActiveByIdForUpdate(problemId)
                .orElseThrow(() -> new AppException(ErrorCode.PROBLEM_NOT_FOUND));
        if (!problemTopicRepository.existsByProblem_IdAndTopic_Id(problemId, topicId)) {
            throw new AppException(ErrorCode.PROBLEM_NOT_IN_TOPIC);
        }
        problemTopicRepository.deleteByProblem_IdAndTopic_Id(problemId, topicId);
    }

    @Transactional(readOnly = true)
    public PaginationResponse<ProblemSummaryResponse> searchProblems(Long topicId, Difficulty difficulty,
                                                                      String keyword, Pageable pageable) {
        getTopicEntity(topicId);
        return problemService.searchProblems(topicId, difficulty, keyword, pageable);
    }

    private Topic getTopicEntity(Long id) {
        return topicRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.TOPIC_NOT_FOUND));
    }

    private TopicResponse toResponse(Topic topic) {
        return TopicResponse.builder()
                .id(topic.getId())
                .name(topic.getName())
                .createdAt(topic.getCreatedAt())
                .updatedAt(topic.getUpdatedAt())
                .build();
    }
}
