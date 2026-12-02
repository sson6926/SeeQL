package com.shawnix.seeql.dto.response.problem;

import com.shawnix.seeql.enums.Difficulty;
import com.shawnix.seeql.enums.QuestionStatus;
import com.shawnix.seeql.enums.ProblemVisibility;
import com.shawnix.seeql.enums.QuestionType;
import com.shawnix.seeql.dto.response.topic.TopicRefResponse;
import com.shawnix.seeql.dto.response.user.UserRefResponse;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
public class ProblemDetailResponse {
    private Long id;
    private String title;
    private String slug;
    private String content;
    private QuestionType questionType;
    private Difficulty difficulty;
    private QuestionStatus status;
    private ProblemVisibility visibility;
    private Long timeLimit;
    private LocalDateTime createdAt;
    private UserRefResponse author;
    private List<TopicRefResponse> topics;

    private com.shawnix.seeql.enums.SqlDialect currentDialect;
    private String schema;
    private List<ProblemSampleCase> sampleTestCases;
    private List<com.shawnix.seeql.enums.SqlDialect> supportedDialects;
}
