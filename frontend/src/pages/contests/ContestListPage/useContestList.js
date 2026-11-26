import {useMemo, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useSnackbar} from "notistack";
import dayjs from "dayjs";
import {useAuth} from "@hooks/auth/useAuth.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {getContestParticipants, getPublicContests, registerContest} from "@services/contestService.js";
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
    const [searchTerm, setSearchTerm] = useState("");
    const [createOpen, setCreateOpen] = useState(false);
    const [registerContestTarget, setRegisterContestTarget] = useState(null);
    const [viewMode, setViewMode] = useState("table");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(20);

    const {data: apiData, isLoading} = useQuery({
        queryKey: ["contests"],
        queryFn: () => getPublicContests({size: 200})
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
            return {
                id: item.id,
                title: item.title,
                slug: item.slug,
                description: item.description || "Kỳ thi đấu và luyện tập SQL trực tiếp.",
                status: effectiveStatus,
                mode: item.mode,
                visibility: item.visibility,
                isRegistered: item.isRegistered,
                totalParticipants: item.totalParticipants ?? 0,
                durationMinutes,
                startTime: item.startTime,
                endTime: item.endTime,
                createdBy: item.createdBy,
                author: item.author
            };
        });
    }, [apiData]);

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
        return contestList
            .map((c) => {
                const participantStatus = myParticipantStatuses?.[c.id] ||
                    myParticipantStatuses?.[String(c.id)] ||
                    (c.slug && myParticipantStatuses?.[c.slug]);
                return {
                    ...c,
                    isDisqualified: participantStatus === "DISQUALIFIED",
                    participantStatus
                };
            })
            .filter((c) => {
                const matchStatus = statusFilter === "ALL" || c.status === statusFilter;
                const matchSearch = !searchTerm.trim() ||
                    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    c.description.toLowerCase().includes(searchTerm.toLowerCase());
                return matchStatus && matchSearch;
            });
    }, [contestList, searchTerm, statusFilter, myParticipantStatuses]);

    const paginatedContests = useMemo(() => {
        const start = page * rowsPerPage;
        return filteredContests.slice(start, start + rowsPerPage);
    }, [filteredContests, page, rowsPerPage]);

    const handleStatusFilterChange = (val) => {
        setStatusFilter(val);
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
                ? "Bạn đã bị hủy quyền thi trong kỳ thi này."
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

    return {
        user,
        isAdmin,
        isTeacher,
        isStudent,
        statusFilter,
        setStatusFilter: handleStatusFilterChange,
        searchTerm,
        setSearchTerm: handleSearchChange,
        createOpen,
        setCreateOpen,
        registerContestTarget,
        setRegisterContestTarget,
        isLoading,
        statusCounts,
        filteredContests,
        paginatedContests,
        viewMode,
        setViewMode,
        pagination: {
            page,
            rowsPerPage,
            totalCount: filteredContests.length,
            onPageChange: handlePageChange,
            onRowsPerPageChange: handleRowsPerPageChange
        },
        isPendingRegister: publicRegisterMutation.isPending,
        handleNavigateDetail,
        handleRegisterClick
    };
};
