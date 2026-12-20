package com.shawnix.seeql.service;

import com.shawnix.seeql.util.ApplicationTime;

import com.shawnix.seeql.repository.RefreshTokenRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import java.time.*;

@Component
@Slf4j
public class RefreshTokenCleanupJob {
    private final RefreshTokenRepository tokens;
    private final Clock clock;
    private final int batchSize;

    public RefreshTokenCleanupJob(RefreshTokenRepository tokens, Clock clock,
                                  @Value("${app.auth.cleanup.batch-size:5000}") int batchSize) {
        if (batchSize <= 0) throw new IllegalArgumentException("Cleanup batch size must be positive");
        this.tokens = tokens;
        this.clock = clock;
        this.batchSize = batchSize;
    }

    @Scheduled(cron = "${app.auth.cleanup.cron:0 0 0 * * *}", zone = "${app.auth.cleanup.zone:Asia/Ho_Chi_Minh}")
    public void deleteExpiredTokens() {
        LocalDateTime cutoff = LocalDateTime.ofInstant(clock.instant(), ApplicationTime.ZONE);
        long total = 0;
        int deleted;
        do {
            deleted = tokens.deleteExpiredBatch(cutoff, batchSize);
            total += deleted;
        } while (deleted == batchSize);
        log.info("Refresh token cleanup deleted {} expired records", total);
    }
}
