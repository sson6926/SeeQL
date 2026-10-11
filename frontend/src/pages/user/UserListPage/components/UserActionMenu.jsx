import {ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {AdminPanelSettingsOutlined, DeleteOutlined, EditOutlined} from "@mui/icons-material";
import {useAuthStore} from "@stores/useAuthStore.js";

export const UserActionMenu = ({menu, onEditClick, onRoleClick, onDeleteClick}) => {
    const {anchorEl, selectedUser, onClose} = menu || {};
    const currentUser = useAuthStore((state) => state.user);

    if (!selectedUser) return null;

    const isSelf = Boolean(
        currentUser &&
        ((selectedUser.id && currentUser.id && selectedUser.id === currentUser.id) ||
         (selectedUser.email && currentUser.email && selectedUser.email === currentUser.email))
    );

    return (
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={onClose}
            slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 200, mt: 0.5}}}}
        >
            <MenuItem
                onClick={() => {
                    const target = selectedUser;
                    onClose?.();
                    onEditClick(target);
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
                    onClose?.();
                    onRoleClick(target);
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
                disabled={isSelf}
                onClick={() => {
                    if (isSelf) return;
                    const target = selectedUser;
                    onClose?.();
                    onDeleteClick(target);
                }}
                sx={{
                    py: 1.25,
                    color: isSelf ? "text.disabled" : "error.main",
                    "&.Mui-disabled": {
                        opacity: 0.6
                    }
                }}
            >
                <ListItemIcon sx={{minWidth: 32, color: isSelf ? "text.disabled" : "error.main"}}>
                    <DeleteOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500, color: isSelf ? "text.disabled" : "error.main"}}>
                        {isSelf ? "Không thể tự xóa tài khoản" : "Xóa người dùng"}
                    </Typography>
                </ListItemText>
            </MenuItem>
        </Menu>
    );
};
