package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionType;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ContestProblemResponse {
    private Long id;
    private String label;
    private Long problemId;
    private String title;
    private String slug;
    private QuestionType questionType;
    private Difficulty difficulty;
    private Integer point;
    private String userStatus;
    private Long solvedCount;
    private Long submissionCount;
}
