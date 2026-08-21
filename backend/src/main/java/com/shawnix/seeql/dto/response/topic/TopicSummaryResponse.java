package com.shawnix.seeql.dto.response.topic;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TopicSummaryResponse {
    private Long id;
    private String name;
}
