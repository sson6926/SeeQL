package com.shawnix.seeql.dto.response.problem.admin;

import com.shawnix.seeql.dto.response.topic.TopicRefResponse;
import com.shawnix.seeql.dto.response.user.UserRefResponse;
import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AdminProblemDetailResponse {
    private Long id;
    private String title;
    private String slug;
    private String content;
    private QuestionType questionType;
    private Difficulty difficulty;
    private QuestionStatus status;
    private ProblemVisibility visibility;
    private Long timeLimit;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private UserRefResponse author;
    private List<TopicRefResponse> topics;
    private List<DialectInfoResponse> dialects;
}
