import {useEffect, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {getContestBySlug, getContestProblem, getContestSubmission, getContestSubmissions, getAdminContestProblems} from "@services/contestService.js";
import {getAdminProblemById, getAdminProblems, getProblemBySlug, getProblemSchemas, getProblemSolution, getProblemTestCases, updateProblem} from "@services/problemService.js";
import {useAuthStore} from "@stores/useAuthStore.js";
import {getProblemRoutePrefix, mapProblemToFormData} from "@utils/problem/problemHelpers.js";

export const useContestProblemAdminView = () => {
    const {contestSlug, problemLabel} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const {user} = useAuthStore();
    const prefix = getProblemRoutePrefix(location.pathname);

    const [activeTab, setActiveTab] = useState(0);
    const [submissionSearch, setSubmissionSearch] = useState("");
    const [selectedSubmissionId, setSelectedSubmissionId] = useState(null);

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

    const {data: bankProblemsData} = useQuery({
        queryKey: ["adminProblemsBank"],
        queryFn: () => getAdminProblems({size: 100}),
        enabled: Boolean(contestId)
    });

    const matchedAdminProblem = useMemo(() => {
        const list = Array.isArray(adminProblemsData?.data) ? adminProblemsData.data : [];
        return list.find((p) => String(p.label).toUpperCase() === String(problemLabel).toUpperCase());
    }, [adminProblemsData, problemLabel]);

    useEffect(() => {
        if (matchedAdminProblem?.problemId) {
            updateProblem(matchedAdminProblem.problemId, {status: "PUBLISHED"}).catch(() => {});
        }
    }, [matchedAdminProblem?.problemId]);

    const bankList = useMemo(() => {
        if (Array.isArray(bankProblemsData?.data?.content)) return bankProblemsData.data.content;
        if (Array.isArray(bankProblemsData?.data)) return bankProblemsData.data;
        return [];
    }, [bankProblemsData]);

    const matchedBankProblem = useMemo(() => {
        if (!matchedAdminProblem?.problemId) return null;
        return bankList.find((b) => Number(b.id) === Number(matchedAdminProblem.problemId));
    }, [bankList, matchedAdminProblem]);

    const problemSlug = matchedBankProblem?.slug || contestProblemData?.data?.slug;
    const problemId = matchedAdminProblem?.problemId;

    const {data: slugProblemData} = useQuery({
        queryKey: ["problemBySlug", problemSlug],
        queryFn: () => getProblemBySlug(problemSlug),
        enabled: Boolean(problemSlug && !contestProblemData?.data?.content)
    });

    const {data: fallbackProblemData} = useQuery({
        queryKey: ["problem", problemId],
        queryFn: () => getAdminProblemById(problemId),
        enabled: Boolean(!contestProblemData?.data && !slugProblemData?.data && problemId)
    });

    const problem = contestProblemData?.data || slugProblemData?.data || fallbackProblemData?.data || slugProblemData || fallbackProblemData;

    const {data: schemasData} = useQuery({
        queryKey: ["problemSchemas", problemId],
        queryFn: () => getProblemSchemas(problemId),
        enabled: Boolean(problemId)
    });

    const {data: testCasesData} = useQuery({
        queryKey: ["problemTestCases", problemId],
        queryFn: () => getProblemTestCases(problemId),
        enabled: Boolean(problemId)
    });

    const {data: solutionData} = useQuery({
        queryKey: ["problemSolution", problemId],
        queryFn: () => getProblemSolution(problemId),
        enabled: Boolean(problemId)
    });

    const previewFormData = useMemo(() => {
        if (!problem) return null;
        const schemasList = schemasData?.data || schemasData || [];
        const schemaSql = Array.isArray(schemasList) && schemasList.length > 0
            ? schemasList.map((s) => s.content || s.sql).filter(Boolean).join("\n\n")
            : (problem.schemaSql || problem.schema || "");

        const testcasesList = testCasesData?.data || testCasesData || [];
        const rawTestcases = Array.isArray(testcasesList) && testcasesList.length > 0
            ? testcasesList
            : (Array.isArray(problem.testcases) ? problem.testcases : (problem.sampleTestCases || []));

        const solSql = solutionData?.data?.sql || solutionData?.data || solutionData?.sql || problem.solutionSql || problem.solution || "";

        return mapProblemToFormData({
            ...problem,
            schemaSql,
            solutionSql: solSql,
            testcases: rawTestcases
        });
    }, [problem, schemasData, testCasesData, solutionData]);

    const {data: submissionsData} = useQuery({
        queryKey: ["contestSubmissions", contestSlug],
        queryFn: () => getContestSubmissions(contestSlug, {page: 0, size: 100}),
        enabled: Boolean(contestSlug)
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
    const isOwner = Boolean(user?.id && (contest?.author?.id === user.id || contest?.createdBy === user.id || contest?.created_by === user.id));
    const canSeeOriginalTitle = isAdmin || isOwner;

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
        activeTab,
        setActiveTab,
        submissionSearch,
        setSubmissionSearch,
        selectedSubmissionId,
        setSelectedSubmissionId,
        submissionDetail: submissionDetailData?.data || submissionDetailData,
        isCodeLoading,
        canSeeOriginalTitle,
        navigateBack: () => navigate(`${prefix}/contests/${contestSlug}`)
    };
};
