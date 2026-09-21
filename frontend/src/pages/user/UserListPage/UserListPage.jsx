import {lazy, Suspense, useMemo} from "react";
import {
    Avatar,
    Box,
    Card,
    IconButton,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Typography
} from "@mui/material";
import {Grid} from "@mui/material";
import {
    AdminPanelSettingsOutlined,
    DeleteOutlined,
    EditOutlined,
    MoreVert,
    PersonOutlined,
    Search
} from "@mui/icons-material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getRoleTagProps} from "@utils/user/userHelpers.js";
import {USER_ROLE_OPTIONS} from "@constants/userRoles.js";
import {useUserList} from "./useUserList.js";

const DeleteConfirmDialog = lazy(() => import("@ui/modal/DeleteConfirmDialog.jsx"));
const EditUserRoleDialog = lazy(() => import("@ui/modal/EditUserRoleDialog.jsx"));
const EditUserDialog = lazy(() => import("@ui/modal/EditUserDialog.jsx"));

export const UserListPage = () => {
    const {
        actionAnchorEl,
        selectedUser,
        deleteDialog,
        editRoleDialog,
        editUserDialog,
        allRoles,
        searchTerm,
        setSearchTerm,
        selectedRole,
        setSelectedRole,
        orderBy,
        order,
        page,
        rowsPerPage,
        users,
        totalCount,
        isLoading,
        isDeleting,
        isUpdatingRoles,
        isUpdatingUser,
        handleActionMenuOpen,
        handleActionMenuClose,
        handleDeleteUser,
        handleSaveUser,
        handleSaveRoles,
        handleRequestSort,
        handleChangePage,
        handleChangeRowsPerPage
    } = useUserList();

    const columns = useMemo(() => [
        {
            id: "name",
            label: "Người dùng",
            minWidth: 240,
            render: (user) => (
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText"
                        }}
                    >
                        {user.name ? user.name.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 18}} />}
                    </Avatar>
                    <Box sx={{minWidth: 0}}>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", lineHeight: 1.3}}>
                            {user.name || "Chưa đặt tên"}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            {user.email}
                        </Typography>
                    </Box>
                </Box>
            )
        },
        {
            id: "roles",
            label: "Vai trò",
            minWidth: 180,
            sortable: false,
            render: (user) => (
                <Box sx={{display: "flex", flexWrap: "wrap", gap: 0.75}}>
                    {user.roles && user.roles.length > 0 ? (
                        user.roles.map((role) => {
                            const tagProps = getRoleTagProps(role);
                            return (
                                <TagBadge key={role} color={tagProps.color} size="small">
                                    {tagProps.label}
                                </TagBadge>
                            );
                        })
                    ) : (
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Chưa phân vai trò
                        </Typography>
                    )}
                </Box>
            )
        },
        {
            id: "createdAt",
            label: "Ngày tạo",
            minWidth: 150,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (user) => formatDateTime(user.createdAt)
        },
        {
            id: "updatedAt",
            label: "Cập nhật",
            minWidth: 150,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (user) => formatDateTime(user.updatedAt)
        }
    ], []);

    const renderUserCard = (user, _index, onAction) => (
        <Card
            elevation={0}
            sx={{
                p: 2,
                height: "100%",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
            }}
        >
            <Box>
                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1, mb: 1.5}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                        <Avatar
                            sx={{
                                width: 40,
                                height: 40,
                                fontSize: "1rem",
                                fontWeight: 600,
                                backgroundColor: "primary.main",
                                color: "primary.contrastText"
                            }}
                        >
                            {user.name ? user.name.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 20}} />}
                        </Avatar>
                        <Box sx={{minWidth: 0}}>
                            <Typography variant="subtitle2" sx={{fontWeight: 600, color: "text.primary"}}>
                                {user.name || "Chưa đặt tên"}
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary", wordBreak: "break-all"}}>
                                {user.email}
                            </Typography>
                        </Box>
                    </Box>

                    <IconButton
                        size="small"
                        onClick={(e) => onAction && onAction(e, user)}
                        aria-label="Thao tác người dùng"
                        sx={{color: "text.secondary", mt: -0.5, mr: -0.5}}
                    >
                        <MoreVert fontSize="small" />
                    </IconButton>
                </Box>

                <Box sx={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: 0.75, mb: 1.5}}>
                    {user.roles && user.roles.length > 0 ? (
                        user.roles.map((role) => {
                            const tagProps = getRoleTagProps(role);
                            return (
                                <TagBadge key={role} color={tagProps.color} size="small">
                                    {tagProps.label}
                                </TagBadge>
                            );
                        })
                    ) : (
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Chưa phân vai trò
                        </Typography>
                    )}
                </Box>
            </Box>

            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1}}>
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    Tạo: {formatDateTime(user.createdAt)}
                </Typography>
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    Cập nhật: {formatDateTime(user.updatedAt)}
                </Typography>
            </Box>
        </Card>
    );

    const toolbarActions = (
        <Grid container spacing={1.5} sx={{alignItems: "center"}}>
            <Grid size={{xs: 12, sm: 7, md: 5}}>
                <FormInput
                    variant="outlined"
                    placeholder="Tìm kiếm theo họ tên, email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    startIcon={<Search sx={{color: "text.secondary", fontSize: 20}} />}
                />
            </Grid>
            <Grid size={{xs: 12, sm: 5, md: 4}}>
                <FormSelect
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    options={USER_ROLE_OPTIONS}
                />
            </Grid>
        </Grid>
    );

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
            </Box>

            <ResponsiveDataTable
                columns={columns}
                data={users}
                keyExtractor={(item) => item.id}
                orderBy={orderBy}
                order={order}
                onRequestSort={handleRequestSort}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={totalCount}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                emptyMessage={isLoading ? "Đang tải dữ liệu..." : "Không tìm thấy người dùng nào phù hợp."}
                hasActions={true}
                onActionClick={handleActionMenuOpen}
                renderMobileCard={renderUserCard}
                mobileBreakpoint="md"
                cardBorderRadius={1}
                toolbarActions={toolbarActions}
            />

            <Menu
                anchorEl={actionAnchorEl}
                open={Boolean(actionAnchorEl)}
                onClose={handleActionMenuClose}
                slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 200, mt: 0.5}}}}
            >
                <MenuItem
                    onClick={() => {
                        const target = selectedUser;
                        handleActionMenuClose();
                        editUserDialog.openDialog(target);
                    }}
                    sx={{py: 1.25}}
                >
                    <ListItemIcon sx={{minWidth: 32}}>
                        <EditOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500}}>
                            Chỉnh sửa thông tin
                        </Typography>
                    </ListItemText>
                </MenuItem>

                <MenuItem
                    onClick={() => {
                        const target = selectedUser;
                        handleActionMenuClose();
                        editRoleDialog.openDialog(target);
                    }}
                    sx={{py: 1.25}}
                >
                    <ListItemIcon sx={{minWidth: 32}}>
                        <AdminPanelSettingsOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500}}>
                            Gán vai trò
                        </Typography>
                    </ListItemText>
                </MenuItem>

                <MenuItem
                    onClick={() => {
                        const target = selectedUser;
                        handleActionMenuClose();
                        deleteDialog.openDialog(target);
                    }}
                    sx={{py: 1.25, color: "error.main"}}
                >
                    <ListItemIcon sx={{minWidth: 32, color: "error.main"}}>
                        <DeleteOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500, color: "error.main"}}>
                            Xóa người dùng
                        </Typography>
                    </ListItemText>
                </MenuItem>
            </Menu>

            <Suspense fallback={null}>
                {editUserDialog.isOpen && (
                    <EditUserDialog
                        open={editUserDialog.isOpen}
                        onClose={editUserDialog.closeDialog}
                        onConfirm={handleSaveUser}
                        user={editUserDialog.data || selectedUser}
                        loading={isUpdatingUser}
                    />
                )}
                {editRoleDialog.isOpen && (
                    <EditUserRoleDialog
                        open={editRoleDialog.isOpen}
                        onClose={editRoleDialog.closeDialog}
                        onConfirm={handleSaveRoles}
                        user={editRoleDialog.data || selectedUser}
                        availableRoles={allRoles}
                        loading={isUpdatingRoles}
                    />
                )}
                {deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={deleteDialog.isOpen}
                        onClose={deleteDialog.closeDialog}
                        onConfirm={handleDeleteUser}
                        entityLabel="người dùng"
                        itemName={(deleteDialog.data || selectedUser)?.name || (deleteDialog.data || selectedUser)?.email}
                        description="Tài khoản này sẽ bị xóa khỏi hệ thống."
                        warningNote="Hành động này không thể hoàn tác. Bạn có chắc chắn muốn xóa tài khoản này không?"
                        confirmText={isDeleting ? "Đang xóa..." : "Xóa tài khoản"}
                        cancelText="Giữ lại"
                    />
                )}
            </Suspense>
        </Box>
    );
};
