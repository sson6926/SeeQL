import {ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AdminPanelSettingsOutlined, DeleteOutlined, EditOutlined, PersonSearchOutlined} from "@mui/icons-material";
import {Link as RouterLink} from "react-router-dom";
import {useAuthStore} from "@stores/useAuthStore.js";
import {getAdminStudentPath} from "@utils/user/userHelpers.js";

export const UserActionMenu = ({menu, onEditClick, onRoleClick, onDeleteClick}) => {
    const {anchorEl, selectedUser, onClose} = menu || {};
    const currentUser = useAuthStore((state) => state.user);

    if (!selectedUser) return null;

    const detailPath = getAdminStudentPath(selectedUser);
    const isSelf = Boolean(
        currentUser &&
        ((selectedUser.id && currentUser.id && selectedUser.id === currentUser.id) ||
         (selectedUser.email && currentUser.email && userMatches(currentUser, selectedUser)))
    );

    return (
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={onClose}
            slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 200, mt: 0.5}}}}
        >
            {detailPath && (
                <MenuItem component={RouterLink} to={detailPath} onClick={onClose} sx={{py: 1.25}}>
                    <ListItemIcon sx={{minWidth: 32}}>
                        <PersonSearchOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>Xem chi tiết</ListItemText>
                </MenuItem>
            )}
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

            {!isSelf && (
                <MenuItem
                    onClick={() => {
                        const target = selectedUser;
                        onClose?.();
                        onDeleteClick(target);
                    }}
                    sx={(theme) => ({
                        py: 1.25,
                        color: theme.palette.mode === "dark" ? theme.palette.error.light : theme.palette.error.main,
                        "&:hover": {
                            backgroundColor: alpha(theme.palette.error.main, theme.palette.mode === "dark" ? 0.16 : 0.08)
                        }
                    })}
                >
                    <ListItemIcon sx={{minWidth: 32, color: "inherit"}}>
                        <DeleteOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "inherit"}}>
                            Xóa người dùng
                        </Typography>
                    </ListItemText>
                </MenuItem>
            )}
        </Menu>
    );
};

const userMatches = (current, target) => {
    return Boolean(target.email && current.email && target.email === current.email);
};
