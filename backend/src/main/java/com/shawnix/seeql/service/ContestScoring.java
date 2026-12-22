package com.shawnix.seeql.service;

import com.shawnix.seeql.entity.ContestProblem;
import com.shawnix.seeql.entity.Submission;
import com.shawnix.seeql.enums.ContestMode;
import com.shawnix.seeql.enums.Verdict;

public final class ContestScoring {

    private ContestScoring() {
    }

    public static int resolveProblemPoints(ContestProblem contestProblem) {
        return contestProblem != null && contestProblem.getPoint() != null ? contestProblem.getPoint() : 0;
    }

    public static boolean isIcpc(ContestProblem problem) {
        return problem != null && problem.getContest() != null && problem.getContest().getMode() == ContestMode.ICPC;
    }

    public static int score(Submission submission, int problemPoints) {
        if (submission == null || problemPoints <= 0) {
            return 0;
        }
        if (submission.getVerdict() == Verdict.ACCEPTED) {
            return problemPoints;
        }
        if (submission.getPassedCount() != null && submission.getTotalCount() != null && submission.getTotalCount() > 0) {
            return (submission.getPassedCount() * problemPoints) / submission.getTotalCount();
        }
        return 0;
    }
}
