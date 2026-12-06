package com.shawnix.seeql.service;

import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.enums.ContestStatus;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.ZoneId;

// Giờ thi FE gửi lên là giờ địa phương không kèm múi giờ, nên mọi phép so với startTime/endTime phải dùng cùng múi giờ này
@Component
public class ContestClock {
    private final ZoneId zoneId;

    public ContestClock(@Value("${app.contest.time-zone:Asia/Ho_Chi_Minh}") String timeZone) {
        this.zoneId = ZoneId.of(timeZone);
    }

    public LocalDateTime now() {
        return LocalDateTime.now(zoneId);
    }

    public ContestStatus statusAt(LocalDateTime startTime, LocalDateTime endTime, LocalDateTime now) {
        if (now.isBefore(startTime)) {
            return ContestStatus.UPCOMING;
        }
        if (now.isBefore(endTime)) {
            return ContestStatus.ONGOING;
        }
        return ContestStatus.ENDED;
    }

    public ContestStatus currentStatus(Contest contest) {
        if (contest.getStatus() == ContestStatus.CANCELLED) {
            return ContestStatus.CANCELLED;
        }
        return statusAt(contest.getStartTime(), contest.getEndTime(), now());
    }
}
