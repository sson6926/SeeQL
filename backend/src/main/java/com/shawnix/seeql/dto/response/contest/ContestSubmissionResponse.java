package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SqlDialect;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.Verdict;
import com.shawnix.seeql.service.ContestScoring;
import com.shawnix.seeql.util.MediaUrl;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ContestSubmissionResponse {
    private Long id;
    private Long userId;
    private String username;
    private String userAvatarUrl;
    private Long contestProblemId;
    private Long problemId;
    private String problemTitle;
    private String label;
    private SqlDialect dialect;
    private SubmissionStatus status;
    private Verdict verdict;
    private Long executionTimeMs;
    private Integer score;
    private Integer passedCount;
    private Integer totalCount;
    private LocalDateTime submittedAt;

    public static Integer resolveScore(Submission submission) {
        if (submission == null || submission.getContestProblem() == null) {
            return null;
        }
        if (ContestScoring.isIcpc(submission.getContestProblem())) {
            if (!submission.isTerminal()) return null;
            return submission.getVerdict() == Verdict.ACCEPTED
                    ? ContestScoring.resolveProblemPoints(submission.getContestProblem()) : 0;
        }
        int problemPoints = submission.getContestProblem().getPoint() != null
                ? submission.getContestProblem().getPoint()
                : 0;
        if (submission.getVerdict() == Verdict.ACCEPTED) {
            return problemPoints;
        }
        if (submission.getPassedCount() != null
                && submission.getTotalCount() != null
                && submission.getTotalCount() > 0) {
            return (submission.getPassedCount() * problemPoints) / submission.getTotalCount();
        }
        return submission.isTerminal() ? 0 : null;
    }

    public static ContestSubmissionResponse from(Submission submission) {
        return ContestSubmissionResponse.builder()
                .id(submission.getId())
                .userId(submission.getUser().getId())
                .username(submission.getUser().getName())
                .userAvatarUrl(MediaUrl.publicUrl(submission.getUser().getAvatarKey()))
                .contestProblemId(submission.getContestProblem() != null ? submission.getContestProblem().getId() : null)
                .problemId(submission.getProblem().getId())
                .problemTitle(submission.getProblem().getTitle())
                .label(submission.getContestProblem() != null ? submission.getContestProblem().getLabel() : null)
                .dialect(submission.getDialect())
                .status(submission.getStatus())
                .verdict(submission.getVerdict())
                .executionTimeMs(submission.getExecutionTimeMs())
                .score(resolveScore(submission))
                .passedCount(submission.getPassedCount())
                .totalCount(submission.getTotalCount())
                .submittedAt(submission.getSubmittedAt())
                .build();
    }
}
