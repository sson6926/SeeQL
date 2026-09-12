package com.shawnix.seeql.dto.response.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.QuestionType;
import com.shawnix.seeql.dto.response.topic.TopicSummaryResponse;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;
@Data
@Builder
public class ProblemSummaryResponse {
    private Long id;
    private String title;
    private String slug;
    private QuestionType questionType;
    private Difficulty difficulty;
    private List<TopicSummaryResponse> topics;
}
