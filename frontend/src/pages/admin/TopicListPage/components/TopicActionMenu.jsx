import {ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {AssignmentOutlined, DeleteOutlined, EditOutlined} from "@mui/icons-material";

export const TopicActionMenu = ({
    anchorEl,
    selectedTopic,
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

            <MenuItem
                onClick={() => {
                    const topic = selectedTopic;
                    onClose();
                    onDeleteClick(topic);
                }}
                sx={{py: 1.25, color: "error.main"}}
            >
                <ListItemIcon sx={{minWidth: 32, color: "error.main"}}>
                    <DeleteOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500, color: "error.main"}}>
                        Xóa chủ đề
                    </Typography>
                </ListItemText>
            </MenuItem>
        </Menu>
    );
};
