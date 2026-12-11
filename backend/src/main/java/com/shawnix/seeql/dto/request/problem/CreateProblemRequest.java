package com.shawnix.seeql.dto.request.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import lombok.Data;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.util.HashSet;
import java.util.Set;

@Data
public class CreateProblemRequest {
    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Slug is required")
    @Size(max = 300, message = "Slug must not exceed 300 characters")
    private String slug;

    @NotBlank(message = "Content is required")
    private String content;

    @NotNull(message = "questionType is required")
    private QuestionType questionType;

    @NotNull(message = "Difficulty is required")
    private Difficulty difficulty;

    @NotNull(message = "Status is required")
    private QuestionStatus status;

    private ProblemVisibility visibility = ProblemVisibility.PUBLIC;

    @NotNull(message = "TimeLimit is required")
    @Positive(message = "TimeLimit must be greater than 0")
    private Long timeLimit;

    private Set<@NotNull(message = "Topic ID must not be null")
            @Positive(message = "Topic ID must be greater than 0") Long> topicIds = new HashSet<>();
}
