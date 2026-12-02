package com.shawnix.seeql.judge;

public record JudgeJobDispatchEvent(Long submissionId, String routingKey, String payloadJson) {}
