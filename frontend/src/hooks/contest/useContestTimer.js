import {useCallback, useEffect, useMemo, useState} from "react";
import dayjs from "dayjs";
import {CONTEST_STATUS, DEFAULT_CONTEST_DURATION_MINUTES} from "@constants/contestConstants.js";
import {formatCountdown} from "@utils/date/dateHelpers.js";

export const getEffectiveContestStatus = (contest) => {
    if (!contest) return CONTEST_STATUS.UPCOMING;
    if (contest.status === CONTEST_STATUS.CANCELLED) return CONTEST_STATUS.CANCELLED;
    const now = dayjs();
    const start = contest.startTime ? dayjs(contest.startTime) : null;
    const end = contest.endTime ? dayjs(contest.endTime) : null;

    if (end && now.isAfter(end)) {
        return CONTEST_STATUS.FINISHED;
    }
    if (start && now.isBefore(start)) {
        return CONTEST_STATUS.UPCOMING;
    }
    if (start && end && (now.isAfter(start) || now.isSame(start)) && now.isBefore(end)) {
        return CONTEST_STATUS.ONGOING;
    }
    return contest.status || CONTEST_STATUS.UPCOMING;
};

export const useContestTimer = (contest) => {
    const calculateSeconds = useCallback(() => {
        if (!contest) return 0;
        const status = getEffectiveContestStatus(contest);
        if (status === CONTEST_STATUS.FINISHED || status === CONTEST_STATUS.CANCELLED) {
            return 0;
        }
        if (status === CONTEST_STATUS.UPCOMING && contest.startTime) {
            const diff = dayjs(contest.startTime).diff(dayjs(), "second");
            return Math.max(0, diff);
        }
        if (contest.endTime) {
            const diff = dayjs(contest.endTime).diff(dayjs(), "second");
            return Math.max(0, diff);
        }
        return 0;
    }, [contest]);

    const [secondsLeft, setSecondsLeft] = useState(calculateSeconds);

    useEffect(() => {
        if (!contest) return;

        const interval = setInterval(() => {
            setSecondsLeft(calculateSeconds());
        }, 1000);

        return () => clearInterval(interval);
    }, [calculateSeconds, contest]);

    const currentStatus = getEffectiveContestStatus(contest);

    const formattedTime = useMemo(() => {
        if (!contest) return "00:00:00";
        if (currentStatus === CONTEST_STATUS.CANCELLED) return "ĐÃ HỦY";
        if (currentStatus === CONTEST_STATUS.FINISHED) return "00:00:00 (ĐÃ KẾT THÚC)";
        return formatCountdown(secondsLeft);
    }, [contest, currentStatus, secondsLeft]);

    const progressPercent = useMemo(() => {
        if (!contest || currentStatus === CONTEST_STATUS.FINISHED) return 100;
        if (currentStatus === CONTEST_STATUS.UPCOMING || currentStatus === CONTEST_STATUS.CANCELLED) return 0;
        const total = (contest.durationMinutes || DEFAULT_CONTEST_DURATION_MINUTES) * 60;
        const elapsed = total - secondsLeft;
        return Math.min(100, Math.max(0, Math.round((elapsed / total) * 100)));
    }, [contest, currentStatus, secondsLeft]);

    return {formattedTime, progressPercent, secondsLeft, effectiveStatus: currentStatus};
};
