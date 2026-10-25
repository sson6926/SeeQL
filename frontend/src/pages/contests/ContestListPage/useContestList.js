import {useMemo, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useSnackbar} from "notistack";
import dayjs from "dayjs";
import {useAuth} from "@hooks/auth/useAuth.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {getPublicContests, registerContest} from "@services/contestService.js";

export const useContestList = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const {hasRole} = useAuth();
    const queryClient = useQueryClient();
    const {enqueueSnackbar} = useSnackbar();

    const isAdmin = hasRole(USER_ROLES.ADMIN);
    const isTeacher = hasRole(USER_ROLES.TEACHER);
    const isStudent = location.pathname.startsWith("/student") || (!isAdmin && !isTeacher);

    const [statusFilter, setStatusFilter] = useState("ALL");
    const [searchTerm, setSearchTerm] = useState("");
    const [createOpen, setCreateOpen] = useState(false);
    const [registerContestTarget, setRegisterContestTarget] = useState(null);

    const {data: apiData, isLoading} = useQuery({
        queryKey: ["contests", statusFilter, searchTerm],
        queryFn: () => getPublicContests({
            status: statusFilter === "ALL" ? undefined : statusFilter,
            keyword: searchTerm.trim() || undefined
        })
    });

    const contestList = useMemo(() => {
        const raw = apiData?.data?.content;
        if (!Array.isArray(raw)) return [];
        return raw.map((item) => {
            const start = dayjs(item.startTime);
            const end = dayjs(item.endTime);
            const durationMinutes = end.isValid() && start.isValid() ? end.diff(start, "minute") : 90;
            return {
                id: item.id,
                title: item.title,
                slug: item.slug,
                description: item.description || "Kỳ thi đấu và luyện tập SQL trực tiếp.",
                status: item.status,
                mode: item.mode,
                visibility: item.visibility,
                isRegistered: item.isRegistered,
                totalParticipants: item.totalParticipants ?? 0,
                durationMinutes
            };
        });
    }, [apiData]);

    const statusCounts = useMemo(() => {
        const counts = {ALL: contestList.length, ONGOING: 0, UPCOMING: 0, FINISHED: 0, CANCELLED: 0};
        contestList.forEach((c) => {
            if (counts[c.status] !== undefined) counts[c.status] += 1;
        });
        return counts;
    }, [contestList]);

    const filteredContests = useMemo(() => {
        return contestList.filter((c) => {
            const matchStatus = statusFilter === "ALL" || c.status === statusFilter;
            const matchSearch = !searchTerm.trim() ||
                c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchStatus && matchSearch;
        });
    }, [contestList, searchTerm, statusFilter]);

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
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || "Đăng ký không thành công. Vui lòng thử lại.";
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
        isAdmin,
        isTeacher,
        isStudent,
        statusFilter,
        setStatusFilter,
        searchTerm,
        setSearchTerm,
        createOpen,
        setCreateOpen,
        registerContestTarget,
        setRegisterContestTarget,
        isLoading,
        statusCounts,
        filteredContests,
        isPendingRegister: publicRegisterMutation.isPending,
        handleNavigateDetail,
        handleRegisterClick
    };
};
