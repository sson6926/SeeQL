import {useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {
    addContestParticipants,
    disqualifyParticipant,
    getAdminContestById,
    getAdminContestCandidates,
    getAdminContestParticipants,
    getContestBySlug,
    getContestParticipants,
    removeContestParticipants,
    restoreParticipant
} from "@services/contestService.js";

export const useContestParticipantsManage = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const prefix = getProblemRoutePrefix(location.pathname);

    const [bankSearch, setBankSearch] = useState("");
    const [candidatePage, setCandidatePage] = useState(1);
    const [currentSearch, setCurrentSearch] = useState("");
    const [selectedUserIds, setSelectedUserIds] = useState(new Set());
    const CANDIDATE_PAGE_SIZE = 10;

    const {data: contestData, isLoading: isContestLoading} = useQuery({
        queryKey: ["contest", id],
        queryFn: async () => {
            if (!isNaN(Number(id))) {
                try {
                    return await getAdminContestById(id);
                } catch {
                    return await getContestBySlug(id);
                }
            }
            try {
                return await getContestBySlug(id);
            } catch {
                return await getAdminContestById(id);
            }
        },
        enabled: Boolean(id)
    });

    const contest = contestData?.data || contestData;
    const contestId = contest?.id || (Number(id) && !isNaN(Number(id)) ? Number(id) : null);
    const contestSlug = contest?.slug || id;

    const {data: participantsData, isLoading: isParticipantsLoading} = useQuery({
        queryKey: ["contestParticipants", contestSlug],
        queryFn: () => (contestId ? getAdminContestParticipants(contestId) : getContestParticipants(contestSlug)),
        enabled: Boolean(contestId || contestSlug)
    });

    const participants = useMemo(() => {
        const raw = participantsData?.data?.content || participantsData?.data || participantsData?.content || [];
        return Array.isArray(raw) ? raw : [];
    }, [participantsData]);

    const existingUserIds = useMemo(() => {
        return new Set(participants.map((p) => String(p.userId || p.id)));
    }, [participants]);

    const {data: usersData, isLoading: isUsersLoading} = useQuery({
        queryKey: ["contestCandidates", contestId, candidatePage, bankSearch],
        queryFn: () => getAdminContestCandidates(contestId, {
            page: candidatePage - 1,
            size: CANDIDATE_PAGE_SIZE,
            ...(bankSearch.trim() ? {name: bankSearch.trim()} : {})
        }),
        enabled: Boolean(contestId)
    });

    const filteredAvailableStudents = useMemo(() => {
        const raw = Array.isArray(usersData?.data?.content)
            ? usersData.data.content
            : (Array.isArray(usersData?.data) ? usersData.data : []);
        return raw.filter((u) => !existingUserIds.has(String(u.id)));
    }, [existingUserIds, usersData]);

    const totalCandidatePages = usersData?.data?.totalPages || 1;
    const totalCandidateCount = usersData?.data?.totalElements ?? filteredAvailableStudents.length;

    const handleBankSearchChange = (val) => {
        setBankSearch(val);
        setCandidatePage(1);
    };

    const filteredCurrentParticipants = useMemo(() => {
        if (!currentSearch.trim()) return participants;
        const q = currentSearch.trim().toLowerCase();
        return participants.filter((p) => p.name?.toLowerCase().includes(q) || p.email?.toLowerCase().includes(q));
    }, [participants, currentSearch]);

    const addMutation = useMutation({
        mutationFn: (userIds) => addContestParticipants(contestId, userIds),
        onSuccess: () => {
            showSuccess(`Đã thêm ${selectedUserIds.size} thí sinh vào kỳ thi thành công!`);
            setSelectedUserIds(new Set());
            queryClient.invalidateQueries({queryKey: ["contestParticipants", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contestCandidates", contestId]});
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi thêm thí sinh!");
        }
    });

    const removeMutation = useMutation({
        mutationFn: (userIds) => removeContestParticipants(contestId, userIds),
        onSuccess: () => {
            showSuccess("Đã gỡ thí sinh khỏi kỳ thi thành công!");
            queryClient.invalidateQueries({queryKey: ["contestParticipants", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contestCandidates", contestId]});
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi gỡ thí sinh!");
        }
    });

    const disqualifyMutation = useMutation({
        mutationFn: (participantId) => disqualifyParticipant(contestId, participantId),
        onSuccess: () => {
            showSuccess("Đã hủy quyền thi của thí sinh!");
            queryClient.invalidateQueries({queryKey: ["contestParticipants", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contestCandidates", contestId]});
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi hủy quyền thi!");
        }
    });

    const restoreMutation = useMutation({
        mutationFn: (participantId) => restoreParticipant(contestId, participantId),
        onSuccess: () => {
            showSuccess("Đã khôi phục quyền thi cho thí sinh!");
            queryClient.invalidateQueries({queryKey: ["contestParticipants", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contestCandidates", contestId]});
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi khôi phục thí sinh!");
        }
    });

    const handleToggleUser = (userId) => {
        setSelectedUserIds((prev) => {
            const next = new Set(prev);
            if (next.has(userId)) next.delete(userId);
            else next.add(userId);
            return next;
        });
    };

    const handleToggleAllAvailable = () => {
        const currentIds = filteredAvailableStudents.map((u) => u.id);
        const allOnPageSelected = currentIds.length > 0 && currentIds.every((uid) => selectedUserIds.has(uid));
        setSelectedUserIds((prev) => {
            const next = new Set(prev);
            if (allOnPageSelected) {
                currentIds.forEach((uid) => next.delete(uid));
            } else {
                currentIds.forEach((uid) => next.add(uid));
            }
            return next;
        });
    };

    const handleAddSelected = () => {
        if (selectedUserIds.size === 0) return;
        addMutation.mutate(Array.from(selectedUserIds).map(Number));
    };

    return {
        contest,
        contestSlug,
        prefix,
        navigate,
        isContestLoading,
        bankSearch,
        setBankSearch: handleBankSearchChange,
        candidatePage,
        setCandidatePage,
        totalCandidatePages,
        totalCandidateCount,
        currentSearch,
        setCurrentSearch,
        selectedUserIds,
        filteredAvailableStudents,
        filteredCurrentParticipants,
        isUsersLoading,
        isParticipantsLoading,
        addMutation,
        removeMutation,
        disqualifyMutation,
        restoreMutation,
        handleToggleUser,
        handleToggleAllAvailable,
        handleAddSelected
    };
};
