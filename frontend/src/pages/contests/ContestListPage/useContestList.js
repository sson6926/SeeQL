import {useMemo, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useSnackbar} from "notistack";
import dayjs from "dayjs";
import {useAuth} from "@hooks/auth/useAuth.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {
    deleteContest,
    getAdminContestById,
    getAdminContests,
    getContestParticipants,
    getPublicContests,
    registerContest,
    updateContest
} from "@services/contestService.js";
import {getEffectiveContestStatus} from "@hooks/contest/useContestTimer.js";

export const useContestList = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const {hasRole, user} = useAuth();
    const queryClient = useQueryClient();
    const {enqueueSnackbar} = useSnackbar();

    const isManagementRoute = location.pathname.startsWith("/admin") || location.pathname.startsWith("/teacher");
    const isAdmin = location.pathname.startsWith("/admin") || hasRole(USER_ROLES.ADMIN);
    const isTeacher = location.pathname.startsWith("/teacher") || hasRole(USER_ROLES.TEACHER);
    const isStudent = !isManagementRoute;

    const [statusFilter, setStatusFilter] = useState("ALL");
    const [modeFilter, setModeFilter] = useState("ALL");
    const [visibilityFilter, setVisibilityFilter] = useState("ALL");
    const [onlyMine, setOnlyMine] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [createOpen, setCreateOpen] = useState(false);
    const [editTarget, setEditTarget] = useState(null);
    const [cancelTarget, setCancelTarget] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [registerContestTarget, setRegisterContestTarget] = useState(null);
    const [viewMode, setViewMode] = useState("table");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(20);

    const isClientFiltered = (statusFilter !== "ALL" && statusFilter !== "CANCELLED") ||
        modeFilter !== "ALL" ||
        visibilityFilter !== "ALL";

    const {data: apiData, isLoading} = useQuery({
        queryKey: ["contests", isManagementRoute ? "admin" : "public", user?.id, onlyMine, isClientFiltered ? "CLIENT_FILTER" : statusFilter, searchTerm, isClientFiltered ? 0 : page, isClientFiltered ? 200 : rowsPerPage],
        queryFn: () => {
            const params = {
                page: isClientFiltered ? 0 : page,
                size: isClientFiltered ? 200 : rowsPerPage,
                ...(searchTerm.trim() ? {keyword: searchTerm.trim()} : {}),
                ...(statusFilter === "CANCELLED" ? {status: "CANCELLED"} : {}),
                ...(isManagementRoute && onlyMine ? {mine: true} : {})
            };
            return isManagementRoute ? getAdminContests(params) : getPublicContests(params);
        }
    });

    const contestList = useMemo(() => {
        const raw = apiData?.data?.content || apiData?.data;
        if (!Array.isArray(raw)) return [];
        return raw.map((item) => {
            const start = dayjs(item.startTime);
            const end = dayjs(item.endTime);
            const durationMinutes = end.isValid() && start.isValid() ? end.diff(start, "minute") : 90;
            const effectiveStatus = getEffectiveContestStatus({
                startTime: item.startTime,
                endTime: item.endTime,
                status: item.status
            });
            const rawCreator = item.createdBy || item.author;
            const baseCreatorName = rawCreator?.name || item.creatorName || "Ban tổ chức";
            const isOwnContest = Boolean(
                isTeacher &&
                user?.id &&
                String(rawCreator?.id ?? item.createdById ?? "") === String(user.id)
            );
            return {
                id: item.id,
                title: item.title,
                slug: item.slug,
                description: item.description || "",
                status: effectiveStatus,
                rawStatus: item.status,
                mode: item.mode,
                visibility: item.visibility,
                isRegistered: item.isRegistered,
                totalParticipants: item.totalParticipants ?? 0,
                durationMinutes,
                startTime: item.startTime,
                endTime: item.endTime,
                createdAt: item.createdAt,
                createdBy: item.createdBy,
                author: item.author,
                creatorDisplayName: isOwnContest ? `${baseCreatorName} (Bạn)` : baseCreatorName
            };
        });
    }, [apiData, isTeacher, user]);

    const contestSlugs = useMemo(() => contestList.map((c) => c.slug).filter(Boolean).join(","), [contestList]);

    const {data: myParticipantStatuses} = useQuery({
        queryKey: ["myContestStatuses", contestSlugs, user?.id],
        queryFn: async () => {
            if (!user?.id || !isStudent || !contestList.length) return {};
            const mapping = {};
            await Promise.all(
                contestList.map(async (c) => {
                    try {
                        const target = c.slug || c.id;
                        if (!target) return;
                        const res = await getContestParticipants(target, {size: 100});
                        const list = Array.isArray(res?.data?.content)
                            ? res.data.content
                            : Array.isArray(res?.data)
                            ? res.data
                            : Array.isArray(res?.content)
                            ? res.content
                            : [];
                        const found = list.find((p) => {
                            const pUid = String(p.userId ?? p.user_id ?? "");
                            const myUid = String(user.id ?? user.userId ?? "");
                            return (pUid && myUid && pUid === myUid) ||
                                (user.name && p.name && user.name.trim().toLowerCase() === p.name.trim().toLowerCase());
                        });
                        if (found) {
                            mapping[c.id] = found.status;
                            mapping[String(c.id)] = found.status;
                            if (c.slug) mapping[c.slug] = found.status;
                        }
                    } catch {
                        // ignore
                    }
                })
            );
            return mapping;
        },
        enabled: Boolean(user?.id && isStudent && contestList.length > 0)
    });

    const statusCounts = useMemo(() => {
        const counts = {ALL: contestList.length, ONGOING: 0, UPCOMING: 0, FINISHED: 0, CANCELLED: 0};
        contestList.forEach((c) => {
            if (counts[c.status] !== undefined) counts[c.status] += 1;
        });
        return counts;
    }, [contestList]);

    const filteredContests = useMemo(() => {
        const enriched = contestList.map((c) => {
            const participantStatus = myParticipantStatuses?.[c.id] ||
                myParticipantStatuses?.[String(c.id)] ||
                (c.slug && myParticipantStatuses?.[c.slug]);
            return {
                ...c,
                isDisqualified: participantStatus === "DISQUALIFIED",
                participantStatus
            };
        });
        if (!isClientFiltered) return enriched;
        return enriched.filter((c) => {
            if (statusFilter === "DISQUALIFIED" && !c.isDisqualified) return false;
            if (statusFilter !== "ALL" && statusFilter !== "DISQUALIFIED" && c.status !== statusFilter) return false;
            if (modeFilter !== "ALL" && c.mode !== modeFilter) return false;
            if (visibilityFilter !== "ALL" && c.visibility !== visibilityFilter) return false;
            return true;
        });
    }, [contestList, isClientFiltered, modeFilter, myParticipantStatuses, statusFilter, visibilityFilter]);

    const paginatedContests = useMemo(() => {
        if (!isClientFiltered) return filteredContests;
        const start = page * rowsPerPage;
        return filteredContests.slice(start, start + rowsPerPage);
    }, [filteredContests, isClientFiltered, page, rowsPerPage]);

    const totalCount = isClientFiltered
        ? filteredContests.length
        : (apiData?.data?.totalElements ?? filteredContests.length);

    const handleStatusFilterChange = (val) => {
        setStatusFilter(val);
        setPage(0);
    };

    const handleModeFilterChange = (val) => {
        setModeFilter(val);
        setPage(0);
    };

    const handleVisibilityFilterChange = (val) => {
        setVisibilityFilter(val);
        setPage(0);
    };

    const handleSearchChange = (val) => {
        setSearchTerm(val);
        setPage(0);
    };

    const handlePageChange = (newPage) => {
        setPage(newPage);
    };

    const handleRowsPerPageChange = (newSize) => {
        setRowsPerPage(newSize);
        setPage(0);
    };

    const handleNavigateDetail = (contest) => {
        const prefix = getProblemRoutePrefix(location.pathname);
        const target = contest.slug || contest.id;
        navigate(`${prefix}/contests/${target}`);
    };

    const publicRegisterMutation = useMutation({
        mutationFn: (contestId) => registerContest(contestId),
        onSuccess: () => {
            enqueueSnackbar("Đăng ký kỳ thi thành công!", {variant: "success"});
            queryClient.invalidateQueries({queryKey: ["contests"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
            queryClient.invalidateQueries({queryKey: ["contestParticipants"]});
            queryClient.invalidateQueries({queryKey: ["contestProblems"]});
        },
        onError: (err) => {
            const rawMsg = err?.response?.data?.message || "";
            const isDisq = err?.response?.data?.errorCode === "PARTICIPANT_ALREADY_DISQUALIFIED" || rawMsg.toLowerCase().includes("disqualified");
            const msg = isDisq
                ? "Bạn đã mất quyền thi trong kỳ thi này."
                : (rawMsg || "Đăng ký không thành công. Vui lòng thử lại.");
            enqueueSnackbar(msg, {variant: "error"});
        }
    });

    const handleRegisterClick = (contest, enterImmediately = false) => {
        if (contest.visibility === "PRIVATE") {
            setRegisterContestTarget(contest);
            return;
        }
        publicRegisterMutation.mutate(contest.id, {
            onSuccess: () => {
                if (enterImmediately) {
                    handleNavigateDetail(contest);
                }
            }
        });
    };

    const cancelMutation = useMutation({
        mutationFn: async (contest) => {
            let detail = contest;
            try {
                const res = await getAdminContestById(contest.id);
                if (res?.data) detail = res.data;
            } catch {
                // fallback to summary fields
            }
            return updateContest(contest.id, {
                title: detail.title,
                slug: detail.slug,
                description: detail.description || null,
                mode: detail.mode,
                status: "CANCELLED",
                visibility: detail.visibility,
                password: null,
                startTime: dayjs(detail.startTime).format("YYYY-MM-DDTHH:mm:ss"),
                endTime: dayjs(detail.endTime).format("YYYY-MM-DDTHH:mm:ss"),
                freezeTime: detail.freezeTime ? dayjs(detail.freezeTime).format("YYYY-MM-DDTHH:mm:ss") : null
            });
        },
        onSuccess: () => {
            enqueueSnackbar("Đã hủy kỳ thi.", {variant: "success"});
            queryClient.invalidateQueries({queryKey: ["contests"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
        },
        onError: (err) => {
            enqueueSnackbar(err?.response?.data?.message || "Không thể hủy kỳ thi.", {variant: "error"});
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (contestId) => deleteContest(contestId),
        onSuccess: () => {
            enqueueSnackbar("Đã xóa kỳ thi.", {variant: "success"});
            queryClient.invalidateQueries({queryKey: ["contests"]});
        },
        onError: (err) => {
            enqueueSnackbar(err?.response?.data?.message || "Không thể xóa kỳ thi.", {variant: "error"});
        }
    });

    const handleEditClick = async (contest) => {
        try {
            const res = await getAdminContestById(contest.id);
            setEditTarget(res?.data ? {...contest, ...res.data, rawStatus: res.data.status} : contest);
        } catch {
            setEditTarget(contest);
        }
    };

    const handleConfirmCancel = () => {
        if (!cancelTarget) return;
        cancelMutation.mutate(cancelTarget);
    };

    const handleConfirmDelete = () => {
        if (!deleteTarget) return;
        deleteMutation.mutate(deleteTarget.id);
    };

    return {
        user,
        isAdmin,
        isTeacher,
        isStudent,
        isManagementRoute,
        statusFilter,
        setStatusFilter: handleStatusFilterChange,
        modeFilter,
        setModeFilter: handleModeFilterChange,
        visibilityFilter,
        setVisibilityFilter: handleVisibilityFilterChange,
        onlyMine,
        setOnlyMine: (val) => {
            setOnlyMine(Boolean(val));
            setPage(0);
        },
        searchTerm,
        setSearchTerm: handleSearchChange,
        createOpen,
        setCreateOpen,
        editTarget,
        setEditTarget,
        cancelTarget,
        setCancelTarget,
        deleteTarget,
        setDeleteTarget,
        registerContestTarget,
        setRegisterContestTarget,
        isLoading,
        statusCounts,
        paginatedContests,
        viewMode,
        setViewMode,
        pagination: {
            page,
            rowsPerPage,
            totalCount,
            onPageChange: handlePageChange,
            onRowsPerPageChange: handleRowsPerPageChange
        },
        isPendingRegister: publicRegisterMutation.isPending,
        handleNavigateDetail,
        handleRegisterClick,
        handleEditClick,
        handleConfirmCancel,
        handleConfirmDelete
    };
};
