package com.shawnix.seeql.dto.response.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
@Data
@Builder
public class ProblemSummaryResponse {
    private Long id;
    private String title;
    private QuestionType questionType;
    private Difficulty difficulty;
}
