import {useCallback, useState} from "react";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {deleteProblem, publishProblem, updateProblem} from "@services/problemService.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";

export const useProblemListActions = ({canEdit, canDelete}) => {
    const queryClient = useQueryClient();
    const {showSuccess, showError, showInfo} = useAppSnackbar();

    const [createAnchorEl, setCreateAnchorEl] = useState(null);
    const [actionAnchorEl, setActionAnchorEl] = useState(null);
    const [selectedProblem, setSelectedProblem] = useState(null);

    const importDialog = useDialog();
    const deleteDialog = useDialog();

    const deleteMutation = useMutation({
        mutationFn: deleteProblem,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["problems"]});
            showSuccess("Đã xóa bài tập thành công!");
            deleteDialog.closeDialog();
            setSelectedProblem(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi xóa bài tập!");
        }
    });

    const statusMutation = useMutation({
        mutationFn: ({id, status}) => (
            status === PROBLEM_STATUS.PUBLISHED ? publishProblem(id) : updateProblem(id, {status})
        ),
        onSuccess: (res, variables) => {
            if (variables.status === PROBLEM_STATUS.PUBLISHED) {
                const alreadyInProgress = Boolean(res?.data?.alreadyInProgress);
                showInfo(
                    alreadyInProgress
                        ? "Bài tập đang được kiểm thử và xuất bản ở nền. Bạn sẽ nhận thông báo khi hoàn tất."
                        : "Đã gửi yêu cầu xuất bản. Hệ thống đang kiểm thử và sinh hash ở nền — bạn sẽ nhận thông báo khi hoàn tất."
                );
                const refresh = () => {
                    queryClient.invalidateQueries({queryKey: ["notifications"]});
                    queryClient.invalidateQueries({queryKey: ["problems"]});
                    queryClient.invalidateQueries({queryKey: ["problem", String(variables.id)]});
                };
                refresh();
                setTimeout(refresh, 3500);
                setTimeout(refresh, 9000);
            } else {
                queryClient.invalidateQueries({queryKey: ["problems"]});
                queryClient.invalidateQueries({queryKey: ["problem", String(variables.id)]});
                const statusLabels = {
                    [PROBLEM_STATUS.DRAFT]: "chuyển về bản nháp",
                    [PROBLEM_STATUS.ARCHIVED]: "lưu trữ"
                };
                showSuccess(`Đã ${statusLabels[variables.status] || "cập nhật trạng thái"} bài tập thành công!`);
            }
            setActionAnchorEl(null);
            setSelectedProblem(null);
        },
        onError: (err) => {
            showError(err?.response?.data?.message || "Có lỗi xảy ra khi cập nhật trạng thái bài tập!");
        }
    });

    const visibilityMutation = useMutation({
        mutationFn: ({id, visibility}) => updateProblem(id, {visibility}),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({queryKey: ["problems"]});
            queryClient.invalidateQueries({queryKey: ["problem", String(variables.id)]});
            const visLabel = variables.visibility === "PUBLIC" ? "công khai" : "chỉ cho kỳ thi";
            showSuccess(`Đã chuyển bài tập sang chế độ ${visLabel} thành công!`);
            setActionAnchorEl(null);
            setSelectedProblem(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi cập nhật chế độ hiển thị bài tập!");
        }
    });

    const handleCreateMenuOpen = useCallback((event) => {
        setCreateAnchorEl(event.currentTarget);
    }, []);

    const handleCreateMenuClose = useCallback(() => {
        setCreateAnchorEl(null);
    }, []);

    const handleActionMenuOpen = useCallback((event, problem) => {
        setActionAnchorEl(event.currentTarget);
        setSelectedProblem(problem);
    }, []);

    const handleActionMenuClose = useCallback(() => {
        setActionAnchorEl(null);
    }, []);

    const handleDeleteProblem = useCallback(() => {
        const problemToDelete = deleteDialog.data || selectedProblem;
        if (!problemToDelete) return;

        if (!canDelete(problemToDelete)) {
            showError("Bạn không có quyền xóa bài tập này!");
            return;
        }

        deleteMutation.mutate(problemToDelete.id);
    }, [canDelete, deleteDialog.data, deleteMutation, selectedProblem, showError]);

    const handleChangeStatus = useCallback((problem, status) => {
        if (!problem?.id) return;
        if (!canEdit(problem)) {
            showError("Bạn không có quyền thay đổi trạng thái bài tập này!");
            return;
        }
        statusMutation.mutate({id: problem.id, status});
    }, [canEdit, showError, statusMutation]);

    const handleChangeVisibility = useCallback((problem, visibility) => {
        if (!problem?.id) return;
        if (!canEdit(problem)) {
            showError("Bạn không có quyền thay đổi chế độ hiển thị bài tập này!");
            return;
        }
        visibilityMutation.mutate({id: problem.id, visibility});
    }, [canEdit, showError, visibilityMutation]);

    return {
        menus: {
            createMenu: {
                anchorEl: createAnchorEl,
                onOpen: handleCreateMenuOpen,
                onClose: handleCreateMenuClose
            },
            actionMenu: {
                anchorEl: actionAnchorEl,
                selectedProblem,
                onOpen: handleActionMenuOpen,
                onClose: handleActionMenuClose
            }
        },
        dialogs: {
            importDialog,
            deleteDialog
        },
        actions: {
            handleDeleteProblem,
            handleChangeStatus,
            handleChangeVisibility
        },
        isDeleting: deleteMutation.isPending
    };
};