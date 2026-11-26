package com.shawnix.seeql.controller;

import com.shawnix.seeql.dto.request.submission.AiSqlRunRequest;
import com.shawnix.seeql.judge.AiJudgeService;
import com.shawnix.seeql.judge.JudgeMessages;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/internal/ai")
public class AiSqlRunController {
    private final AiJudgeService service;
    private final String serviceKey;
    public AiSqlRunController(AiJudgeService service, @Value("${app.ai-service.api-key:}") String serviceKey) {
        this.service = service;
        this.serviceKey = serviceKey;
    }

    @PostMapping("/sql-runs")
    public ResponseEntity<JudgeMessages.Result> run(@RequestHeader(value = "X-AI-Service-Key", required = false) String key,
                                                     @Valid @RequestBody AiSqlRunRequest request) {
        if (serviceKey.isBlank() || key == null || !java.security.MessageDigest.isEqual(
                serviceKey.getBytes(java.nio.charset.StandardCharsets.UTF_8),
                key.getBytes(java.nio.charset.StandardCharsets.UTF_8))) return ResponseEntity.status(401).build();
        return ResponseEntity.ok(service.run(request));
    }
}
