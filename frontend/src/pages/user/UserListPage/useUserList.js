import {useCallback, useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {deleteUser, getUsers, updateUser, updateUserRoles} from "@services/userService.js";
import {getRoles} from "@services/roleService.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";

import {USER_ROLE_OPTIONS} from "@constants/userRoles.js";

export const useUserList = () => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();

    const [actionAnchorEl, setActionAnchorEl] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    const deleteDialog = useDialog();
    const editRoleDialog = useDialog();
    const editUserDialog = useDialog();

    const [queryParams, setQueryParams] = useState({
        searchTerm: "",
        selectedRole: "",
        orderBy: "createdAt",
        order: "desc",
        page: 0,
        rowsPerPage: 10
    });

    const updateQueryParams = useCallback((patch) => {
        setQueryParams((prev) => ({...prev, ...patch}));
    }, []);

    const pageableParams = useMemo(() => {
        const params = {
            page: queryParams.page,
            size: queryParams.rowsPerPage
        };
        if (queryParams.orderBy) {
            params.sort = `${queryParams.orderBy},${queryParams.order}`;
        }
        return params;
    }, [queryParams.page, queryParams.rowsPerPage, queryParams.orderBy, queryParams.order]);

    const {data: responseData, isLoading, isFetching} = useQuery({
        queryKey: ["users", pageableParams],
        queryFn: () => getUsers(pageableParams),
        placeholderData: (previousData) => previousData
    });

    const {data: rolesData} = useQuery({
        queryKey: ["roles"],
        queryFn: getRoles
    });

    const allRoles = useMemo(() => rolesData?.data || [], [rolesData]);

    const deleteMutation = useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["users"]});
            showSuccess("Đã xóa người dùng thành công!");
            deleteDialog.closeDialog();
            setSelectedUser(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi xóa người dùng!");
        }
    });

    const updateUserMutation = useMutation({
        mutationFn: ({id, formData}) => updateUser(id, formData),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["users"]});
            showSuccess("Đã cập nhật thông tin người dùng thành công!");
            editUserDialog.closeDialog();
            setSelectedUser(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi cập nhật thông tin người dùng!");
        }
    });

    const updateRoleMutation = useMutation({
        mutationFn: ({id, roleIds}) => updateUserRoles(id, roleIds),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["users"]});
            showSuccess("Đã phân vai trò người dùng thành công!");
            editRoleDialog.closeDialog();
            setSelectedUser(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi phân vai trò!");
        }
    });

    const pageData = responseData?.data || {};
    const rawUsers = pageData?.content || [];
    const totalCount = pageData?.totalElements || 0;

    const filteredUsers = useMemo(() => {
        const {searchTerm, selectedRole} = queryParams;
        if (!searchTerm && !selectedRole) {
            return rawUsers;
        }

        return rawUsers.filter((user) => {
            const matchesSearch = !searchTerm ||
                user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email?.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesRole = !selectedRole ||
                user.roles?.some((role) => role.toUpperCase() === selectedRole.toUpperCase());

            return matchesSearch && matchesRole;
        });
    }, [rawUsers, queryParams]);

    const handleActionMenuOpen = useCallback((event, user) => {
        setActionAnchorEl(event.currentTarget);
        setSelectedUser(user);
    }, []);

    const handleActionMenuClose = useCallback(() => {
        setActionAnchorEl(null);
    }, []);

    const handleDeleteUser = useCallback(() => {
        const userToDelete = deleteDialog.data || selectedUser;
        if (!userToDelete) return;
        deleteMutation.mutate(userToDelete.id);
    }, [deleteDialog.data, deleteMutation, selectedUser]);

    const handleSaveUser = useCallback((userId, formData) => {
        updateUserMutation.mutate({id: userId, formData});
    }, [updateUserMutation]);

    const handleSaveRoles = useCallback((userId, roleIds) => {
        updateRoleMutation.mutate({id: userId, roleIds});
    }, [updateRoleMutation]);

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
        actionAnchorEl,
        selectedUser,
        deleteDialog,
        editRoleDialog,
        editUserDialog,
        allRoles,
        searchTerm: queryParams.searchTerm,
        setSearchTerm: (val) => updateQueryParams({searchTerm: val, page: 0}),
        selectedRole: queryParams.selectedRole,
        setSelectedRole: (val) => updateQueryParams({selectedRole: val, page: 0}),
        orderBy: queryParams.orderBy,
        order: queryParams.order,
        page: queryParams.page,
        rowsPerPage: queryParams.rowsPerPage,
        users: filteredUsers,
        totalCount,
        isLoading,
        isFetching,
        isDeleting: deleteMutation.isPending,
        isUpdatingRoles: updateRoleMutation.isPending,
        isUpdatingUser: updateUserMutation.isPending,
        handleActionMenuOpen,
        handleActionMenuClose,
        handleDeleteUser,
        handleSaveUser,
        handleSaveRoles,
        handleRequestSort,
        handleChangePage,
        handleChangeRowsPerPage
    };
};
