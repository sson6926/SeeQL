import {useCallback, useMemo, useState} from "react";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDialog} from "@hooks/useDialog.js";
import {useAuthStore} from "@stores/useAuthStore.js";
import {createUser, deleteUser, getUsers, updateUser, updateUserRoles} from "@services/userService.js";
import {getRoles} from "@services/roleService.js";

export const useUserList = () => {
    const queryClient = useQueryClient();
    const {showSuccess, showError} = useAppSnackbar();
    const currentUser = useAuthStore((state) => state.user);

    const [actionAnchorEl, setActionAnchorEl] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    const deleteDialog = useDialog();
    const editRoleDialog = useDialog();
    const editUserDialog = useDialog();
    const createDialog = useDialog();

    const [queryParams, setQueryParams] = useState({
        searchTerm: "",
        selectedRole: "",
        orderBy: "name",
        order: "asc",
        page: 0,
        rowsPerPage: 10
    });

    const {data: usersData, isLoading, isFetching} = useQuery({
        queryKey: ["users", queryParams],
        queryFn: () => {
            const role = queryParams.selectedRole || undefined;

            const params = {
                page: queryParams.page,
                size: queryParams.rowsPerPage
            };

            if (queryParams.searchTerm?.trim()) {
                params.name = queryParams.searchTerm.trim();
            }

            if (role) {
                params.role = role;
            }

            if (queryParams.orderBy) {
                params.sort = `${queryParams.orderBy},${queryParams.order}`;
            }

            return getUsers(params);
        },
        keepPreviousData: true
    });

    const {data: rolesData} = useQuery({
        queryKey: ["roles"],
        queryFn: getRoles
    });

    const rawUsers = useMemo(() => {
        if (Array.isArray(usersData)) return usersData;
        if (Array.isArray(usersData?.users)) return usersData.users;
        if (Array.isArray(usersData?.data?.users)) return usersData.data.users;
        if (Array.isArray(usersData?.data?.content)) return usersData.data.content;
        if (Array.isArray(usersData?.content)) return usersData.content;
        if (Array.isArray(usersData?.data)) return usersData.data;
        return [];
    }, [usersData]);

    const totalCount = useMemo(() => {
        if (usersData?.totalCount !== undefined) return usersData.totalCount;
        if (usersData?.data?.totalCount !== undefined) return usersData.data.totalCount;
        if (usersData?.totalElements !== undefined) return usersData.totalElements;
        if (usersData?.data?.totalElements !== undefined) return usersData.data.totalElements;
        return rawUsers.length;
    }, [usersData, rawUsers.length]);

    const allRoles = useMemo(() => {
        if (Array.isArray(rolesData)) return rolesData;
        if (Array.isArray(rolesData?.data)) return rolesData.data;
        if (Array.isArray(rolesData?.roles)) return rolesData.roles;
        if (Array.isArray(rolesData?.data?.roles)) return rolesData.data.roles;
        return [];
    }, [rolesData]);

    const updateQueryParams = useCallback((patch) => {
        setQueryParams((prev) => ({...prev, ...patch}));
    }, []);

    const handleActionMenuOpen = useCallback((event, user) => {
        setActionAnchorEl(event.currentTarget);
        setSelectedUser(user);
    }, []);

    const handleActionMenuClose = useCallback(() => {
        setActionAnchorEl(null);
    }, []);

    const deleteMutation = useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["users"]});
            showSuccess("Xóa người dùng thành công!");
            deleteDialog.closeDialog();
            setSelectedUser(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi xóa người dùng!");
        }
    });

    const updateUserMutation = useMutation({
        mutationFn: ({userId, data}) => updateUser(userId, data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["users"]});
            showSuccess("Cập nhật thông tin người dùng thành công!");
            editUserDialog.closeDialog();
            setSelectedUser(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi cập nhật thông tin người dùng!");
        }
    });

    const createUserMutation = useMutation({
        mutationFn: (formData) => createUser(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["users"]});
            showSuccess("Tạo người dùng mới thành công!");
            createDialog.closeDialog();
        },
        onError: (err) => {
            const message = err?.response?.data?.message || "Có lỗi xảy ra khi tạo người dùng!";
            showError(message);
        }
    });

    const updateRoleMutation = useMutation({
        mutationFn: ({userId, roles}) => updateUserRoles(userId, roles),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["users"]});
            showSuccess("Cập nhật vai trò người dùng thành công!");
            editRoleDialog.closeDialog();
            setSelectedUser(null);
        },
        onError: () => {
            showError("Có lỗi xảy ra khi cập nhật vai trò!");
        }
    });

    const handleCreateUser = useCallback((formData) => {
        createUserMutation.mutate(formData);
    }, [createUserMutation]);

    const handleDeleteUser = useCallback(() => {
        const userToDelete = deleteDialog.data || selectedUser;
        if (!userToDelete) return;

        if (currentUser && ((userToDelete.id && userToDelete.id === currentUser.id) || (userToDelete.email && userToDelete.email === currentUser.email))) {
            showError("Bạn không thể tự xóa tài khoản đang đăng nhập hiện tại!");
            deleteDialog.closeDialog();
            return;
        }

        deleteMutation.mutate(userToDelete.id);
    }, [currentUser, deleteDialog, deleteMutation, selectedUser, showError]);

    const handleSaveUser = useCallback((userIdOrData, maybeData) => {
        const targetUser = editUserDialog.data || selectedUser;
        const targetId = maybeData !== undefined ? userIdOrData : targetUser?.id;
        const data = maybeData !== undefined ? maybeData : userIdOrData;
        if (!targetId) return;
        updateUserMutation.mutate({userId: targetId, data});
    }, [editUserDialog.data, selectedUser, updateUserMutation]);

    const handleSaveRoles = useCallback((userIdOrRoles, maybeRoles) => {
        const targetUser = editRoleDialog.data || selectedUser;
        const targetId = maybeRoles !== undefined ? userIdOrRoles : targetUser?.id;
        const roles = maybeRoles !== undefined ? maybeRoles : userIdOrRoles;
        if (!targetId) return;
        updateRoleMutation.mutate({userId: targetId, roles});
    }, [editRoleDialog.data, selectedUser, updateRoleMutation]);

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

    const handleChangeRowsPerPage = useCallback((newRowsPerPageOrEvent) => {
        const value = typeof newRowsPerPageOrEvent === "object"
            ? newRowsPerPageOrEvent?.target?.value
            : newRowsPerPageOrEvent;

        const rows = parseInt(value, 10) || 10;
        setQueryParams((prev) => ({
            ...prev,
            rowsPerPage: rows,
            page: 0
        }));
    }, []);

    const filteredUsers = useMemo(() => {
        const searchTerm = queryParams.searchTerm;
        if (!searchTerm) return rawUsers;

        const term = searchTerm.toLowerCase();
        return rawUsers.filter((user) => {
            const matchName = user.name && user.name.toLowerCase().includes(term);
            const matchEmail = user.email && user.email.toLowerCase().includes(term);
            return matchName || matchEmail;
        });
    }, [queryParams.searchTerm, rawUsers]);

    return {
        data: {
            users: filteredUsers,
            totalCount,
            allRoles,
            isLoading,
            isFetching,
            isDeleting: deleteMutation.isPending,
            isUpdatingRoles: updateRoleMutation.isPending,
            isUpdatingUser: updateUserMutation.isPending,
            isCreatingUser: createUserMutation.isPending
        },
        filters: {
            searchTerm: queryParams.searchTerm,
            onSearchChange: (val) => updateQueryParams({searchTerm: val, page: 0}),
            selectedRole: queryParams.selectedRole,
            onRoleChange: (val) => updateQueryParams({selectedRole: val, page: 0}),
            onResetFilters: () => updateQueryParams({searchTerm: "", selectedRole: "", page: 0}),
            isFiltered: Boolean(queryParams.searchTerm?.trim() || queryParams.selectedRole)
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
            actionMenu: {
                anchorEl: actionAnchorEl,
                selectedUser,
                onOpen: handleActionMenuOpen,
                onClose: handleActionMenuClose
            }
        },
        dialogs: {
            createDialog,
            deleteDialog,
            editRoleDialog,
            editUserDialog
        },
        actions: {
            handleCreateUser,
            handleDeleteUser,
            handleSaveUser,
            handleSaveRoles
        }
    };
};
