import {useCallback, useEffect, useMemo} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {deleteProblem, getProblemDetail, publishProblem} from "@services/problemService.js";
import {getSubmissions} from "@services/submissionService.js";
import {
    getDifficultyTagProps,
    getProblemEditUrl,
    getProblemRoutePrefix,
    getStatusTagProps,
    mapProblemToFormData
} from "@utils/problem/problemHelpers.js";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {useProblemPermission} from "@pages/problems/hooks/useProblemPermission.js";
import {useProblemExecution} from "./hooks/useProblemExecution.js";
import {useProblemCodeEditor} from "./hooks/useProblemCodeEditor.js";
import {useSqlDiagnose} from "./hooks/useSqlDiagnose.js";

const extractSubmissions = (raw) => {
    if (Array.isArray(raw)) return raw;
    if (Array.isArray(raw?.data)) return raw.data;
    if (Array.isArray(raw?.data?.content)) return raw.data.content;
    if (Array.isArray(raw?.data?.items)) return raw.data.items;
    return [];
};

const formatSampleTestCases = (problem, selectedDialect) => {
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
};

export const useProblemDetail = () => {
    const {id, slug} = useParams();
    const problemIdentifier = slug || id;
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const {showSuccess, showError, showInfo} = useAppSnackbar();
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const deleteDialog = useDialog();

    const {
        user,
        canEdit: checkCanEdit,
        canDelete: checkCanDelete,
        canViewInternalDetails,
        canViewTestCases,
        canViewSchemaSql,
        canViewSolutionSql
    } = useProblemPermission();

    const {data: problem, isLoading} = useQuery({
        queryKey: ["problem", problemIdentifier, canViewInternalDetails],
        queryFn: () => getProblemDetail(problemIdentifier, {includeAuthoringData: canViewInternalDetails}),
        enabled: Boolean(problemIdentifier),
        staleTime: 0,
        refetchOnMount: "always"
    });

    useDocumentTitle(problem?.title);

    const {data: rawSubmissions, isLoading: isSubmissionsLoading} = useQuery({
        queryKey: ["submissions", problem?.id],
        queryFn: () => getSubmissions({problemId: problem?.id}),
        enabled: Boolean(problem?.id && user?.id)
    });

    const submissions = useMemo(() => extractSubmissions(rawSubmissions), [rawSubmissions]);

    useEffect(() => {
        if (isLoading) {
            showLoadingBackdrop();
        } else {
            hideLoadingBackdrop();
        }
        return () => hideLoadingBackdrop();
    }, [isLoading, showLoadingBackdrop, hideLoadingBackdrop]);

    const editor = useProblemCodeEditor({problem, problemIdentifier});
    const diagnose = useSqlDiagnose({problemSlug: problem?.slug, sql: editor.sql});

    const execution = useProblemExecution({
        problemId: problem?.id,
        selectedDialect: editor.dialect
    });

    const handleRunCode = useCallback((code) => {
        diagnose.onClear();
        execution.onRun(typeof code === "string" ? code : editor.sql);
    }, [diagnose, execution, editor.sql]);

    const handleSubmitCode = useCallback((code) => {
        diagnose.onClear();
        execution.onSubmit(typeof code === "string" ? code : editor.sql);
    }, [diagnose, execution, editor.sql]);

    const handleResetCode = useCallback(() => {
        editor.resetSql();
        execution.onReset();
        diagnose.onClear();
    }, [diagnose, editor, execution]);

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

    const publishMutation = useMutation({
        mutationFn: publishProblem,
        onSuccess: (res) => {
            const alreadyInProgress = Boolean(res?.data?.alreadyInProgress);
            showInfo(
                alreadyInProgress
                    ? "Bài tập đang được kiểm thử và xuất bản ở nền. Bạn sẽ nhận thông báo khi hoàn tất."
                    : "Đã gửi yêu cầu xuất bản. Hệ thống đang kiểm thử và sinh hash ở nền — bạn sẽ nhận thông báo khi hoàn tất."
            );
            const refresh = () => {
                queryClient.invalidateQueries({queryKey: ["notifications"]});
                queryClient.invalidateQueries({queryKey: ["problems"]});
                queryClient.invalidateQueries({queryKey: ["problem", problemIdentifier]});
            };
            refresh();
            setTimeout(refresh, 3500);
            setTimeout(refresh, 9000);
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Không thể gửi yêu cầu xuất bản bài tập. Vui lòng kiểm tra lại cấu hình chấm!");
        }
    });

    const statusProps = useMemo(() => getStatusTagProps(problem?.status || PROBLEM_STATUS.DRAFT), [problem?.status]);
    const diffProps = useMemo(() => getDifficultyTagProps(problem?.difficulty), [problem?.difficulty]);
    const editUrl = useMemo(() => (problem ? getProblemEditUrl(problem, location.pathname) : ""), [location.pathname, problem]);
    const previewFormData = useMemo(() => (problem ? mapProblemToFormData(problem) : null), [problem]);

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

    const handlePublish = useCallback(() => {
        if (!problem?.id || publishMutation.isPending) return;
        if (!canEdit) {
            showError("Bạn không có quyền xuất bản bài tập này!");
            return;
        }
        publishMutation.mutate(problem.id);
    }, [canEdit, problem, publishMutation, showError]);

    const sampleTestCases = useMemo(() => {
        return formatSampleTestCases(problem, editor.dialect);
    }, [problem, editor.dialect]);

    return {
        data: {
            id,
            slug,
            problem,
            sampleTestCases,
            submissions,
            isLoading,
            isSubmissionsLoading,
            isDeleting: deleteMutation.isPending,
            isPublishing: publishMutation.isPending,
            statusProps,
            diffProps,
            editUrl,
            previewFormData
        },
        editor,
        execution: {
            result: execution.result,
            isRunning: execution.isRunning,
            isSubmitting: execution.isSubmitting,
            onRun: handleRunCode,
            onSubmit: handleSubmitCode,
            onReset: handleResetCode
        },
        permissions: {
            canEdit,
            canDelete,
            canViewInternalDetails,
            canViewTestCases,
            canViewSchemaSql,
            canViewSolutionSql
        },
        dialogs: {
            deleteDialog
        },
        ai: {
            problemSlug: problem?.slug,
            diagnose
        },
        actions: {
            handleBack,
            handleDelete,
            handlePublish
        }
    };
};