import {useEffect, useMemo, useRef, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import dayjs from "dayjs";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useContestTimer} from "@hooks/contest/useContestTimer.js";
import {useMyParticipantStatus} from "@hooks/contest/useMyParticipantStatus.js";
import {getContestDetailPollInterval, isContestLeaderboardFrozen} from "@utils/contest/contestHelpers.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {CONTEST_LIVE_POLL_MS, CONTEST_MODE, CONTEST_STATUS, CONTEST_TABS, CONTEST_VISIBILITY, DEFAULT_CONTEST_DURATION_MINUTES} from "@constants/contestConstants.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {formatDuration} from "@utils/date/dateHelpers.js";
import {getAdminContestById, getContestBySlug, getContestLeaderboard, getContestParticipants, getContestProblems, getContestSubmissions} from "@services/contestService.js";
import {setDocumentTitle} from "@hooks/useDocumentTitle.js";

export const useContestDetail = () => {
    const {id: routeId, slug: routeSlug} = useParams();
    const id = routeId || routeSlug;
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {user, hasRole} = useAuth();
    const [hasContestStarted, setHasContestStarted] = useState(false);
    const [showUnfrozenLeaderboard, setShowUnfrozenLeaderboard] = useState(false);
    const [activeTab, setActiveTab] = useState(() => {
        const tabParam = new URLSearchParams(location.search).get("tab");
        return Object.values(CONTEST_TABS).includes(tabParam) ? tabParam : CONTEST_TABS.PROBLEMS;
    });
    const [searchTerm, setSearchTerm] = useState("");
    const [participantPage, setParticipantPage] = useState(0);
    const [participantPageSize, setParticipantPageSize] = useState(20);

    const isManagementRoute = location.pathname.startsWith("/admin") || location.pathname.startsWith("/teacher");
    const isAdmin = location.pathname.startsWith("/admin") || hasRole(USER_ROLES.ADMIN);
    const isTeacher = location.pathname.startsWith("/teacher") || hasRole(USER_ROLES.TEACHER);
    const isStudent = !isManagementRoute;
    const canManage = isManagementRoute || isAdmin || isTeacher;

    const {data: apiContest, isLoading} = useQuery({
        queryKey: ["contest", id],
        queryFn: () => getContestBySlug(id),
        retry: false,
        refetchOnMount: "always",
        refetchInterval: (query) => getContestDetailPollInterval(query.state.data?.data)
    });

    const contestRawId = apiContest?.data?.id || apiContest?.id;
    const {data: apiAdminContest} = useQuery({
        queryKey: ["adminContest", contestRawId],
        queryFn: () => getAdminContestById(contestRawId),
        enabled: Boolean(canManage && contestRawId),
        retry: false
    });

    const contestTitle = apiContest?.data?.title || apiContest?.title;
    useEffect(() => {
        if (contestTitle) {
            setDocumentTitle(contestTitle);
        }
    }, [contestTitle]);

    const contestSlug = apiContest?.data?.slug || apiContest?.slug || id;
    const contestRawStatus = apiContest?.data?.status || apiContest?.status;
    const isContestActive = contestRawStatus === CONTEST_STATUS.ONGOING || contestRawStatus === CONTEST_STATUS.UPCOMING;
    const isProblemsTab = activeTab === CONTEST_TABS.PROBLEMS;
    const isViewingLiveLeaderboard = canManage && showUnfrozenLeaderboard;
    const shouldPollLeaderboard = isContestActive && activeTab === CONTEST_TABS.LEADERBOARD &&
        (isViewingLiveLeaderboard || !isContestLeaderboardFrozen(apiContest?.data));

    const isContestUpcoming = !hasContestStarted &&
        contestRawStatus === CONTEST_STATUS.UPCOMING &&
        (!apiContest?.data?.startTime || dayjs().isBefore(dayjs(apiContest.data.startTime)));

    const {data: apiProblems} = useQuery({
        queryKey: ["contestProblems", contestSlug],
        queryFn: () => getContestProblems(contestSlug),
        enabled: Boolean(contestSlug && (canManage || apiContest?.data?.isRegistered || apiContest?.isRegistered) && !(isStudent && !canManage && isContestUpcoming)),
        retry: false,
        refetchOnMount: "always",
        refetchInterval: (query) => (isContestActive && isProblemsTab && !query.state.error ? CONTEST_LIVE_POLL_MS : false)
    });


    const {data: apiLeaderboard} = useQuery({
        queryKey: ["contestLeaderboard", contestSlug, isViewingLiveLeaderboard],
        queryFn: () => getContestLeaderboard(
            contestSlug,
            isViewingLiveLeaderboard ? {includeUnfrozen: true} : {}
        ),
        enabled: Boolean(contestSlug),
        retry: false,
        refetchOnMount: "always",
        refetchInterval: shouldPollLeaderboard ? CONTEST_LIVE_POLL_MS : false
    });

    const participantKeyword = activeTab === CONTEST_TABS.PARTICIPANTS ? searchTerm.trim() : "";

    const {data: apiParticipants} = useQuery({
        queryKey: ["contestParticipants", contestSlug, participantPage, participantPageSize, participantKeyword],
        queryFn: () => getContestParticipants(contestSlug, {
            page: participantPage,
            size: participantPageSize,
            ...(participantKeyword ? {keyword: participantKeyword} : {})
        }),
        enabled: Boolean(contestSlug),
        retry: false,
        refetchOnMount: "always",
        refetchInterval: isContestActive && activeTab === CONTEST_TABS.PARTICIPANTS ? 15000 : false
    });

    const {data: mySubmissionsData} = useQuery({
        queryKey: ["contestMySubmissions", contestSlug],
        queryFn: () => getContestSubmissions(contestSlug, {me: true, page: 0, size: 100}),
        enabled: Boolean(contestSlug && isStudent && user?.id),
        retry: false,
        refetchOnMount: "always",
        refetchInterval: isContestActive && isProblemsTab ? CONTEST_LIVE_POLL_MS : false
    });

    const mySubmissionsMap = useMemo(() => {
        const subs = Array.isArray(mySubmissionsData?.data?.content)
            ? mySubmissionsData.data.content
            : Array.isArray(mySubmissionsData?.data)
            ? mySubmissionsData.data
            : [];
        const map = {};
        subs.forEach((s) => {
            const key = s.problemLabel || s.label;
            if (!key) return;
            const isAccepted = s.verdict === "ACCEPTED";
            if (isAccepted) {
                map[key] = "ACCEPTED";
            } else if (!map[key]) {
                map[key] = "ATTEMPTED";
            }
        });
        return map;
    }, [mySubmissionsData]);

    const participantsList = useMemo(() => {
        if (Array.isArray(apiParticipants?.data?.content)) return apiParticipants.data.content;
        if (Array.isArray(apiParticipants?.data)) return apiParticipants.data;
        if (Array.isArray(apiParticipants?.content)) return apiParticipants.content;
        return [];
    }, [apiParticipants]);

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
            computedStatus = (end.isValid() && now.isAfter(end)) ? CONTEST_STATUS.ENDED : CONTEST_STATUS.ONGOING;
        }

        const adminRaw = apiAdminContest?.data || apiAdminContest;
        const createdBy = raw.createdBy || adminRaw?.createdBy;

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
            createdBy,
            author: raw.author || createdBy,
            durationMinutes,
            formattedDuration: formatDuration(durationMinutes),
            totalParticipants,
            scoringType: raw.mode === CONTEST_MODE.IOI ? "FINAL_EXAM" : "ICPC",
            participationType: raw.visibility === CONTEST_VISIBILITY.PRIVATE ? "ASSIGNED" : "OPEN"
        };
    }, [apiAdminContest, apiContest, totalParticipants]);

    const {formattedTime, progressPercent, effectiveStatus} = useContestTimer(contest);
    const {isDisqualified, restoredCount} = useMyParticipantStatus({
        contestSlug,
        enabled: Boolean(isStudent && user?.id && contest?.isRegistered),
        isOngoing: effectiveStatus === CONTEST_STATUS.ONGOING,
        contestStatus: contest?.status
    });
    const prevEffectiveStatusRef = useRef(null);

    useEffect(() => {
        if (!contest) return;
        const prevStatus = prevEffectiveStatusRef.current;
        prevEffectiveStatusRef.current = effectiveStatus;

        if (prevStatus === CONTEST_STATUS.UPCOMING && effectiveStatus !== CONTEST_STATUS.UPCOMING) {
            setHasContestStarted(true);
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contestProblems", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contestLeaderboard", contestSlug]});
        } else if (prevStatus === CONTEST_STATUS.ONGOING && effectiveStatus === CONTEST_STATUS.ENDED) {
            queryClient.invalidateQueries({queryKey: ["contest", contestSlug]});
            queryClient.invalidateQueries({queryKey: ["contestLeaderboard", contestSlug]});
        }
    }, [contest, contestSlug, effectiveStatus, queryClient]);

    const canViewProblems = Boolean(contest);

    const contestProblems = useMemo(() => {
        const rawProblems = Array.isArray(apiProblems?.data)
            ? apiProblems.data
            : Array.isArray(apiProblems)
            ? apiProblems
            : Array.isArray(apiProblems?.data?.content)
            ? apiProblems.data.content
            : [];

        if (rawProblems.length > 0) {
            return rawProblems.map((item) => {
                const calculatedStatus = mySubmissionsMap[item.label] || mySubmissionsMap[item.code] || item.userStatus || null;
                return {
                    id: item.problemId || item.id,
                    contestProblemId: item.id,
                    label: item.label,
                    code: item.label,
                    title: item.title,
                    slug: item.slug,
                    difficulty: item.difficulty || "MEDIUM",
                    point: item.point ?? 100,
                    score: item.point ?? 100,
                    userStatus: calculatedStatus,
                    solvedCount: item.solvedCount ?? 0,
                    submissionCount: item.submissionCount ?? 0
                };
            });
        }
        return [];
    }, [apiProblems, mySubmissionsMap]);

    const rawLeaderboard = useMemo(() => {
        if (Array.isArray(apiLeaderboard?.data)) return apiLeaderboard.data;
        return [];
    }, [apiLeaderboard]);

    const filteredLeaderboard = useMemo(() => {
        if (!searchTerm.trim()) return rawLeaderboard;
        const term = searchTerm.toLowerCase();
        return rawLeaderboard.filter((u) => u.name && u.name.toLowerCase().includes(term));
    }, [rawLeaderboard, searchTerm]);

    const isUpcoming = (effectiveStatus || contest?.status) === CONTEST_STATUS.UPCOMING;

    const handleProblemClick = (problem) => {
        if (!contest || contest.status === CONTEST_STATUS.CANCELLED) return;
        if (isStudent && (isDisqualified || isUpcoming)) return;
        const prefix = getProblemRoutePrefix(location.pathname);
        const contestKey = contest.slug || contest.id;
        const labelKey = problem.label || problem.code || problem.slug || problem.id;
        navigate(`${prefix}/contests/${contestKey}/problems/${labelKey}`);
    };

    const handleBackToContests = () => {
        const prefix = getProblemRoutePrefix(location.pathname);
        navigate(`${prefix}/contests`);
    };

    const isOwner = Boolean(user?.id && contest?.createdBy?.id === user.id);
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
            restoredCount,
            isUpcoming,
            effectiveStatus,
            formattedTime,
            progressPercent,
            searchTerm,
            participantPage,
            participantPageSize,
            showUnfrozenLeaderboard
        },
        actions: {
            setActiveTab,
            setSearchTerm: (val) => {
                setSearchTerm(val);
                setParticipantPage(0);
            },
            setParticipantPage,
            setParticipantPageSize: (size) => {
                setParticipantPageSize(size);
                setParticipantPage(0);
            },
            setShowUnfrozenLeaderboard,
            handleProblemClick,
            handleBackToContests
        }
    };
};
