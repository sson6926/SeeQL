package com.shawnix.seeql.dto.request.problem;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AddSchemaRequest {

    @NotBlank(message = "schema content must not be blank")
    private String content;

    private String name;
}
