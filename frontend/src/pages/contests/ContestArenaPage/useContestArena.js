import {useCallback, useEffect, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useContestTimer} from "@hooks/contest/useContestTimer.js";
import {getContestBySlug, getContestParticipants, getContestProblem, getContestProblems, getContestSubmissions, runContestProblem, submitContestProblem} from "@services/contestService.js";
import {getDifficultyTagProps, getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {setDocumentTitle} from "@hooks/useDocumentTitle.js";

export const useContestArena = () => {
    const {contestSlug, problemLabel} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const {user} = useAuth();
    const {showSuccess, showError} = useAppSnackbar();
    const prefix = getProblemRoutePrefix(location.pathname);

    const [customSql, setCustomSql] = useState(null);
    const [executionResult, setExecutionResult] = useState(null);
    const [isConsoleExpanded, setIsConsoleExpanded] = useState(false);
    const [consoleTab, setConsoleTab] = useState(0);

    const {data: contestData, isLoading: isContestLoading} = useQuery({
        queryKey: ["contest", contestSlug],
        queryFn: () => getContestBySlug(contestSlug),
        enabled: Boolean(contestSlug)
    });

    const contest = contestData?.data || contestData;
    const {formattedTime, effectiveStatus} = useContestTimer(contest);
    const isContestEnded = effectiveStatus === "ENDED" || effectiveStatus === "CANCELLED";

    const {data: apiParticipants} = useQuery({
        queryKey: ["contestParticipants", contestSlug],
        queryFn: () => getContestParticipants(contestSlug, {size: 100}),
        enabled: Boolean(contestSlug)
    });

    const isDisqualified = useMemo(() => {
        const raw = apiParticipants?.data?.content || apiParticipants?.data || apiParticipants?.content || [];
        if (!user?.id || !Array.isArray(raw)) return false;
        const found = raw.find((p) => {
            const pUid = String(p.userId ?? p.user_id ?? "");
            const myUid = String(user.id ?? user.userId ?? "");
            return (pUid && myUid && pUid === myUid) ||
                (user.name && p.name && user.name.trim().toLowerCase() === p.name.trim().toLowerCase());
        });
        return found?.status === "DISQUALIFIED";
    }, [user, apiParticipants]);

    const {data: contestProblemsData} = useQuery({
        queryKey: ["contestProblems", contestSlug],
        queryFn: () => getContestProblems(contestSlug),
        enabled: Boolean(contestSlug),
        refetchOnMount: "always"
    });

    const problemList = useMemo(() => {
        const raw = contestProblemsData?.data || contestProblemsData || [];
        return Array.isArray(raw) ? raw : [];
    }, [contestProblemsData]);

    const currentContestProblem = useMemo(() => {
        return problemList.find(
            (p) => String(p.label || p.code || "").toUpperCase() === String(problemLabel || "").toUpperCase()
        );
    }, [problemList, problemLabel]);

    const [selectedDialect, setSelectedDialect] = useState(null);

    const {data: problemDetailData, isLoading: isProblemLoading} = useQuery({
        queryKey: ["contestProblem", contestSlug, problemLabel, selectedDialect],
        queryFn: () => getContestProblem(contestSlug, problemLabel, selectedDialect),
        enabled: Boolean(contestSlug && problemLabel),
        placeholderData: (prev) => prev
    });

    const problem = problemDetailData?.data || problemDetailData;
    const userSql = customSql ?? (problem?.starterSql || "SELECT * FROM ");

    useEffect(() => {
        const titleParts = [];
        if (problem?.title) {
            titleParts.push(problem.title);
        }
        if (contest?.title) {
            titleParts.push(contest.title);
        }
        if (titleParts.length > 0) {
            setDocumentTitle(titleParts.join(" | "));
        }
    }, [problem?.title, contest?.title]);

    const supportedDialects = useMemo(() => {
        return Array.isArray(problem?.supportedDialects) && problem.supportedDialects.length > 0
            ? problem.supportedDialects
            : ["MYSQL"];
    }, [problem]);

    const activeDialect = selectedDialect || problem?.currentDialect || supportedDialects[0] || "MYSQL";

    const setUserSql = useCallback((newSql) => {
        setCustomSql(newSql);
    }, []);

    const {data: mySubmissionsData} = useQuery({
        queryKey: ["contestMySubmissions", contestSlug, problemLabel],
        queryFn: () => getContestSubmissions(contestSlug, {me: true, page: 0, size: 50}),
        enabled: Boolean(contestSlug),
        refetchOnMount: "always"
    });

    const mySubmissions = useMemo(() => {
        const raw = mySubmissionsData?.data?.content || mySubmissionsData?.data || mySubmissionsData?.content || [];
        if (!Array.isArray(raw)) return [];
        return raw.filter(
            (s) => String(s.label || "").toUpperCase() === String(problemLabel || "").toUpperCase()
        );
    }, [mySubmissionsData, problemLabel]);

    const sampleTestCases = useMemo(() => {
        const raw = problem?.sampleTestCases || problem?.testCases?.filter((tc) => tc.isSample) || [];
        return raw.map((tc, idx) => ({
            ...tc,
            id: tc.id || idx + 1,
            name: tc.name || `Testcase ${idx + 1}`,
            sql: tc.seed || ""
        }));
    }, [problem]);

    const runMutation = useMutation({
        mutationFn: (sql) => runContestProblem(contestSlug, problemLabel, {sql, dialect: activeDialect}),
        onSuccess: (res) => {
            const data = res?.data || res;
            setExecutionResult(data);
        },
        onError: (err) => {
            setExecutionResult({
                kind: "RUN",
                status: "FAILED",
                isServerError: true,
                errorMessage: err?.response?.data?.message || "Có lỗi xảy ra khi chạy thử!"
            });
        }
    });

    const submitMutation = useMutation({
        mutationFn: (sql) => submitContestProblem(contestSlug, problemLabel, {sql, dialect: activeDialect}),
        onSuccess: (res) => {
            const data = res?.data || res;
            setExecutionResult(data);
            queryClient.invalidateQueries({queryKey: ["contestMySubmissions"]});
            queryClient.invalidateQueries({queryKey: ["contestProblems"]});
            queryClient.invalidateQueries({queryKey: ["contestLeaderboard"]});
            queryClient.invalidateQueries({queryKey: ["contest"]});
            if (data?.status === "FAILED" || data?.isServerError) {
                showError(data?.errorMessage || "Lỗi máy chủ chấm bài! Vui lòng thử lại sau.");
            } else if (data?.verdict === "ACCEPTED") {
                showSuccess("Chúc mừng! Bạn đã hoàn thành chính xác bài thi này!");
            } else {
                showError(`Kết quả nộp bài: ${data?.verdict || "Chưa đạt"}`);
            }
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi nộp bài!");
        }
    });

    const handleRun = useCallback((code) => {
        if (isDisqualified) {
            showError("Bạn đã mất quyền thi trong kỳ thi này!");
            return;
        }
        if (isContestEnded) {
            showError("Kỳ thi đã kết thúc. Không thể chạy thử hoặc nộp bài!");
            return;
        }
        setIsConsoleExpanded(true);
        setConsoleTab(1);
        runMutation.mutate(code || userSql);
    }, [isContestEnded, isDisqualified, showError, runMutation, userSql]);

    const handleSubmit = useCallback((code) => {
        if (isDisqualified) {
            showError("Bạn đã mất quyền thi trong kỳ thi này!");
            return;
        }
        if (isContestEnded) {
            showError("Kỳ thi đã kết thúc. Không thể chạy thử hoặc nộp bài!");
            return;
        }
        setIsConsoleExpanded(true);
        setConsoleTab(1);
        submitMutation.mutate(code || userSql);
    }, [isContestEnded, isDisqualified, showError, submitMutation, userSql]);

    const handleResetCode = useCallback(() => {
        setCustomSql(problem?.starterSql || "SELECT * FROM ");
    }, [problem?.starterSql]);

    const handleSwitchProblem = useCallback((label) => {
        setCustomSql(null);
        setExecutionResult(null);
        setSelectedDialect(null);
        navigate(`${prefix}/contests/${contestSlug}/problems/${label}`);
    }, [navigate, prefix, contestSlug]);

    const handleBack = useCallback(() => {
        navigate(`${prefix}/contests/${contestSlug}`);
    }, [navigate, prefix, contestSlug]);

    const diffProps = getDifficultyTagProps(problem?.difficulty || "MEDIUM");
    const points = problem?.point ?? currentContestProblem?.point ?? currentContestProblem?.score ?? 100;

    return {
        contest,
        problem,
        problemList,
        problemLabel,
        formattedTime,
        mySubmissions,
        sampleTestCases,
        userSql,
        setUserSql,
        executionResult,
        isConsoleExpanded,
        setIsConsoleExpanded,
        consoleTab,
        setConsoleTab,
        isRunning: runMutation.isPending,
        isSubmitting: submitMutation.isPending,
        isLoading: isContestLoading || isProblemLoading,
        isDisqualified,
        isContestEnded,
        isReadOnly: isDisqualified || isContestEnded,
        diffProps,
        points,
        dialect: activeDialect,
        setDialect: setSelectedDialect,
        supportedDialects,
        handleRun,
        handleSubmit,
        handleResetCode,
        handleSwitchProblem,
        handleBack
    };
};
