import {useCallback, useMemo, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {DIFFICULTY_WEIGHT, PROBLEM_STATUS} from "@constants/problemConstants.js";
import {deleteProblem, getProblems} from "@services/problemService.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useProblemPermission} from "@pages/problems/hooks/useProblemPermission.js";
import {getProblemCreateUrl} from "@utils/problem/problemHelpers.js";
import sampleMarkdownTemplate from "@assets/files/problem-template.md?raw";

export const useProblemList = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const {canCreate, canEdit, canDelete, canViewDraft} = useProblemPermission();

    const [createAnchorEl, setCreateAnchorEl] = useState(null);
    const [actionAnchorEl, setActionAnchorEl] = useState(null);
    const [selectedProblem, setSelectedProblem] = useState(null);

    const importDialog = useDialog();
    const deleteDialog = useDialog();

    const [queryParams, setQueryParams] = useState({
        searchTerm: "",
        selectedTopic: "",
        selectedDifficulty: "",
        orderBy: "updatedAt",
        order: "desc",
        page: 0,
        rowsPerPage: 5
    });

    const {data: problems = [], isLoading} = useQuery({
        queryKey: ["problems"],
        queryFn: getProblems
    });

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

    const handleRequestSort = useCallback((property) => {
        setQueryParams((prev) => ({
            ...prev,
            order: prev.orderBy === property && prev.order === "asc" ? "desc" : "asc",
            orderBy: property
        }));
    }, []);

    const handleChangePage = useCallback((_, newPage) => {
        setQueryParams((prev) => ({...prev, page: newPage}));
    }, []);

    const handleChangeRowsPerPage = useCallback((newRowsPerPageOrEvent) => {
        const value = typeof newRowsPerPageOrEvent === "object"
            ? newRowsPerPageOrEvent?.target?.value
            : newRowsPerPageOrEvent;

        setQueryParams((prev) => ({
            ...prev,
            rowsPerPage: parseInt(value, 10) || 10,
            page: 0
        }));
    }, []);

    const handleDownloadTemplate = useCallback(() => {
        const blob = new Blob([sampleMarkdownTemplate], {type: "text/markdown;charset=utf-8"});
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "problem-template.md";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }, []);

    const handleFileSelected = useCallback((file) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const content = event.target?.result;
            if (typeof content === "string") {
                sessionStorage.setItem("imported_problem_markdown", content);
                navigate(getProblemCreateUrl(location.pathname));
            }
        };
        reader.readAsText(file);
    }, [location.pathname, navigate]);

    const filteredAndSortedProblems = useMemo(() => {
        const {searchTerm, selectedTopic, selectedDifficulty, orderBy, order} = queryParams;

        return problems.filter((problem) => {
            if (problem.status === PROBLEM_STATUS.DRAFT && !canViewDraft(problem)) {
                return false;
            }

            const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesTopic = !selectedTopic || problem.topic === selectedTopic || problem.topic.includes(selectedTopic);
            const matchesDiff = !selectedDifficulty || problem.difficulty === selectedDifficulty;
            return matchesSearch && matchesTopic && matchesDiff;
        }).sort((a, b) => {
            let valueA = a[orderBy];
            let valueB = b[orderBy];

            if (orderBy === "difficulty") {
                valueA = DIFFICULTY_WEIGHT[a.difficulty] || 0;
                valueB = DIFFICULTY_WEIGHT[b.difficulty] || 0;
            }

            if (valueA < valueB) {
                return order === "asc" ? -1 : 1;
            }
            if (valueA > valueB) {
                return order === "asc" ? 1 : -1;
            }
            return 0;
        });
    }, [canViewDraft, problems, queryParams]);

    const paginatedProblems = useMemo(() => {
        const {page, rowsPerPage} = queryParams;
        return filteredAndSortedProblems.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
    }, [filteredAndSortedProblems, queryParams]);

    return {
        createAnchorEl,
        actionAnchorEl,
        selectedProblem,
        importDialog,
        deleteDialog,
        canCreate,
        canEdit,
        canDelete,
        searchTerm: queryParams.searchTerm,
        setSearchTerm: (val) => updateQueryParams({searchTerm: val, page: 0}),
        selectedTopic: queryParams.selectedTopic,
        setSelectedTopic: (val) => updateQueryParams({selectedTopic: val, page: 0}),
        selectedDifficulty: queryParams.selectedDifficulty,
        setSelectedDifficulty: (val) => updateQueryParams({selectedDifficulty: val, page: 0}),
        orderBy: queryParams.orderBy,
        order: queryParams.order,
        page: queryParams.page,
        rowsPerPage: queryParams.rowsPerPage,
        paginatedProblems,
        totalProblems: filteredAndSortedProblems.length,
        isLoading,
        isDeleting: deleteMutation.isPending,
        handleCreateMenuOpen,
        handleCreateMenuClose,
        handleActionMenuOpen,
        handleActionMenuClose,
        handleDeleteProblem,
        handleRequestSort,
        handleChangePage,
        handleChangeRowsPerPage,
        handleDownloadTemplate,
        handleFileSelected
    };
};
