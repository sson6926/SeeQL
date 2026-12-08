import {useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery} from "@tanstack/react-query";
import {getContestBySlug, getContestProblem, getContestSubmission, getContestSubmissions, getAdminContestProblems} from "@services/contestService.js";
import {getProblemDetail} from "@services/problemService.js";
import {runProblemCode} from "@services/submissionService.js";
import {useAuthStore} from "@stores/useAuthStore.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useProblemCodeEditor} from "@pages/problems/ProblemDetailPage/hooks/useProblemCodeEditor.js";
import {getProblemRoutePrefix, mapProblemToFormData} from "@utils/problem/problemHelpers.js";

export const useContestProblemAdminView = () => {
    const {contestSlug, problemLabel} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const {user} = useAuthStore();
    const prefix = getProblemRoutePrefix(location.pathname);

    const {showError} = useAppSnackbar();
    const [viewMode, setViewMode] = useState("monitor");
    const [activeTab, setActiveTab] = useState(0);
    const [submissionSearch, setSubmissionSearch] = useState("");
    const [selectedSubmissionId, setSelectedSubmissionId] = useState(null);
    const [executionResult, setExecutionResult] = useState(null);
    const [isConsoleExpanded, setIsConsoleExpanded] = useState(false);
    const [consoleTab, setConsoleTab] = useState(0);

    const {data: contestData, isLoading: isContestLoading} = useQuery({
        queryKey: ["contest", contestSlug],
        queryFn: () => getContestBySlug(contestSlug),
        enabled: Boolean(contestSlug)
    });

    const contest = contestData?.data || contestData;
    const contestId = contest?.id;

    const {data: contestProblemData, isLoading: isProblemLoading} = useQuery({
        queryKey: ["contestProblem", contestSlug, problemLabel],
        queryFn: () => getContestProblem(contestSlug, problemLabel),
        enabled: Boolean(contestSlug && problemLabel),
        retry: 1
    });

    const {data: adminProblemsData} = useQuery({
        queryKey: ["adminContestProblems", contestId],
        queryFn: () => getAdminContestProblems(contestId),
        enabled: Boolean(contestId)
    });

    const matchedAdminProblem = useMemo(() => {
        const list = Array.isArray(adminProblemsData?.data) ? adminProblemsData.data : [];
        return list.find((p) => String(p.label).toUpperCase() === String(problemLabel).toUpperCase());
    }, [adminProblemsData, problemLabel]);

    const targetProblemIdentifier = matchedAdminProblem?.problemId || contestProblemData?.data?.id || contestProblemData?.data?.problemId || contestProblemData?.data?.slug;

    const {data: authoringProblemData} = useQuery({
        queryKey: ["problemAuthoring", targetProblemIdentifier],
        queryFn: () => getProblemDetail(targetProblemIdentifier, {includeAuthoringData: true}),
        enabled: Boolean(targetProblemIdentifier),
        refetchOnMount: "always"
    });

    const problem = authoringProblemData || contestProblemData?.data;
    const editor = useProblemCodeEditor({problem, problemIdentifier: targetProblemIdentifier});

    const sampleTestCases = useMemo(() => {
        const dialectCases = problem?.testcasesByDialect?.[editor.dialect];
        const raw = (Array.isArray(dialectCases) && dialectCases.length > 0)
            ? dialectCases
            : (Array.isArray(problem?.testcases) ? problem.testcases : []);
        return raw
            .filter((tc) => tc.visible !== false)
            .map((tc, idx) => ({
                id: tc.id || idx + 1,
                name: tc.name || `Testcase ${idx + 1}`,
                sql: tc.sql || tc.seed || tc.input || ""
            }));
    }, [editor.dialect, problem]);

    const runMutation = useMutation({
        mutationFn: ({problemId, payload}) => runProblemCode(problemId, payload),
        onSuccess: (res) => {
            setExecutionResult(res?.data || res);
            setIsConsoleExpanded(true);
            setConsoleTab(1);
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Không thể chạy thử câu lệnh SQL!");
        }
    });

    const handleRunPractice = (code) => {
        const sqlText = (code ?? editor.sql ?? "").trim();
        if (!sqlText || !problem?.id) return;
        setIsConsoleExpanded(true);
        setConsoleTab(1);
        runMutation.mutate({
            problemId: problem.id,
            payload: {sql: sqlText, dialect: editor.dialect}
        });
    };

    const previewFormData = useMemo(() => {
        if (!problem) return null;
        return mapProblemToFormData(problem);
    }, [problem]);

    const isContestActive = contest?.status === "ONGOING" || contest?.status === "UPCOMING";

    const {data: submissionsData} = useQuery({
        queryKey: ["contestSubmissions", contestSlug],
        queryFn: () => getContestSubmissions(contestSlug, {page: 0, size: 100}),
        enabled: Boolean(contestSlug),
        refetchOnMount: "always",
        refetchInterval: isContestActive ? 5000 : false
    });

    const allSubmissions = useMemo(() => {
        const raw = submissionsData?.data?.content || submissionsData?.data || submissionsData?.content || [];
        return Array.isArray(raw) ? raw : [];
    }, [submissionsData]);

    const problemSubmissions = useMemo(() => {
        return allSubmissions.filter((s) => String(s.label || "").toUpperCase() === String(problemLabel || "").toUpperCase());
    }, [allSubmissions, problemLabel]);

    const filteredSubmissions = useMemo(() => {
        if (!submissionSearch.trim()) return problemSubmissions;
        const q = submissionSearch.trim().toLowerCase();
        return problemSubmissions.filter((s) => s.username?.toLowerCase().includes(q) || s.name?.toLowerCase().includes(q) || String(s.id).includes(q));
    }, [problemSubmissions, submissionSearch]);

    const {data: submissionDetailData, isLoading: isCodeLoading} = useQuery({
        queryKey: ["contestSubmissionDetail", contestSlug, selectedSubmissionId],
        queryFn: () => getContestSubmission(contestSlug, selectedSubmissionId),
        enabled: Boolean(contestSlug && selectedSubmissionId)
    });

    const pointValue = matchedAdminProblem?.point ?? problem?.point ?? 100;
    const isLoading = isContestLoading || (isProblemLoading && !problem);

    const isAdmin = Boolean(user?.roles?.some((r) => String(r).toUpperCase().includes("ADMIN")));
    const isOwner = Boolean(
        user?.id && (
            contest?.author?.id === user.id ||
            contest?.createdBy?.id === user.id ||
            contest?.createdBy === user.id ||
            contest?.created_by === user.id
        )
    );
    const canSeeOriginalTitle = isAdmin || isOwner;
    const canViewSourceCode = isAdmin || isOwner;

    return {
        contest,
        contestSlug,
        problemLabel,
        problem,
        previewFormData,
        pointValue,
        isLoading,
        problemSubmissions,
        filteredSubmissions,
        viewMode,
        setViewMode,
        activeTab,
        setActiveTab,
        editor,
        sampleTestCases,
        executionResult,
        isRunningPractice: runMutation.isPending,
        isConsoleExpanded,
        setIsConsoleExpanded,
        consoleTab,
        setConsoleTab,
        handleRunPractice,
        submissionSearch,
        setSubmissionSearch,
        selectedSubmissionId,
        setSelectedSubmissionId,
        submissionDetail: submissionDetailData?.data || submissionDetailData,
        isCodeLoading,
        canSeeOriginalTitle,
        canViewSourceCode,
        navigateBack: () => navigate(`${prefix}/contests/${contestSlug}`)
    };
};
