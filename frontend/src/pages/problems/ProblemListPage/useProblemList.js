import {useCallback, useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {DIFFICULTY_WEIGHT, PROBLEM_STATUS} from "@constants/problemConstants.js";
import {deleteProblem, getProblems, updateProblem} from "@services/problemService.js";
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
        orderBy: "updatedAt",
        order: "desc",
        page: 0,
        rowsPerPage: 5
    });

    const {data: problemsData, isLoading} = useQuery({
        queryKey: ["problems"],
        queryFn: getProblems,
        staleTime: 0,
        refetchOnMount: "always",
        refetchOnWindowFocus: true
    });

    const rawProblems = useMemo(() => {
        if (Array.isArray(problemsData)) return problemsData;
        if (Array.isArray(problemsData?.data)) return problemsData.data;
        if (Array.isArray(problemsData?.data?.content)) return problemsData.data.content;
        if (Array.isArray(problemsData?.content)) return problemsData.content;
        if (Array.isArray(problemsData?.problems)) return problemsData.problems;
        if (Array.isArray(problemsData?.data?.problems)) return problemsData.data.problems;
        return [];
    }, [problemsData]);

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

    const filteredAndSortedProblems = useMemo(() => {
        const {searchTerm, selectedTopic, selectedDifficulty, selectedStatus, orderBy, order} = queryParams;

        let result = rawProblems.filter((problem) => {
            const hasDraftPermission = typeof canViewDraft === "function" ? canViewDraft(problem) : Boolean(canViewDraft);
            if (!hasDraftPermission && problem.status === PROBLEM_STATUS.DRAFT) {
                return false;
            }

            if (!hasDraftPermission) {
                const isContestOnly = problem.topics?.some((t) => {
                    const name = (typeof t === "string" ? t : t?.name || "").toLowerCase();
                    return name === "contest" || name === "kỳ thi" || name === "cuộc thi";
                }) || problem.slug?.startsWith("contest-");
                if (isContestOnly) return false;
            }

            const topicNames = problem.topics?.map((t) => t.name).join(" ") || problem.topic || "";
            const matchSearch = !searchTerm ||
                problem.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                topicNames.toLowerCase().includes(searchTerm.toLowerCase());

            const matchTopic = !selectedTopic ||
                problem.topics?.some((t) => String(t.id) === String(selectedTopic) || t.name === selectedTopic) ||
                problem.topic === selectedTopic;
            const matchDifficulty = !selectedDifficulty || problem.difficulty === selectedDifficulty;
            const matchStatus = !selectedStatus || problem.status === selectedStatus;

            return matchSearch && matchTopic && matchDifficulty && matchStatus;
        });

        return result.sort((a, b) => {
            let valueA = a[orderBy] || "";
            let valueB = b[orderBy] || "";

            if (orderBy === "difficulty") {
                valueA = DIFFICULTY_WEIGHT[a.difficulty] || 0;
                valueB = DIFFICULTY_WEIGHT[b.difficulty] || 0;
            }

            if (valueA < valueB) return order === "asc" ? -1 : 1;
            if (valueA > valueB) return order === "asc" ? 1 : -1;
            return 0;
        });
    }, [canViewDraft, queryParams, rawProblems]);

    const paginatedProblems = useMemo(() => {
        const {page, rowsPerPage} = queryParams;
        return filteredAndSortedProblems.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
    }, [filteredAndSortedProblems, queryParams]);

    const difficultyCounts = useMemo(() => {
        const counts = {ALL: 0, EASY: 0, MEDIUM: 0, HARD: 0};
        const hasDraftPermission = typeof canViewDraft === "function" ? canViewDraft : Boolean(canViewDraft);
        rawProblems.forEach((p) => {
            if (!hasDraftPermission && p.status === PROBLEM_STATUS.DRAFT) return;
            if (!hasDraftPermission) {
                const isContestOnly = p.topics?.some((t) => {
                    const name = (typeof t === "string" ? t : t?.name || "").toLowerCase();
                    return name === "contest" || name === "kỳ thi" || name === "cuộc thi";
                }) || p.slug?.startsWith("contest-");
                if (isContestOnly) return;
            }
            counts.ALL += 1;
            if (counts[p.difficulty] !== undefined) {
                counts[p.difficulty] += 1;
            }
        });
        return counts;
    }, [canViewDraft, rawProblems]);

    return {
        data: {
            problems: paginatedProblems,
            totalCount: filteredAndSortedProblems.length,
            difficultyCounts,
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
            onStatusChange: (val) => updateQueryParams({selectedStatus: val, page: 0})
        },
        pagination: {
            page: queryParams.page,
            rowsPerPage: queryParams.rowsPerPage,
            totalCount: filteredAndSortedProblems.length,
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
            handleChangeStatus
        }
    };
};
