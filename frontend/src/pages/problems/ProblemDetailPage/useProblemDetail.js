import {useCallback, useEffect, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {deleteProblem, getProblemDetail} from "@services/problemService.js";
import {getSubmissions, runProblemCode, submitProblemCode} from "@services/submissionService.js";
import {
    getDifficultyTagProps,
    getProblemEditUrl,
    getProblemRoutePrefix,
    getStatusTagProps,
    mapProblemToFormData
} from "@utils/problem/problemHelpers.js";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {useProblemPermission} from "@pages/problems/hooks/useProblemPermission.js";
import {setDocumentTitle} from "@hooks/useDocumentTitle.js";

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

    useEffect(() => {
        if (problem?.title) {
            setDocumentTitle(problem.title);
        }
    }, [problem?.title]);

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

    const supportedDialects = useMemo(() => {
        if (Array.isArray(problem?.supportedDialects)) return problem.supportedDialects;
        return [];
    }, [problem?.supportedDialects]);

    const [userSelectedDialect, setUserSelectedDialect] = useState(null);
    const selectedDialect = userSelectedDialect && supportedDialects.includes(userSelectedDialect)
        ? userSelectedDialect
        : (supportedDialects[0] || "");

    const [customSqlMap, setCustomSqlMap] = useState({});
    const problemKey = problem?.id || problemIdentifier || "default";
    const dialectKey = `${problemKey}_${selectedDialect}`;
    const starterForDialect = problem?.startersByDialect?.[selectedDialect]
        || (selectedDialect === supportedDialects[0] ? problem?.starterSql : "")
        || problem?.starterSql
        || "SELECT * FROM ";
    const userSql = customSqlMap[dialectKey] ?? starterForDialect;
    const setUserSql = useCallback((newSql) => {
        setCustomSqlMap((prev) => ({...prev, [`${problemKey}_${selectedDialect}`]: newSql}));
    }, [problemKey, selectedDialect]);
    const [executionResult, setExecutionResult] = useState(null);

    const runMutation = useMutation({
        mutationFn: (sql) => {
            if (!problem?.id) throw new Error("Chưa tải được thông tin bài tập");
            return runProblemCode(problem.id, {sql, dialect: selectedDialect});
        },
        onSuccess: (data) => {
            const res = data?.data || data;
            setExecutionResult(res);
        },
        onError: (err) => {
            const msg = err?.response?.data?.message || err?.message || "Có lỗi xảy ra khi thực thi câu lệnh SQL";
            setExecutionResult({
                kind: "RUN",
                status: "FAILED",
                isServerError: true,
                errorMessage: msg
            });
        }
    });

    const submitMutation = useMutation({
        mutationFn: (sql) => {
            if (!problem?.id) throw new Error("Chưa tải được thông tin bài tập");
            return submitProblemCode(problem.id, {sql, dialect: selectedDialect});
        },
        onSuccess: (data) => {
            const res = data?.data || data;
            setExecutionResult(res);
            queryClient.invalidateQueries({queryKey: ["submissions", problem?.id]});
            if (res.status === "FAILED" || res.isServerError) {
                showError(res.errorMessage || "Lỗi máy chủ chấm bài! Vui lòng thử lại sau.");
            } else if (res.verdict === "ACCEPTED") {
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
        return problem ? getProblemEditUrl(problem, location.pathname) : "";
    }, [location.pathname, problem]);

    const previewFormData = useMemo(() => {
        if (!problem) return null;
        return mapProblemToFormData(problem);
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

    const sampleTestCases = useMemo(() => {
        const dialectCases = problem?.testcasesByDialect?.[selectedDialect];
        const raw = (Array.isArray(dialectCases) && dialectCases.length > 0)
            ? dialectCases
            : ((Array.isArray(problem?.testcases) && problem.testcases.length > 0)
                ? problem.testcases
                : (Array.isArray(problem?.sampleTestCases) ? problem.sampleTestCases : []));
        return raw
            .filter((tc) => tc.visible !== false)
            .map((tc, idx) => ({
                id: tc.id || idx + 1,
                name: tc.name || `Testcase ${idx + 1}`,
                sql: tc.sql || tc.seed || tc.input || ""
            }));
    }, [problem, selectedDialect]);

    return {
        id,
        slug,
        problem,
        sampleTestCases,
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
        selectedDialect,
        setSelectedDialect: setUserSelectedDialect,
        supportedDialects,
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
            setCustomSqlMap((prev) => ({...prev, [problemKey]: problem?.starterSql || "SELECT * FROM "}));
            setExecutionResult(null);
        },
        handleBack,
        handleDelete
    };
};
