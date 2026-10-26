import {useCallback, useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {deleteProblem, getAdminProblems, getProblems, updateProblem} from "@services/problemService.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useProblemPermission} from "@pages/problems/hooks/useProblemPermission.js";

export const useProblemList = () => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const {canCreate, canEdit, canDelete, canViewDraft, canViewInternalDetails} = useProblemPermission();

    const [createAnchorEl, setCreateAnchorEl] = useState(null);
    const [actionAnchorEl, setActionAnchorEl] = useState(null);
    const [selectedProblem, setSelectedProblem] = useState(null);

    const importDialog = useDialog();
    const deleteDialog = useDialog();

    const [queryParams, setQueryParams] = useState({
        searchTerm: "",
        selectedTopic: "",
        selectedDifficulty: "",
        selectedStatus: "",
        selectedVisibility: "",
        orderBy: "createdAt",
        order: "desc",
        page: 0,
        rowsPerPage: 10
    });

    const apiParams = useMemo(() => {
        const params = {
            page: queryParams.page,
            size: queryParams.rowsPerPage
        };

        if (queryParams.searchTerm?.trim()) {
            params.keyword = queryParams.searchTerm.trim();
        }

        if (queryParams.selectedDifficulty) {
            params.difficulty = queryParams.selectedDifficulty;
        }

        if (canViewInternalDetails && queryParams.selectedStatus) {
            params.status = queryParams.selectedStatus;
        }

        if (canViewInternalDetails && queryParams.selectedVisibility) {
            params.visibility = queryParams.selectedVisibility;
        }

        if (queryParams.selectedTopic) {
            const topicNum = Number(queryParams.selectedTopic);
            if (!isNaN(topicNum) && topicNum > 0) {
                params.topicId = topicNum;
            }
        }

        if (queryParams.orderBy) {
            params.sort = `${queryParams.orderBy},${queryParams.order}`;
        }

        return params;
    }, [canViewInternalDetails, queryParams]);

    const {data: problemsData, isLoading} = useQuery({
        queryKey: ["problems", Boolean(canViewInternalDetails), apiParams],
        queryFn: () => (canViewInternalDetails ? getAdminProblems(apiParams) : getProblems(apiParams))
    });

    const problems = useMemo(() => {
        const pagData = problemsData?.data || problemsData || {};
        const content = pagData?.content || pagData?.data || pagData?.problems;
        if (Array.isArray(content)) return content;
        if (Array.isArray(pagData)) return pagData;
        return [];
    }, [problemsData]);

    const totalCount = problemsData?.data?.totalElements ?? problemsData?.totalElements ?? problems.length;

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
        mutationFn: ({id, status}) => updateProblem(id, {status}),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({queryKey: ["problems"]});
            queryClient.invalidateQueries({queryKey: ["problem", String(variables.id)]});
            const statusLabels = {
                [PROBLEM_STATUS.PUBLISHED]: "xuất bản",
                [PROBLEM_STATUS.DRAFT]: "chuyển về bản nháp",
                [PROBLEM_STATUS.ARCHIVED]: "lưu trữ"
            };
            showSuccess(`Đã ${statusLabels[variables.status] || "cập nhật trạng thái"} bài tập thành công!`);
            setActionAnchorEl(null);
            setSelectedProblem(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi cập nhật trạng thái bài tập!");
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

    const updateQueryParams = useCallback((patch) => {
        setQueryParams((prev) => ({...prev, ...patch}));
    }, []);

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

    const handleRequestSort = useCallback((property) => {
        setQueryParams((prev) => {
            const isAsc = prev.orderBy === property && prev.order === "asc";
            return {
                ...prev,
                order: isAsc ? "desc" : "asc",
                orderBy: property,
                page: 0
            };
        });
    }, []);

    const handleChangePage = useCallback((eventOrNewPage, maybeNewPage) => {
        const newPage = typeof maybeNewPage === "number"
            ? maybeNewPage
            : (typeof eventOrNewPage === "number" ? eventOrNewPage : 0);
        setQueryParams((prev) => ({...prev, page: newPage}));
    }, []);

    const handleChangeRowsPerPage = useCallback((eventOrValue) => {
        const value = typeof eventOrValue === "object"
            ? eventOrValue?.target?.value
            : eventOrValue;

        const rows = parseInt(value, 10) || 10;
        setQueryParams((prev) => ({
            ...prev,
            rowsPerPage: rows,
            page: 0
        }));
    }, []);

    const handleResetFilters = useCallback(() => {
        setQueryParams((prev) => ({
            ...prev,
            searchTerm: "",
            selectedTopic: "",
            selectedDifficulty: "",
            selectedStatus: "",
            selectedVisibility: "",
            page: 0
        }));
    }, []);

    const isFiltered = Boolean(
        queryParams.searchTerm?.trim() ||
        queryParams.selectedTopic ||
        queryParams.selectedDifficulty ||
        queryParams.selectedStatus ||
        queryParams.selectedVisibility
    );

    return {
        data: {
            problems,
            totalCount,
            isLoading,
            isDeleting: deleteMutation.isPending
        },
        filters: {
            searchTerm: queryParams.searchTerm,
            onSearchChange: (val) => updateQueryParams({searchTerm: val, page: 0}),
            selectedTopic: queryParams.selectedTopic,
            onTopicChange: (val) => updateQueryParams({selectedTopic: val, page: 0}),
            selectedDifficulty: queryParams.selectedDifficulty,
            onDifficultyChange: (val) => updateQueryParams({selectedDifficulty: val, page: 0}),
            selectedStatus: queryParams.selectedStatus,
            onStatusChange: (val) => updateQueryParams({selectedStatus: val, page: 0}),
            selectedVisibility: queryParams.selectedVisibility,
            onVisibilityChange: (val) => updateQueryParams({selectedVisibility: val, page: 0}),
            onResetFilters: handleResetFilters,
            isFiltered
        },
        pagination: {
            page: queryParams.page,
            rowsPerPage: queryParams.rowsPerPage,
            totalCount,
            onPageChange: handleChangePage,
            onRowsPerPageChange: handleChangeRowsPerPage
        },
        sorting: {
            orderBy: queryParams.orderBy,
            order: queryParams.order,
            onRequestSort: handleRequestSort
        },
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
        permissions: {
            canCreate,
            canEdit,
            canDelete,
            canViewInternalDetails,
            canViewDraft
        },
        actions: {
            handleDeleteProblem,
            handleChangeStatus,
            handleChangeVisibility
        }
    };
};
