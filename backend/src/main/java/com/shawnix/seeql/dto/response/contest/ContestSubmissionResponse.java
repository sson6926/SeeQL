package com.shawnix.seeql.dto.response.contest;

import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.SubmissionStatus;
import com.shawnix.seeql.enums.Verdict;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ContestSubmissionResponse {
    private Long id;
    private Long userId;
    private String username;
    private Long contestProblemId;
    private Long problemId;
    private String problemTitle;
    private String label;
    private SubmissionStatus status;
    private Verdict verdict;
    private Long executionTimeMs;
    private LocalDateTime submittedAt;

    public static ContestSubmissionResponse from(Submission submission) {
        return ContestSubmissionResponse.builder()
                .id(submission.getId())
                .userId(submission.getUser().getId())
                .username(submission.getUser().getName())
                .contestProblemId(submission.getContestProblem() != null ? submission.getContestProblem().getId() : null)
                .problemId(submission.getProblem().getId())
                .problemTitle(submission.getProblem().getTitle())
                .label(submission.getContestProblem() != null ? submission.getContestProblem().getLabel() : null)
                .status(submission.getStatus())
                .verdict(submission.getVerdict())
                .executionTimeMs(submission.getExecutionTimeMs())
                .submittedAt(submission.getSubmittedAt())
                .build();
    }
}
