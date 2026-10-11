import {lazy, Suspense} from "react";
import {Box, Button, Typography} from "@mui/material";
import {PersonAddOutlined} from "@mui/icons-material";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {useUserList} from "./useUserList.js";
import {useUserTableColumns} from "./hooks/useUserTableColumns.jsx";
import {UserListToolbar} from "./components/UserListToolbar.jsx";
import {UserCardItem} from "./components/UserCardItem.jsx";
import {UserActionMenu} from "./components/UserActionMenu.jsx";

const CreateUserDialog = lazy(() => import("@ui/modal/CreateUserDialog.jsx"));
const DeleteConfirmDialog = lazy(() => import("@ui/modal/DeleteConfirmDialog.jsx"));
const EditUserRoleDialog = lazy(() => import("@ui/modal/EditUserRoleDialog.jsx"));
const EditUserDialog = lazy(() => import("@ui/modal/EditUserDialog.jsx"));

export const UserListPage = () => {
    const {data, filters, pagination, sorting, menus, dialogs, actions} = useUserList();
    const columns = useUserTableColumns();

    return (
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", md: "center"},
                    gap: 2,
                    mb: 3
                }}
            >
                <Box sx={{minWidth: 0}}>
                    <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        Quản lý người dùng
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Quản lý thông tin tài khoản, danh sách và quyền hạn người dùng trong hệ thống.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    color="primary"
                    onClick={dialogs.createDialog.openDialog}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2,
                        py: 0.75,
                        whiteSpace: "nowrap"
                    }}
                >
                    + Tạo người dùng
                </Button>
            </Box>

            <ResponsiveDataTable
                columns={columns}
                data={data.users}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                sorting={sorting}
                emptyMessage={data.isLoading ? "Đang tải dữ liệu..." : "Không tìm thấy người dùng nào phù hợp."}
                actions={{
                    hasActions: true,
                    onActionClick: menus.actionMenu.onOpen
                }}
                cardConfig={{
                    mobileBreakpoint: "md",
                    cardBorderRadius: 1,
                    renderMobileCard: (user, _idx, onAction) => (
                        <UserCardItem user={user} onAction={onAction} />
                    )
                }}
                toolbarActions={<UserListToolbar {...filters} />}
            />

            <UserActionMenu
                menu={menus.actionMenu}
                onEditClick={(target) => dialogs.editUserDialog.openDialog(target)}
                onRoleClick={(target) => dialogs.editRoleDialog.openDialog(target)}
                onDeleteClick={(target) => dialogs.deleteDialog.openDialog(target)}
            />

            <Suspense fallback={null}>
                {dialogs.createDialog.isOpen && (
                    <CreateUserDialog
                        open={dialogs.createDialog.isOpen}
                        onClose={dialogs.createDialog.closeDialog}
                        onConfirm={actions.handleCreateUser}
                        availableRoles={data.allRoles}
                        loading={data.isCreatingUser}
                    />
                )}
                {dialogs.editUserDialog.isOpen && (
                    <EditUserDialog
                        open={dialogs.editUserDialog.isOpen}
                        onClose={dialogs.editUserDialog.closeDialog}
                        onConfirm={actions.handleSaveUser}
                        user={dialogs.editUserDialog.data || menus.actionMenu.selectedUser}
                        loading={data.isUpdatingUser}
                    />
                )}
                {dialogs.editRoleDialog.isOpen && (
                    <EditUserRoleDialog
                        open={dialogs.editRoleDialog.isOpen}
                        onClose={dialogs.editRoleDialog.closeDialog}
                        onConfirm={actions.handleSaveRoles}
                        user={dialogs.editRoleDialog.data || menus.actionMenu.selectedUser}
                        availableRoles={data.allRoles}
                        loading={data.isUpdatingRoles}
                    />
                )}
                {dialogs.deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={dialogs.deleteDialog.isOpen}
                        onClose={dialogs.deleteDialog.closeDialog}
                        onConfirm={actions.handleDeleteUser}
                        entityLabel="người dùng"
                        itemName={(dialogs.deleteDialog.data || menus.actionMenu.selectedUser)?.name || (dialogs.deleteDialog.data || menus.actionMenu.selectedUser)?.email}
                        description="Tài khoản này sẽ bị xóa khỏi hệ thống."
                        warningNote="Hành động này không thể hoàn tác. Bạn có chắc chắn muốn xóa tài khoản này không?"
                        confirmText={data.isDeleting ? "Đang xóa..." : "Xóa tài khoản"}
                        cancelText="Giữ lại"
                    />
                )}
            </Suspense>
        </Box>
    );
};
