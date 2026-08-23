package com.shawnix.seeql.dto.request.topic;

import jakarta.validation.constraints.NotEmpty;
import lombok.Data;
import java.util.Set;

@Data
public class TopicProblemsRequest {
    @NotEmpty
    private Set<Long> problemIds;
}
