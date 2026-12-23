import {useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import dayjs from "dayjs";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useParticipantEventLogs} from "@hooks/contest/useParticipantEventLogs.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {CONTEST_PARTICIPANT_STATUS, CONTEST_TABS} from "@constants/contestConstants.js";
import {disqualifyParticipant, getAdminContestParticipant, getContestBySlug, restoreParticipant} from "@services/contestService.js";

const MODERATION_ACTIONS = {
    DISQUALIFY: {
        request: disqualifyParticipant,
        successMessage: "Đã loại thí sinh khỏi kỳ thi!",
        errorMessage: "Có lỗi xảy ra khi loại thí sinh!"
    },
    RESTORE: {
        request: restoreParticipant,
        successMessage: "Đã khôi phục quyền thi cho thí sinh!",
        errorMessage: "Có lỗi xảy ra khi khôi phục quyền thí sinh!"
    }
};

export const useContestParticipantLogs = () => {
    const [activeType, setActiveType] = useState(null);
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const {id: contestSlug, participantId} = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const prefix = getProblemRoutePrefix(location.pathname);

    const {data: contestData, isLoading: isContestLoading} = useQuery({
        queryKey: ["contest", contestSlug],
        queryFn: () => getContestBySlug(contestSlug),
        enabled: Boolean(contestSlug),
        retry: false
    });
    const contest = contestData?.data;
    const contestId = contest?.id;

    const participantQueryKey = ["contestParticipantDetail", contestId, participantId];
    const {data: participantData, isLoading: isParticipantLoading} = useQuery({
        queryKey: participantQueryKey,
        queryFn: () => getAdminContestParticipant(contestId, participantId),
        enabled: Boolean(contestId && participantId),
        retry: false
    });
    const participant = participantData?.data;

    const {logs, isLoading: isLogsLoading, isError: isLogsError} = useParticipantEventLogs(contestId, participant?.userId);

    const sortedLogs = useMemo(() => [...logs].sort((a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf() || b.id - a.id), [logs]);

    const moderationMutation = useMutation({
        mutationFn: (action) => MODERATION_ACTIONS[action].request(contestId, participantId),
        onSuccess: (response, action) => {
            queryClient.setQueryData(participantQueryKey, response);
            queryClient.invalidateQueries({queryKey: ["contestParticipants"]});
            queryClient.invalidateQueries({queryKey: ["contestLeaderboard"]});
            showSuccess(MODERATION_ACTIONS[action].successMessage);
        },
        onError: (err, action) => {
            showError(err?.response?.data?.message || MODERATION_ACTIONS[action].errorMessage);
        }
    });

    const handleConfirmDisqualify = () => {
        moderationMutation.mutate("DISQUALIFY");
    };

    return {
        data: {
            contest,
            participant,
            logs: activeType ? sortedLogs.filter((log) => log.type === activeType) : sortedLogs,
            allLogs: sortedLogs,
            isLoading: isContestLoading || (Boolean(contestId) && isParticipantLoading),
            isLogsLoading,
            isLogsError
        },
        filter: {activeType, setActiveType},
        moderation: {
            isDisqualified: participant?.status === CONTEST_PARTICIPANT_STATUS.DISQUALIFIED,
            isPending: moderationMutation.isPending,
            isConfirmOpen,
            openConfirm: () => setIsConfirmOpen(true),
            closeConfirm: () => setIsConfirmOpen(false),
            confirmDisqualify: handleConfirmDisqualify,
            restore: () => moderationMutation.mutate("RESTORE")
        },
        actions: {
            goBack: () => navigate(`${prefix}/contests/${contestSlug}?tab=${CONTEST_TABS.PARTICIPANTS}`)
        }
    };
};