import {useCallback, useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDialog} from "@hooks/useDialog.js";
import {createTopic, deleteTopic, getTopics, updateTopic} from "@services/topicService.js";

export const useTopicList = () => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();

    const createDialog = useDialog();
    const editDialog = useDialog();
    const deleteDialog = useDialog();
    const [actionAnchorEl, setActionAnchorEl] = useState(null);
    const [selectedTopic, setSelectedTopic] = useState(null);

    const [queryParams, setQueryParams] = useState({
        searchTerm: "",
        orderBy: "createdAt",
        order: "desc",
        page: 0,
        rowsPerPage: 20
    });

    const handleActionMenuOpen = useCallback((event, topic) => {
        setActionAnchorEl(event.currentTarget);
        setSelectedTopic(topic);
    }, []);

    const handleActionMenuClose = useCallback(() => {
        setActionAnchorEl(null);
        setSelectedTopic(null);
    }, []);

    const {data: topicsData, isLoading, isFetching} = useQuery({
        queryKey: ["topics"],
        queryFn: getTopics
    });

    const rawTopics = useMemo(() => {
        if (Array.isArray(topicsData)) return topicsData;
        if (Array.isArray(topicsData?.data)) return topicsData.data;
        if (Array.isArray(topicsData?.topics)) return topicsData.topics;
        return [];
    }, [topicsData]);

    const updateQueryParams = useCallback((patch) => {
        setQueryParams((prev) => ({...prev, ...patch}));
    }, []);

    const createMutation = useMutation({
        mutationFn: createTopic,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["topics"]});
            showSuccess("Tạo chủ đề thành công!");
            createDialog.closeDialog();
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Có lỗi xảy ra khi tạo chủ đề!";
            showError(message);
        }
    });

    const editMutation = useMutation({
        mutationFn: ({id, name}) => updateTopic(id, {name}),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["topics"]});
            showSuccess("Cập nhật chủ đề thành công!");
            editDialog.closeDialog();
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Có lỗi xảy ra khi cập nhật chủ đề!";
            showError(message);
        }
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => deleteTopic(id),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["topics"]});
            showSuccess("Xóa chủ đề thành công!");
            deleteDialog.closeDialog();
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Có lỗi xảy ra khi xóa chủ đề!";
            showError(message);
        }
    });

    const handleCreateTopic = useCallback((formData) => {
        createMutation.mutate(formData);
    }, [createMutation]);

    const handleEditTopic = useCallback((id, name) => {
        editMutation.mutate({id, name});
    }, [editMutation]);

    const handleDeleteTopic = useCallback((id) => {
        deleteMutation.mutate(id);
    }, [deleteMutation]);

    const handleRequestSort = useCallback((property) => {
        setQueryParams((prev) => ({
            ...prev,
            order: prev.orderBy === property && prev.order === "asc" ? "desc" : "asc",
            orderBy: property,
            page: 0
        }));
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

        const rows = parseInt(value, 10) || 20;
        setQueryParams((prev) => ({
            ...prev,
            rowsPerPage: rows,
            page: 0
        }));
    }, []);

    const filteredTopics = useMemo(() => {
        const {searchTerm, orderBy, order} = queryParams;

        let result = rawTopics.filter((topic) => {
            if (!searchTerm) return true;
            return topic.name?.toLowerCase().includes(searchTerm.toLowerCase());
        });

        return result.sort((a, b) => {
            const valA = a[orderBy] ?? "";
            const valB = b[orderBy] ?? "";
            if (valA < valB) return order === "asc" ? -1 : 1;
            if (valA > valB) return order === "asc" ? 1 : -1;
            return 0;
        });
    }, [queryParams, rawTopics]);

    const paginatedTopics = useMemo(() => {
        const {page, rowsPerPage} = queryParams;
        return filteredTopics.slice(page * rowsPerPage, (page + 1) * rowsPerPage);
    }, [filteredTopics, queryParams]);

    return {
        data: {
            topics: paginatedTopics,
            totalCount: filteredTopics.length,
            isLoading,
            isFetching,
            isCreating: createMutation.isPending
        },
        filters: {
            searchTerm: queryParams.searchTerm,
            onSearchChange: (val) => updateQueryParams({searchTerm: val, page: 0}),
            onResetFilters: () => updateQueryParams({searchTerm: "", page: 0}),
            isFiltered: Boolean(queryParams.searchTerm?.trim())
        },
        pagination: {
            page: queryParams.page,
            rowsPerPage: queryParams.rowsPerPage,
            totalCount: filteredTopics.length,
            onPageChange: handleChangePage,
            onRowsPerPageChange: handleChangeRowsPerPage
        },
        sorting: {
            orderBy: queryParams.orderBy,
            order: queryParams.order,
            onRequestSort: handleRequestSort
        },
        dialogs: {
            createDialog,
            editDialog,
            deleteDialog
        },
        menus: {
            actionMenu: {
                anchorEl: actionAnchorEl,
                selectedTopic,
                onOpen: handleActionMenuOpen,
                onClose: handleActionMenuClose
            }
        },
        actions: {
            handleCreateTopic,
            handleEditTopic,
            handleDeleteTopic
        }
    };
};
