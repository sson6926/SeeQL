package com.shawnix.seeql.dto.response.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionType;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.dto.response.topic.TopicRefResponse;
import com.shawnix.seeql.dto.response.user.UserRefResponse;
import lombok.Builder;
import lombok.Data;

import java.util.List;
@Data
@Builder
public class ProblemSummaryResponse {
    private Long id;
    private String title;
    private String slug;
    private QuestionType questionType;
    private Difficulty difficulty;
    private ProblemVisibility visibility;
    private UserRefResponse author;
    private List<TopicRefResponse> topics;
    private List<SqlDialect> supportedDialects;
}
