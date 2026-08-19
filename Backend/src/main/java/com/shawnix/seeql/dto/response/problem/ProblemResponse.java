package com.shawnix.seeql.dto.response.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ProblemResponse {
    private Long id;
    private String title;
    private String content;
    private QuestionType questionType;
    private Difficulty difficulty;
    private QuestionStatus status;
    private Long timeLimit;
    private Long memoryLimit;
    private LocalDateTime createdAt;
    private Long createdById;
}