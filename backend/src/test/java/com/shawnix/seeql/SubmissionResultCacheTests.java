package com.shawnix.seeql;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.enums.SubmissionKind;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.service.MinioService;
import com.shawnix.seeql.service.SubmissionResultCache;
import org.junit.jupiter.api.Test;
import org.springframework.data.redis.RedisConnectionFailureException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.Mockito.*;

class SubmissionResultCacheTests {
    private final StringRedisTemplate redis = mock(StringRedisTemplate.class);
    private final ObjectMapper mapper = mock(ObjectMapper.class);
    private final MinioService minio = mock(MinioService.class);
    private final SubmissionResultCache cache = spy(new SubmissionResultCache(redis, mapper, minio));

    @Test
    void pendingStatusIsWrittenOnlyAfterCommitAndNeverAfterRollback() {
        SubmissionResponse pending = response(SubmissionKind.SUBMIT, SubmissionStatus.PENDING);
        doNothing().when(cache).put(any());

        TransactionSynchronizationManager.initSynchronization();
        try {
            cache.putAfterCommit(pending);
            verify(cache, never()).put(any());
            TransactionSynchronizationManager.getSynchronizations()
                    .forEach(TransactionSynchronization::afterCommit);
            verify(cache).put(pending);
        } finally {
            TransactionSynchronizationManager.clearSynchronization();
        }

        clearInvocations(cache);
        TransactionSynchronizationManager.initSynchronization();
        try {
            cache.putAfterCommit(pending);
            TransactionSynchronizationManager.getSynchronizations()
                    .forEach(sync -> sync.afterCompletion(TransactionSynchronization.STATUS_ROLLED_BACK));
            verify(cache, never()).put(any());
        } finally {
            TransactionSynchronizationManager.clearSynchronization();
        }
    }

    @Test
    void completedRunIsCachedWithItsSampleCases() {
        SubmissionResponse completed = response(SubmissionKind.RUN, SubmissionStatus.COMPLETED);
        JsonNode result = mock(JsonNode.class);
        JsonNode cases = mock(JsonNode.class);
        when(minio.readText("result.json")).thenReturn("{}");
        when(mapper.readTree("{}")).thenReturn(result);
        when(result.get("cases")).thenReturn(cases);
        doNothing().when(cache).put(any());

        TransactionSynchronizationManager.initSynchronization();
        try {
            cache.putAfterCommit(completed, "result.json");
            TransactionSynchronizationManager.getSynchronizations()
                    .forEach(TransactionSynchronization::afterCommit);
        } finally {
            TransactionSynchronizationManager.clearSynchronization();
        }

        verify(cache).put(argThat(value -> value.status() == SubmissionStatus.COMPLETED
                && value.cases() == cases));
    }

    @Test
    void redisFailureReturnsCacheMissForDatabaseFallback() {
        when(redis.opsForValue()).thenThrow(new RedisConnectionFailureException("unavailable"));
        assertThat(cache.get(42L)).isNull();
    }

    private SubmissionResponse response(SubmissionKind kind, SubmissionStatus status) {
        return new SubmissionResponse(42L, 7L, 3L, kind, null, status,
                null, null, null, null, null, null, null, null, null, null, null);
    }
}
