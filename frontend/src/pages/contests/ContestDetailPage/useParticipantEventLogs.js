import {useQuery} from "@tanstack/react-query";
import {CONTEST_EVENT_LOG_POLL_MS} from "@constants/contestConstants.js";
import {getParticipantEventLogs} from "@services/contestService.js";

export const useParticipantEventLogs = (contestId, userId) => {
    const {data, isLoading, isError} = useQuery({
        queryKey: ["participantEventLogs", contestId, userId],
        queryFn: () => getParticipantEventLogs(contestId, userId),
        enabled: Boolean(contestId && userId),
        refetchInterval: (query) => (query.state.error ? false : CONTEST_EVENT_LOG_POLL_MS),
        retry: false
    });

    return {logs: data?.data || [], isLoading, isError};
};