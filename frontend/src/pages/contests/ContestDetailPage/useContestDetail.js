import {useEffect, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {useAuth} from "@hooks/auth/useAuth.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {getProblems} from "@services/problemService.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {getContestById, MOCK_LEADERBOARDS} from "../mockContestData.js";

export const useContestDetail = () => {
    const {id} = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const {hasRole} = useAuth();

    const isAdmin = hasRole(USER_ROLES.ADMIN);
    const isTeacher = hasRole(USER_ROLES.TEACHER);
    const isStudent = location.pathname.startsWith("/student") || (!isAdmin && !isTeacher);

    const contest = useMemo(() => getContestById(id || 1), [id]);
    const canViewProblems = !(contest.status === "UPCOMING" && isStudent);
    const defaultTab = canViewProblems ? "problems" : "leaderboard";

    const [activeTab, setActiveTab] = useState(defaultTab);
    const [searchParticipant, setSearchParticipant] = useState("");

    const initialSeconds = useMemo(() => {
        if (contest.status === "FINISHED" || contest.status === "CANCELLED") return 0;
        if (contest.status === "UPCOMING") return 172800 + 4320;
        return 7425;
    }, [contest.status]);

    const [prevContestId, setPrevContestId] = useState(contest.id);
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

    if (prevContestId !== contest.id) {
        setPrevContestId(contest.id);
        setSecondsLeft(initialSeconds);
        setActiveTab(defaultTab);
    }

    if (!canViewProblems && activeTab === "problems") {
        setActiveTab("leaderboard");
    }

    useEffect(() => {
        if (contest.status === "FINISHED" || contest.status === "CANCELLED") return;
        const interval = setInterval(() => {
            setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(interval);
    }, [contest.status]);

    const formattedTime = useMemo(() => {
        if (contest.status === "CANCELLED") return "ĐÃ HỦY (SỰ CỐ)";
        if (contest.status === "FINISHED") return "00:00:00 (ĐÃ ĐÓNG)";
        const hours = Math.floor(secondsLeft / 3600);
        const minutes = Math.floor((secondsLeft % 3600) / 60);
        const seconds = secondsLeft % 60;
        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }, [contest.status, secondsLeft]);

    const progressPercent = useMemo(() => {
        if (contest.status === "FINISHED") return 100;
        if (contest.status === "UPCOMING" || contest.status === "CANCELLED") return 0;
        const total = contest.durationMinutes * 60;
        const elapsed = total - secondsLeft;
        return Math.min(100, Math.max(0, Math.round((elapsed / total) * 100)));
    }, [contest.durationMinutes, contest.status, secondsLeft]);

    const {data: apiProblems} = useQuery({
        queryKey: ["problems"],
        queryFn: getProblems,
        staleTime: 1000 * 60
    });

    const contestProblems = useMemo(() => {
        const remoteList = Array.isArray(apiProblems?.data) ? apiProblems.data : [];
        if (remoteList.length >= 3 && contest.id === 1) {
            return contest.problems.map((mockP, idx) => {
                const matched = remoteList[idx];
                return matched ? {...mockP, id: matched.id, title: matched.title, slug: matched.slug} : mockP;
            });
        }
        return contest.problems;
    }, [apiProblems, contest.id, contest.problems]);

    const rawLeaderboard = useMemo(() => {
        return MOCK_LEADERBOARDS[contest.id] || [];
    }, [contest.id]);

    const filteredLeaderboard = useMemo(() => {
        if (!searchParticipant.trim()) return rawLeaderboard;
        const term = searchParticipant.toLowerCase();
        return rawLeaderboard.filter((u) =>
            u.fullName.toLowerCase().includes(term) || u.username?.toLowerCase().includes(term)
        );
    }, [rawLeaderboard, searchParticipant]);

    const handleProblemClick = (problem) => {
        if (contest.status === "UPCOMING" || contest.status === "CANCELLED") return;
        const prefix = getProblemRoutePrefix(location.pathname);
        const identifier = problem.slug || problem.id;
        navigate(`${prefix}/problems/${identifier}`);
    };

    const handleBackToContests = () => {
        const prefix = getProblemRoutePrefix(location.pathname);
        navigate(`${prefix}/contests`);
    };

    return {
        contest,
        problems: contestProblems,
        leaderboard: filteredLeaderboard,
        state: {
            activeTab,
            canViewProblems,
            isStudent,
            formattedTime,
            progressPercent,
            searchParticipant
        },
        actions: {
            setActiveTab,
            setSearchParticipant,
            handleProblemClick,
            handleBackToContests
        }
    };
};
