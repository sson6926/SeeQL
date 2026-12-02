package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.topic.CreateTopicRequest;
import com.shawnix.seeql.dto.request.topic.UpdateTopicRequest;
import com.shawnix.seeql.dto.response.topic.TopicResponse;
import com.shawnix.seeql.entity.Topic;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.TopicRepository;
import com.shawnix.seeql.repository.ProblemTopicRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TopicService {

    private final TopicRepository topicRepository;
    private final ProblemTopicRepository problemTopicRepository;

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

