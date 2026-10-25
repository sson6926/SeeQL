import {useEffect, useMemo, useState} from "react";
import dayjs from "dayjs";
import {CONTEST_STATUS, DEFAULT_CONTEST_DURATION_MINUTES} from "@constants/contestConstants.js";
import {formatCountdown} from "@utils/date/dateHelpers.js";

export const useContestTimer = (contest) => {
    const initialSeconds = useMemo(() => {
        if (!contest || contest.status === CONTEST_STATUS.FINISHED || contest.status === CONTEST_STATUS.CANCELLED) {
            return 0;
        }
        if (contest.status === CONTEST_STATUS.UPCOMING && contest.startTime) {
            const diff = dayjs(contest.startTime).diff(dayjs(), "second");
            return Math.max(0, diff);
        }
        if (contest.endTime) {
            const diff = dayjs(contest.endTime).diff(dayjs(), "second");
            return Math.max(0, diff);
        }
        return 0;
    }, [contest?.endTime, contest?.startTime, contest?.status]);

    const [prevContestId, setPrevContestId] = useState(contest?.id);
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

    if (prevContestId !== contest?.id) {
        setPrevContestId(contest?.id);
        setSecondsLeft(initialSeconds);
    }

    useEffect(() => {
        if (!contest || contest.status === CONTEST_STATUS.FINISHED || contest.status === CONTEST_STATUS.CANCELLED) {
            return;
        }
        const interval = setInterval(() => {
            setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, [contest?.status]);

    const formattedTime = useMemo(() => {
        if (!contest) return "00:00:00";
        if (contest.status === CONTEST_STATUS.CANCELLED) return "ĐÃ HỦY";
        if (contest.status === CONTEST_STATUS.FINISHED) return "00:00:00 (ĐÃ ĐÓNG)";
        return formatCountdown(secondsLeft);
    }, [contest?.status, secondsLeft]);

    const progressPercent = useMemo(() => {
        if (!contest || contest.status === CONTEST_STATUS.FINISHED) return 100;
        if (contest.status === CONTEST_STATUS.UPCOMING || contest.status === CONTEST_STATUS.CANCELLED) return 0;
        const total = (contest.durationMinutes || DEFAULT_CONTEST_DURATION_MINUTES) * 60;
        const elapsed = total - secondsLeft;
        return Math.min(100, Math.max(0, Math.round((elapsed / total) * 100)));
    }, [contest?.durationMinutes, contest?.status, secondsLeft]);

    return {formattedTime, progressPercent, secondsLeft};
};
