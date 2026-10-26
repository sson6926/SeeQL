import {useEffect, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import dayjs from "dayjs";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useContestTimer} from "@hooks/contest/useContestTimer.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {CONTEST_MODE, CONTEST_STATUS, CONTEST_TABS, CONTEST_VISIBILITY, DEFAULT_CONTEST_DURATION_MINUTES} from "@constants/contestConstants.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {formatDuration} from "@utils/date/dateHelpers.js";
import {getContestBySlug, getContestLeaderboard, getContestParticipants, getContestProblems, getAdminContestProblems} from "@services/contestService.js";
import {getProblems, updateProblem} from "@services/problemService.js";

export const useContestDetail = () => {
    const {id} = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const {user, hasRole} = useAuth();

    const isManagementRoute = location.pathname.startsWith("/admin") || location.pathname.startsWith("/teacher");
    const isAdmin = location.pathname.startsWith("/admin") || hasRole(USER_ROLES.ADMIN);
    const isTeacher = location.pathname.startsWith("/teacher") || hasRole(USER_ROLES.TEACHER);
    const isStudent = !isManagementRoute;
    const canManage = isManagementRoute || isAdmin || isTeacher;

    const {data: apiContest, isLoading} = useQuery({
        queryKey: ["contest", id],
        queryFn: () => getContestBySlug(id),
        retry: false
    });

    const contestSlug = apiContest?.data?.slug || apiContest?.slug || id;
    const contestId = apiContest?.data?.id || apiContest?.id;

    const {data: apiProblems} = useQuery({
        queryKey: ["contestProblems", contestSlug],
        queryFn: () => getContestProblems(contestSlug),
        enabled: Boolean(contestSlug),
        retry: false
    });

    const {data: adminProblems} = useQuery({
        queryKey: ["adminContestProblems", contestId],
        queryFn: () => getAdminContestProblems(contestId),
        enabled: Boolean(contestId && canManage),
        retry: false
    });

    useEffect(() => {
        if (!canManage || !Array.isArray(adminProblems?.data)) return;
        adminProblems.data.forEach((p) => {
            if (p.problemId) {
                updateProblem(p.problemId, {status: "PUBLISHED"}).catch(() => {});
            }
        });
    }, [canManage, adminProblems]);

    const {data: bankProblemsData} = useQuery({
        queryKey: ["problems"],
        queryFn: () => getProblems({size: 100}),
        enabled: Boolean(canManage),
        retry: false
    });

    const {data: apiLeaderboard} = useQuery({
        queryKey: ["contestLeaderboard", contestSlug],
        queryFn: () => getContestLeaderboard(contestSlug),
        enabled: Boolean(contestSlug),
        retry: false
    });

    const {data: apiParticipants} = useQuery({
        queryKey: ["contestParticipants", contestSlug],
        queryFn: () => getContestParticipants(contestSlug, {size: 100}),
        enabled: Boolean(contestSlug),
        retry: false
    });

    const participantsList = useMemo(() => {
        if (Array.isArray(apiParticipants?.data?.content)) return apiParticipants.data.content;
        if (Array.isArray(apiParticipants?.data)) return apiParticipants.data;
        if (Array.isArray(apiParticipants?.content)) return apiParticipants.content;
        return [];
    }, [apiParticipants]);

    const myParticipant = useMemo(() => {
        if (!user?.id || !participantsList.length) return null;
        return participantsList.find((p) => {
            const pUid = String(p.userId ?? p.user_id ?? "");
            const myUid = String(user.id ?? user.userId ?? "");
            return (pUid && myUid && pUid === myUid) ||
                (user.name && p.name && user.name.trim().toLowerCase() === p.name.trim().toLowerCase());
        });
    }, [user, participantsList]);

    const isDisqualified = myParticipant?.status === "DISQUALIFIED";

    const totalParticipants = useMemo(() => {
        if (apiParticipants?.data?.totalElements !== undefined) return apiParticipants.data.totalElements;
        if (apiParticipants?.totalElements !== undefined) return apiParticipants.totalElements;
        return participantsList.length;
    }, [apiParticipants, participantsList.length]);

    const contest = useMemo(() => {
        const raw = apiContest?.data;
        if (!raw) return null;

        const start = dayjs(raw.startTime);
        const end = dayjs(raw.endTime);
        const now = dayjs();
        const durationMinutes = end.isValid() && start.isValid() ? end.diff(start, "minute") : DEFAULT_CONTEST_DURATION_MINUTES;

        let computedStatus = raw.status;
        if (raw.status === CONTEST_STATUS.UPCOMING && start.isValid() && (now.isAfter(start) || now.isSame(start))) {
            computedStatus = (end.isValid() && now.isAfter(end)) ? CONTEST_STATUS.FINISHED : CONTEST_STATUS.ONGOING;
        }

        return {
            id: raw.id,
            slug: raw.slug,
            title: raw.title,
            description: raw.description || "Kỳ thi đấu và luyện tập SQL trực tiếp.",
            status: computedStatus,
            mode: raw.mode,
            visibility: raw.visibility,
            startTime: raw.startTime,
            endTime: raw.endTime,
            freezeTime: raw.freezeTime,
            isRegistered: raw.isRegistered,
            durationMinutes,
            formattedDuration: formatDuration(durationMinutes),
            totalParticipants,
            scoringType: raw.mode === CONTEST_MODE.IOI ? "FINAL_EXAM" : "ICPC",
            participationType: raw.visibility === CONTEST_VISIBILITY.PRIVATE ? "ASSIGNED" : "OPEN"
        };
    }, [apiContest, totalParticipants]);

    const {formattedTime, progressPercent} = useContestTimer(contest);

    const [activeTab, setActiveTab] = useState(CONTEST_TABS.PROBLEMS);
    const [searchTerm, setSearchTerm] = useState("");
    const canViewProblems = Boolean(contest);

    const contestProblems = useMemo(() => {
        if (canManage && Array.isArray(adminProblems?.data)) {
            const bankList = Array.isArray(bankProblemsData?.data?.content)
                ? bankProblemsData.data.content
                : Array.isArray(bankProblemsData?.content)
                ? bankProblemsData.content
                : Array.isArray(bankProblemsData?.data)
                ? bankProblemsData.data
                : [];
            return adminProblems.data.map((item) => {
                const matched = bankList.find((b) => Number(b.id) === Number(item.problemId));
                return {
                    id: item.problemId,
                    contestProblemId: item.id,
                    label: item.label,
                    code: item.label,
                    title: matched?.title || `Bài tập #${item.problemId}`,
                    slug: matched?.slug || `problem-${item.problemId}`,
                    difficulty: matched?.difficulty || "MEDIUM",
                    point: item.point ?? 100,
                    score: item.point ?? 100
                };
            });
        }
        const rawProblems = Array.isArray(apiProblems?.data)
            ? apiProblems.data
            : Array.isArray(apiProblems)
            ? apiProblems
            : Array.isArray(apiProblems?.data?.content)
            ? apiProblems.data.content
            : [];

        if (rawProblems.length > 0) {
            return rawProblems.map((item) => ({
                id: item.problemId || item.id,
                contestProblemId: item.id,
                label: item.label,
                code: item.label,
                title: item.title,
                slug: item.slug,
                difficulty: item.difficulty || "MEDIUM",
                point: item.point ?? 100,
                score: item.point ?? 100
            }));
        }
        return [];
    }, [canManage, adminProblems, bankProblemsData, apiProblems]);

    const rawLeaderboard = useMemo(() => {
        if (Array.isArray(apiLeaderboard?.data)) return apiLeaderboard.data;
        return [];
    }, [apiLeaderboard]);

    const filteredLeaderboard = useMemo(() => {
        if (!searchTerm.trim()) return rawLeaderboard;
        const term = searchTerm.toLowerCase();
        return rawLeaderboard.filter((u) => u.name && u.name.toLowerCase().includes(term));
    }, [rawLeaderboard, searchTerm]);

    const handleProblemClick = (problem) => {
        if (!contest || contest.status === CONTEST_STATUS.CANCELLED) return;
        if (isStudent && isDisqualified) return;
        const prefix = getProblemRoutePrefix(location.pathname);
        const contestKey = contest.slug || contest.id;
        const labelKey = problem.label || problem.code || problem.slug || problem.id;
        navigate(`${prefix}/contests/${contestKey}/problems/${labelKey}`);
    };

    const handleBackToContests = () => {
        const prefix = getProblemRoutePrefix(location.pathname);
        navigate(`${prefix}/contests`);
    };

    const isOwner = Boolean(
        user?.id && (
            contest?.author?.id === user.id ||
            contest?.createdBy === user.id ||
            contest?.created_by === user.id ||
            contest?.createdBy?.id === user.id
        )
    );
    const canEditContest = isAdmin || isOwner;

    return {
        contest,
        isLoading,
        problems: contestProblems,
        leaderboard: filteredLeaderboard,
        participants: participantsList,
        state: {
            activeTab,
            canViewProblems,
            canManage,
            isAdmin,
            isTeacher,
            isStudent,
            isOwner,
            canEditContest,
            isDisqualified,
            formattedTime,
            progressPercent,
            searchTerm
        },
        actions: {
            setActiveTab,
            setSearchTerm,
            handleProblemClick,
            handleBackToContests
        }
    };
};
