package com.shawnix.seeql.dto.request.problem.admin;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import com.shawnix.seeql.enums.SqlDialect;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SaveProblemFullRequest {
    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title must not exceed 255 characters")
    private String title;

    @NotBlank(message = "Slug is required")
    @Size(max = 300, message = "Slug must not exceed 300 characters")
    private String slug;

    @NotBlank(message = "Content is required")
    @Size(max = 65536, message = "Content must not exceed 65536 characters")
    private String content;

    @NotNull(message = "questionType is required")
    private QuestionType questionType;

    @NotNull(message = "Difficulty is required")
    private Difficulty difficulty;

    @NotNull(message = "Status is required")
    private QuestionStatus status;

    @Builder.Default
    private ProblemVisibility visibility = ProblemVisibility.PUBLIC;

    @NotNull(message = "TimeLimit is required")
    @Positive(message = "TimeLimit must be greater than 0")
    private Long timeLimit;

    @Builder.Default
    private Set<@NotNull(message = "Topic ID must not be null")
            @Positive(message = "Topic ID must be greater than 0") Long> topicIds = new HashSet<>();

    @Valid
    @Builder.Default
    private List<DialectFullItem> dialects = new ArrayList<>();

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class DialectFullItem {
        @NotNull(message = "Dialect is required")
        private SqlDialect dialect;

        @Size(max = 65536, message = "Schema must not exceed 65536 characters")
        private String schema;

        @Size(max = 65536, message = "SQL solution must not exceed 65536 characters")
        private String solution;

        @Valid
        @Builder.Default
        private List<TestCaseFullItem> testCases = new ArrayList<>();
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TestCaseFullItem {
        private Long id;

        @Size(max = 65536, message = "Seed must not exceed 65536 characters")
        private String seed;

        private Boolean isSample;

        private Integer orderIndex;
    }
}
