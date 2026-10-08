package com.shawnix.seeql.dto.request.problem;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AddSchemaRequest {

    // Stored as an object in MinIO; bounded so a caller cannot fill the bucket.
    @NotBlank(message = "schema content must not be blank")
    @Size(max = 65536, message = "Schema content must not exceed 65536 characters")
    private String content;

    // Becomes part of the MinIO object key, so it stays within the column width.
    @Size(max = 255, message = "Schema name must not exceed 255 characters")
    private String name;
}
