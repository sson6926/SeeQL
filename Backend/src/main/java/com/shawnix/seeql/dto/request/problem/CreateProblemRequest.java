package com.shawnix.seeql.dto.request.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

@Data
public class CreateProblemRequest {
    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Content is required")
    private String content;

    @NotNull(message = "questionType is required")
    private QuestionType questionType;

    @NotNull(message = "Difficulty is required")
    private Difficulty difficulty;

    @NotNull(message = "Status is required")
    private QuestionStatus status;

    @NotNull(message = "TimeLimit is required")
    @Positive(message = "TimeLimit must be greater than 0")
    private Long timeLimit;

    @NotNull(message = "MemoryLimit is required")
    @Positive(message = "MemoryLimit must be greater than 0")
    private Long memoryLimit;
}