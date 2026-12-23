import dayjs from "dayjs";
import {CONTEST_FREEZE_CHECK_POLL_MS, CONTEST_FROZEN_DETAIL_POLL_MS, CONTEST_STATUS} from "@constants/contestConstants.js";

export const isContestLeaderboardFrozen = (contest) => {
    if (!contest?.freezeTime) return false;
    if (contest.status === CONTEST_STATUS.ENDED || contest.status === CONTEST_STATUS.CANCELLED) return false;
    const now = dayjs();
    if (contest.endTime && now.isAfter(dayjs(contest.endTime))) return false;
    return !now.isBefore(dayjs(contest.freezeTime));
};

const isContestRunning = (contest) => {
    if (!contest || contest.status === CONTEST_STATUS.ENDED || contest.status === CONTEST_STATUS.CANCELLED) return false;
    const now = dayjs();
    const hasStarted = !contest.startTime || !now.isBefore(dayjs(contest.startTime));
    const hasEnded = contest.endTime && now.isAfter(dayjs(contest.endTime));
    return hasStarted && !hasEnded;
};

export const getContestDetailPollInterval = (contest) => {
    if (isContestLeaderboardFrozen(contest)) return CONTEST_FROZEN_DETAIL_POLL_MS;
    return isContestRunning(contest) ? CONTEST_FREEZE_CHECK_POLL_MS : false;
};