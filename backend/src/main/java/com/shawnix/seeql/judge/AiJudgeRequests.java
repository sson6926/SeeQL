package com.shawnix.seeql.judge;

import org.springframework.stereotype.Component;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ConcurrentHashMap;

/** In-memory rendezvous for transient AI judge runs (no submission rows). */
@Component
public class AiJudgeRequests {
    private final ConcurrentHashMap<Long, CompletableFuture<JudgeMessages.Result>> pending = new ConcurrentHashMap<>();

    public CompletableFuture<JudgeMessages.Result> register(long id) {
        CompletableFuture<JudgeMessages.Result> future = new CompletableFuture<>();
        if (pending.putIfAbsent(id, future) != null)
            throw new IllegalStateException("Duplicate transient judge id");
        return future;
    }

    public boolean complete(JudgeMessages.Result result) {
        CompletableFuture<JudgeMessages.Result> future = pending.get(result.submissionId());
        return future != null && future.complete(result);
    }

    public void remove(long id) { pending.remove(id); }
}
