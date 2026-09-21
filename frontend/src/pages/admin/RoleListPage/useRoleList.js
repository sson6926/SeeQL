import {useCallback, useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {createRole, getRoles} from "@services/roleService.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";

export const useRoleList = () => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const createRoleDialog = useDialog();

    const [queryParams, setQueryParams] = useState({
        searchTerm: "",
        orderBy: "name",
        order: "asc",
        page: 0,
        rowsPerPage: 10
    });

    const updateQueryParams = useCallback((patch) => {
        setQueryParams((prev) => ({...prev, ...patch}));
    }, []);

    const {data: responseData, isLoading, isFetching} = useQuery({
        queryKey: ["roles"],
        queryFn: getRoles
    });

    const rawRoles = useMemo(() => responseData?.data || [], [responseData]);

    const createMutation = useMutation({
        mutationFn: createRole,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["roles"]});
            showSuccess("Đã thêm vai trò mới thành công!");
            createRoleDialog.closeDialog();
        },
        onError: () => {
            showError("Có lỗi xảy ra khi tạo vai trò!");
        }
    });

    const filteredAndSortedRoles = useMemo(() => {
        const {searchTerm, orderBy, order} = queryParams;

        return rawRoles.filter((role) => {
            const matchesSearch = !searchTerm ||
                role.name?.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesSearch;
        }).sort((a, b) => {
            const valA = String(a[orderBy] || "").toLowerCase();
            const valB = String(b[orderBy] || "").toLowerCase();
            if (valA < valB) return order === "asc" ? -1 : 1;
            if (valA > valB) return order === "asc" ? 1 : -1;
            return 0;
        });
    }, [rawRoles, queryParams]);

    const paginatedRoles = useMemo(() => {
        const {page, rowsPerPage} = queryParams;
        return filteredAndSortedRoles.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
    }, [filteredAndSortedRoles, queryParams]);

    const handleCreateRole = useCallback((name) => {
        if (!name || !name.trim()) {
            showError("Vui lòng nhập tên vai trò!");
            return;
        }
        createMutation.mutate({name: name.trim()});
    }, [createMutation, showError]);

    const handleRequestSort = useCallback((property) => {
        setQueryParams((prev) => ({
            ...prev,
            order: prev.orderBy === property && prev.order === "asc" ? "desc" : "asc",
            orderBy: property,
            page: 0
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

    return {
        createRoleDialog,
        searchTerm: queryParams.searchTerm,
        setSearchTerm: (val) => updateQueryParams({searchTerm: val, page: 0}),
        orderBy: queryParams.orderBy,
        order: queryParams.order,
        page: queryParams.page,
        rowsPerPage: queryParams.rowsPerPage,
        roles: paginatedRoles,
        totalCount: filteredAndSortedRoles.length,
        isLoading,
        isFetching,
        isCreating: createMutation.isPending,
        handleCreateRole,
        handleRequestSort,
        handleChangePage,
        handleChangeRowsPerPage
    };
};
