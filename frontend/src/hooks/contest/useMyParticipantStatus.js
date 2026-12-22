import {useEffect, useState} from "react";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {CONTEST_PARTICIPANT_STATUS, CONTEST_PARTICIPANT_STATUS_POLL_MS, CONTEST_STATUS} from "@constants/contestConstants.js";
import {getMyParticipantStatus} from "@services/contestService.js";

export const useMyParticipantStatus = ({contestSlug, enabled, isOngoing, contestStatus}) => {
    const queryClient = useQueryClient();

    const {data, refetch} = useQuery({
        queryKey: ["contestParticipantStatus", contestSlug],
        queryFn: () => getMyParticipantStatus(contestSlug),
        enabled: Boolean(contestSlug && enabled),
        retry: false,
        refetchOnMount: "always",
        refetchInterval: (query) => (isOngoing && !query.state.error ? CONTEST_PARTICIPANT_STATUS_POLL_MS : false)
    });

    const liveStatus = data?.data;
    const isCancelledLive = liveStatus?.contestStatus === CONTEST_STATUS.CANCELLED;

    useEffect(() => {
        if (isCancelledLive && contestStatus !== CONTEST_STATUS.CANCELLED) {
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
        }
    }, [contestSlug, contestStatus, isCancelledLive, queryClient]);

    const isDisqualified = liveStatus?.status === CONTEST_PARTICIPANT_STATUS.DISQUALIFIED;
    const [prevDisqualified, setPrevDisqualified] = useState(null);
    const [restoredCount, setRestoredCount] = useState(0);

    if (liveStatus && prevDisqualified !== isDisqualified) {
        if (prevDisqualified === true) setRestoredCount((count) => count + 1);
        setPrevDisqualified(isDisqualified);
    }

    useEffect(() => {
        if (restoredCount === 0) return;
        ["contestProblems", "contestProblem", "contestMySubmissions", "contestAllSubmissions"].forEach((key) => {
            queryClient.invalidateQueries({queryKey: [key, contestSlug]});
        });
    }, [contestSlug, queryClient, restoredCount]);

    return {
        isDisqualified,
        restoredCount,
        refreshStatus: refetch
    };
};