package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.response.contest.ContestParticipantStatusResponse;
import com.shawnix.seeql.entity.Contest;
import com.shawnix.seeql.entity.ContestParticipant;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.ContestParticipantRepository;
import com.shawnix.seeql.repository.ContestRepository;
import com.shawnix.seeql.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ContestParticipantStatusService {
    private final ContestRepository contestRepository;
    private final ContestParticipantRepository contestParticipantRepository;
    private final ContestClock contestClock;

    @Transactional(readOnly = true)
    public ContestParticipantStatusResponse getMyStatus(String slug, UserPrincipal authenticatedUser) {
        if (authenticatedUser == null) {
            throw new AppException(ErrorCode.UNAUTHORIZED);
        }
        Contest contest = contestRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new AppException(ErrorCode.CONTEST_NOT_FOUND));
        var status = contestParticipantRepository.findByContestIdAndUserId(contest.getId(), authenticatedUser.id())
                .map(ContestParticipant::getStatus)
                .orElse(null);
        return new ContestParticipantStatusResponse(status, contestClock.currentStatus(contest));
    }
}