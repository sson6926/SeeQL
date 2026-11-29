package com.shawnix.seeql.dto.response.problem.admin;

import com.fasterxml.jackson.annotation.JsonInclude;
import com.shawnix.seeql.dto.response.problem.TestCaseResponse;
import com.shawnix.seeql.enums.SqlDialect;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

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

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String schemaContent;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private String solutionSql;

    @JsonInclude(JsonInclude.Include.NON_NULL)
    private List<TestCaseResponse> testCases;
}
