import {ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AssignmentOutlined, DeleteOutlined, EditOutlined} from "@mui/icons-material";

export const TopicActionMenu = ({
    anchorEl,
    selectedTopic,
    isAdmin = true,
    onClose,
    onViewProblems,
    onEditClick,
    onDeleteClick
}) => {
    if (!selectedTopic) return null;

    return (
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={onClose}
            slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 170, mt: 0.5}}}}
        >
            <MenuItem
                onClick={() => {
                    const topic = selectedTopic;
                    onClose();
                    onViewProblems(topic);
                }}
                sx={{py: 1.25}}
            >
                <ListItemIcon sx={{minWidth: 32}}>
                    <AssignmentOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500}}>
                        Xem bài tập
                    </Typography>
                </ListItemText>
            </MenuItem>

            {isAdmin && (
                <MenuItem
                    onClick={() => {
                        const topic = selectedTopic;
                        onClose();
                        onEditClick(topic);
                    }}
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

            {isAdmin && (
                <MenuItem
                    onClick={() => {
                        const topic = selectedTopic;
                        onClose();
                        onDeleteClick(topic);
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
                            Xóa chủ đề
                        </Typography>
                    </ListItemText>
                </MenuItem>
            )}
        </Menu>
    );
};
