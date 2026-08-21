package com.shawnix.seeql.dto.response.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ProblemResponse {
    private Long id;
    private String title;
    private String content;
    private Difficulty difficulty;
    private QuestionStatus status;
    private Long timeLimit;
    private Long memoryLimit;
    private LocalDateTime createdAt;
    private Long schemaId;
    private String solutionOutput;
    private Long creatorId;
}
