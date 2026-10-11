import {Link} from "react-router-dom";
import {ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {DeleteOutlined, EditOutlined, VisibilityOutlined} from "@mui/icons-material";
import {getProblemDetailUrl, getProblemEditUrl} from "@utils/problem/problemHelpers.js";

export const ProblemActionMenu = ({menu, pathname, permissions = {}, onDeleteClick}) => {
    const {anchorEl, selectedProblem, onClose} = menu || {};
    if (!selectedProblem) return null;

    const {canEdit, canDelete} = permissions;

    return (
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={onClose}
            slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 170, mt: 0.5}}}}
        >
            <MenuItem
                component={Link}
                to={getProblemDetailUrl(selectedProblem.id, pathname)}
                onClick={onClose}
                sx={{py: 1.25}}
            >
                <ListItemIcon sx={{minWidth: 32}}>
                    <VisibilityOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500}}>
                        Xem chi tiết
                    </Typography>
                </ListItemText>
            </MenuItem>

            {canEdit?.(selectedProblem) && (
                <MenuItem
                    component={Link}
                    to={getProblemEditUrl(selectedProblem.id, pathname)}
                    onClick={onClose}
                    sx={{py: 1.25}}
                >
                    <ListItemIcon sx={{minWidth: 32}}>
                        <EditOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500}}>
                            Chỉnh sửa
                        </Typography>
                    </ListItemText>
                </MenuItem>
            )}

            {canDelete?.(selectedProblem) && (
                <MenuItem
                    onClick={() => {
                        const target = selectedProblem;
                        onClose();
                        onDeleteClick(target);
                    }}
                    sx={{py: 1.25, color: "error.main"}}
                >
                    <ListItemIcon sx={{minWidth: 32, color: "error.main"}}>
                        <DeleteOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500, color: "error.main"}}>
                            Xóa bài tập
                        </Typography>
                    </ListItemText>
                </MenuItem>
            )}
        </Menu>
    );
};
