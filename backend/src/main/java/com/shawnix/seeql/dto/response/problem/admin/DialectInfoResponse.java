package com.shawnix.seeql.dto.response.problem.admin;

import com.shawnix.seeql.enums.SqlDialect;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DialectInfoResponse {
    private SqlDialect dialect;
    private Boolean isActive;
    private Boolean hasSchema;
    private Boolean hasSolution;
    private Integer testCasesCount;
}
