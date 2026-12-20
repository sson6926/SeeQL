package com.shawnix.seeql.judge;

import com.shawnix.seeql.util.ApplicationTime;

import com.shawnix.seeql.dto.response.submission.SubmissionResponse;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.repository.SubmissionRepository;
import com.shawnix.seeql.service.SubmissionResultCache;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class JudgeJobDispatchState {
    private final SubmissionRepository submissions;
    private final SubmissionResultCache resultCache;

    @Transactional
    public void markPublished(Long id) {
        submissions.findByIdForUpdate(id).ifPresent(submission -> {
            if (submission.getPublishedAt() == null && !submission.isTerminal()) {
                submission.setPublishedAt(LocalDateTime.now(ApplicationTime.ZONE));
            }
        });
    }

    @Transactional
    public void markPublishFailed(Long id) {
        submissions.findByIdForUpdate(id).ifPresent(submission -> {
            if (submission.getPublishedAt() == null && !submission.isTerminal()) {
                submission.setStatus(SubmissionStatus.INTERNAL_SERVER_ERROR);
                submission.setFinishedAt(LocalDateTime.now(ApplicationTime.ZONE));
                submission.setErrorMessage("Unable to publish judge job after 3 attempts");
                resultCache.putAfterCommit(SubmissionResponse.from(submission, null));
            }
        });
    }
}
