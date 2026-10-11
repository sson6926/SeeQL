import {useCallback, useEffect, useMemo} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {deleteProblem, getProblemDetail} from "@services/problemService.js";
import {getProblemEditUrl, getProblemRoutePrefix, getStatusTagProps} from "@utils/problem/problemHelpers.js";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {useProblemPermission} from "@pages/problems/hooks/useProblemPermission.js";

export const useProblemDetail = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const {
        canEdit: checkCanEdit,
        canDelete: checkCanDelete,
        canViewInternalDetails,
        canViewTestCases,
        canViewSchemaSql,
        canViewSolutionSql
    } = useProblemPermission();

    const deleteDialog = useDialog();

    const {data: problem, isLoading} = useQuery({
        queryKey: ["problem", id],
        queryFn: () => getProblemDetail(id || "1")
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

    const editUrl = useMemo(() => {
        return problem ? getProblemEditUrl(problem.id, location.pathname) : "";
    }, [location.pathname, problem]);

    const previewFormData = useMemo(() => {
        if (!problem) return null;

        const {
            title,
            topic,
            difficulty,
            timeLimit,
            memoryLimit,
            tags,
            description,
            markdownContent,
            starterSql,
            solutionSql,
            schemaSql,
            testcases = []
        } = problem;

        return {
            title,
            topic,
            difficulty,
            timeLimit,
            memoryLimit,
            tags,
            markdownContent: description || markdownContent || "",
            starterSql,
            solutionSql,
            schemaSql,
            testcases: testcases.map((tc, idx) => ({
                id: tc.id || idx,
                name: tc.name || `Testcase ${idx + 1}`,
                sql: tc.sql || tc.input || "",
                visible: tc.visible !== undefined ? tc.visible : !tc.isHidden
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
    }, [canDelete, deleteMutation, problem?.id, showError]);

    return {
        id,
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
        editUrl,
        previewFormData,
        deleteDialog,
        handleBack,
        handleDelete
    };
};
