package com.shawnix.seeql.dto.request.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import lombok.Data;

@Data
public class CreateProblemRequest {
    private String title;
    private String content;
    private QuestionType questionType;
    private Difficulty difficulty;
    private QuestionStatus status;
    private Long timeLimit;
    private Long memoryLimit;
}