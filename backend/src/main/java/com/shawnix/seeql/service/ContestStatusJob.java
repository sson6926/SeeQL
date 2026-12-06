package com.shawnix.seeql.service;

import com.shawnix.seeql.repository.ContestRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class ContestStatusJob {
    private final ContestRepository contestRepository;
    private final ContestClock contestClock;

    @Scheduled(fixedDelay = 30_000)
    @Transactional
    public void syncContestStatuses() {
        LocalDateTime now = contestClock.now();
        int ended = contestRepository.markEnded(now);
        int started = contestRepository.markOngoing(now);
        int reopened = contestRepository.markUpcoming(now);
        if (ended + started + reopened > 0) {
            log.info("Contest status sync at {}: {} ongoing, {} ended, {} upcoming", now, started, ended, reopened);
        }
    }
}
