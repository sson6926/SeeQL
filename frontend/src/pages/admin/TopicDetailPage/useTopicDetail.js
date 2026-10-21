import {useCallback, useMemo, useState} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDialog} from "@hooks/useDialog.js";
import {ADMIN_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {getTopicById, getTopicProblems, removeProblemFromTopic} from "@services/topicService.js";

export const useTopicDetail = () => {
    const {id} = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();

    const deleteDialog = useDialog();

    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [orderBy, setOrderBy] = useState("title");
    const [order, setOrder] = useState("asc");

    const [actionMenuAnchor, setActionMenuAnchor] = useState(null);
    const [selectedProblem, setSelectedProblem] = useState(null);

    const handleActionMenuOpen = useCallback((event, problem) => {
        setActionMenuAnchor(event.currentTarget);
        setSelectedProblem(problem);
    }, []);

    const handleActionMenuClose = useCallback(() => {
        setActionMenuAnchor(null);
        setSelectedProblem(null);
    }, []);

    const {data: topicData, isLoading: isTopicLoading} = useQuery({
        queryKey: ["topic", id],
        queryFn: () => getTopicById(id),
        enabled: Boolean(id)
    });

    const {data: problemsData, isLoading: isProblemsLoading} = useQuery({
        queryKey: ["topicProblems", id],
        queryFn: () => getTopicProblems(id),
        enabled: Boolean(id)
    });

    const topic = useMemo(() => {
        if (topicData?.data) return topicData.data;
        if (topicData) return topicData;
        return {id, name: location.state?.topicName || "Chủ đề"};
    }, [topicData, id, location.state]);

    const rawProblems = useMemo(() => {
        if (Array.isArray(problemsData)) return problemsData;
        if (Array.isArray(problemsData?.data)) return problemsData.data;
        if (Array.isArray(problemsData?.data?.content)) return problemsData.data.content;
        if (Array.isArray(problemsData?.content)) return problemsData.content;
        return [];
    }, [problemsData]);

    const removeMutation = useMutation({
        mutationFn: (problemId) => removeProblemFromTopic(id, problemId),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["topicProblems", id]});
            queryClient.invalidateQueries({queryKey: ["topics"]});
            showSuccess("Đã gỡ bài tập khỏi chủ đề thành công!");
            deleteDialog.closeDialog();
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Có lỗi xảy ra khi gỡ bài tập!";
            showError(message);
        }
    });

    const handleBack = useCallback(() => {
        navigate(location.pathname.startsWith("/teacher") ? TEACHER_PATHS.TOPICS : ADMIN_PATHS.TOPICS);
    }, [navigate, location.pathname]);

    const handleRequestSort = useCallback((property) => {
        setOrder((prev) => (orderBy === property && prev === "asc" ? "desc" : "asc"));
        setOrderBy(property);
        setPage(0);
    }, [orderBy]);

    const handleChangePage = useCallback((eventOrNewPage, maybeNewPage) => {
        const next = typeof maybeNewPage === "number"
            ? maybeNewPage
            : (typeof eventOrNewPage === "number" ? eventOrNewPage : 0);
        setPage(next);
    }, []);

    const handleChangeRowsPerPage = useCallback((eventOrValue) => {
        const val = typeof eventOrValue === "object"
            ? eventOrValue?.target?.value
            : eventOrValue;
        setRowsPerPage(parseInt(val, 10) || 10);
        setPage(0);
    }, []);

    const filteredProblems = useMemo(() => {
        let list = rawProblems.filter((p) => {
            if (!searchTerm) return true;
            const term = searchTerm.toLowerCase();
            return (
                p.title?.toLowerCase().includes(term) ||
                p.slug?.toLowerCase().includes(term)
            );
        });

        return list.sort((a, b) => {
            const valA = a[orderBy] ?? "";
            const valB = b[orderBy] ?? "";
            if (valA < valB) return order === "asc" ? -1 : 1;
            if (valA > valB) return order === "asc" ? 1 : -1;
            return 0;
        });
    }, [rawProblems, searchTerm, orderBy, order]);

    const paginatedProblems = useMemo(() => {
        return filteredProblems.slice(page * rowsPerPage, (page + 1) * rowsPerPage);
    }, [filteredProblems, page, rowsPerPage]);

    return {
        topic,
        problems: paginatedProblems,
        totalCount: filteredProblems.length,
        isLoading: isTopicLoading || isProblemsLoading,
        isRemoving: removeMutation.isPending,
        searchTerm,
        onSearchChange: (val) => {
            setSearchTerm(val);
            setPage(0);
        },
        pagination: {
            page,
            rowsPerPage,
            totalCount: filteredProblems.length,
            onPageChange: handleChangePage,
            onRowsPerPageChange: handleChangeRowsPerPage
        },
        sorting: {
            orderBy,
            order,
            onRequestSort: handleRequestSort
        },
        deleteDialog,
        actionMenu: {
            anchorEl: actionMenuAnchor,
            selectedProblem,
            onOpen: handleActionMenuOpen,
            onClose: handleActionMenuClose
        },
        handleBack,
        handleConfirmRemove: (problem) => deleteDialog.openDialog(problem),
        handleExecuteRemove: () => {
            if (deleteDialog.data?.id) {
                removeMutation.mutate(deleteDialog.data.id);
            }
        }
    };
};
