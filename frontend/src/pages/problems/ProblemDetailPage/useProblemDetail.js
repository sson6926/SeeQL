import {useCallback, useEffect, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {deleteProblem, getProblemDetail} from "@services/problemService.js";
import {getSubmissions, runProblemCode, submitProblemCode} from "@services/submissionService.js";
import {getDifficultyTagProps, getProblemEditUrl, getProblemRoutePrefix, getStatusTagProps} from "@utils/problem/problemHelpers.js";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {useProblemPermission} from "@pages/problems/hooks/useProblemPermission.js";

export const useProblemDetail = () => {
    const {id, slug} = useParams();
    const problemIdentifier = slug || id;
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const {
        user,
        canEdit: checkCanEdit,
        canDelete: checkCanDelete,
        canViewInternalDetails,
        canViewTestCases,
        canViewSchemaSql,
        canViewSolutionSql
    } = useProblemPermission();

    const deleteDialog = useDialog();

    const {data: problem, isLoading} = useQuery({
        queryKey: ["problem", problemIdentifier, canViewInternalDetails],
        queryFn: () => getProblemDetail(problemIdentifier, {includeAuthoringData: canViewInternalDetails}),
        enabled: Boolean(problemIdentifier),
        staleTime: 0,
        refetchOnMount: "always"
    });

    const {data: rawSubmissions, isLoading: isSubmissionsLoading} = useQuery({
        queryKey: ["submissions", problem?.id],
        queryFn: () => getSubmissions({problemId: problem?.id}),
        enabled: Boolean(problem?.id && user?.id)
    });

    const submissions = useMemo(() => {
        if (Array.isArray(rawSubmissions)) return rawSubmissions;
        if (Array.isArray(rawSubmissions?.data)) return rawSubmissions.data;
        if (Array.isArray(rawSubmissions?.data?.content)) return rawSubmissions.data.content;
        if (Array.isArray(rawSubmissions?.data?.items)) return rawSubmissions.data.items;
        return [];
    }, [rawSubmissions]);

    const [customSql, setCustomSql] = useState(null);
    const userSql = customSql ?? (problem?.starterSql || "SELECT * FROM ");
    const setUserSql = useCallback((newSql) => {
        setCustomSql(newSql);
    }, []);
    const [executionResult, setExecutionResult] = useState(null);

    const runMutation = useMutation({
        mutationFn: (sql) => {
            if (!problem?.id) throw new Error("Chưa tải được thông tin bài tập");
            return runProblemCode(problem.id, {sql, dialect: "MYSQL"});
        },
        onSuccess: (data) => {
            const res = data?.data || data;
            setExecutionResult(res);
            if (res.errorMessage) {
                showError(`Lỗi thực thi SQL: ${res.errorMessage}`);
            } else {
                showSuccess("Thực thi câu lệnh SQL thành công!");
            }
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || err?.message || "Có lỗi xảy ra khi thực thi câu lệnh SQL";
            showError(msg);
        }
    });

    const submitMutation = useMutation({
        mutationFn: (sql) => {
            if (!problem?.id) throw new Error("Chưa tải được thông tin bài tập");
            return submitProblemCode(problem.id, {sql, dialect: "MYSQL"});
        },
        onSuccess: (data) => {
            const res = data?.data || data;
            setExecutionResult(res);
            queryClient.invalidateQueries({queryKey: ["submissions", problem?.id]});
            if (res.verdict === "ACCEPTED") {
                showSuccess("Tuyệt vời! Bạn đã vượt qua toàn bộ các bộ kiểm thử.");
            } else {
                showError(`Bài nộp chưa đạt: ${res.verdict || res.errorMessage || "Chưa đạt"}`);
            }
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || err?.message || "Có lỗi xảy ra khi nộp bài chấm";
            showError(msg);
        }
    });

    useEffect(() => {
        if (isLoading) {
            showLoadingBackdrop();
        } else {
            hideLoadingBackdrop();
        }
        return () => hideLoadingBackdrop();
    }, [isLoading, showLoadingBackdrop, hideLoadingBackdrop]);

    const canEdit = useMemo(() => checkCanEdit(problem), [checkCanEdit, problem]);
    const canDelete = useMemo(() => checkCanDelete(problem), [checkCanDelete, problem]);

    const routePrefix = useMemo(() => getProblemRoutePrefix(location.pathname), [location.pathname]);

    const deleteMutation = useMutation({
        mutationFn: deleteProblem,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["problems"]});
            showSuccess("Đã xóa bài tập thành công!");
            deleteDialog.closeDialog();
            navigate(`${routePrefix}/problems`);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi xóa bài tập!");
        }
    });

    const statusProps = useMemo(() => {
        return getStatusTagProps(problem?.status || PROBLEM_STATUS.DRAFT);
    }, [problem?.status]);

    const diffProps = useMemo(() => {
        return getDifficultyTagProps(problem?.difficulty);
    }, [problem?.difficulty]);

    const editUrl = useMemo(() => {
        return problem ? getProblemEditUrl(problem.id, location.pathname) : "";
    }, [location.pathname, problem]);

    const previewFormData = useMemo(() => {
        if (!problem) return null;

        const {
            title,
            topic,
            topics = [],
            difficulty,
            timeLimit,
            memoryLimit = 128,
            questionType = "QUERY",
            status,
            description,
            content,
            markdownContent,
            starterSql,
            solutionSql,
            schemaSql,
            schema,
            testcases = [],
            sampleTestCases = []
        } = problem;

        const topicName = topics.length > 0 ? topics.map((t) => t.name).join(", ") : (topic || "");
        const rawTestcases = testcases.length > 0 ? testcases : sampleTestCases;

        return {
            title,
            topic: topicName,
            difficulty,
            timeLimit: timeLimit || 1000,
            memoryLimit,
            questionType,
            status,
            markdownContent: content || description || markdownContent || "",
            starterSql,
            solutionSql: solutionSql || "",
            schemaSql: schemaSql || schema || "",
            testcases: rawTestcases.map((tc, idx) => ({
                id: tc.id || idx,
                name: tc.name || `Testcase ${idx + 1}`,
                sql: tc.sql || tc.input || tc.seed || "",
                visible: tc.visible !== undefined ? tc.visible : (tc.isSample !== undefined ? tc.isSample : !tc.isHidden)
            }))
        };
    }, [problem]);

    const handleBack = useCallback(() => {
        navigate(`${routePrefix}/problems`);
    }, [navigate, routePrefix]);

    const handleDelete = useCallback(() => {
        if (!problem?.id) return;

        if (!canDelete) {
            showError("Bạn không có quyền xóa bài tập này!");
            return;
        }

        deleteMutation.mutate(problem.id);
    }, [canDelete, deleteMutation, problem, showError]);

    return {
        id,
        slug,
        problem,
        isLoading,
        isDeleting: deleteMutation.isPending,
        canEdit,
        canDelete,
        canViewInternalDetails,
        canViewTestCases,
        canViewSchemaSql,
        canViewSolutionSql,
        statusProps,
        diffProps,
        editUrl,
        previewFormData,
        deleteDialog,
        userSql,
        setUserSql,
        executionResult,
        isRunning: runMutation.isPending,
        isSubmitting: submitMutation.isPending,
        submissions,
        isSubmissionsLoading,
        handleRunCode: (sql) => {
            const codeToRun = typeof sql === "string" ? sql : userSql;
            if (!problem?.id) return;
            runMutation.mutate(codeToRun);
        },
        handleSubmitCode: (sql) => {
            const codeToSubmit = typeof sql === "string" ? sql : userSql;
            if (!problem?.id) return;
            submitMutation.mutate(codeToSubmit);
        },
        handleResetCode: () => {
            setCustomSql(problem?.starterSql || "SELECT * FROM ");
            setExecutionResult(null);
        },
        handleBack,
        handleDelete
    };
};
