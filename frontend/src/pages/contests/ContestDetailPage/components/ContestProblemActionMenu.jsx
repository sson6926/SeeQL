import {
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Typography
} from "@mui/material";
import {DeleteOutlined, VisibilityOutlined} from "@mui/icons-material";

export const ContestProblemActionMenu = ({
    anchorEl,
    open,
    onClose,
    activeProblem,
    onProblemClick,
    canEditContest,
    onDeleteProblem
}) => {
    return (
        <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={onClose}
            slotProps={{
                paper: {
                    sx: {
                        minWidth: 160,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "divider",
                        boxShadow: "0 4px 16px rgba(0,0,0,0.1)"
                    }
                }
            }}
        >
            <MenuItem
                onClick={() => {
                    const target = activeProblem;
                    onClose();
                    if (target) onProblemClick(target);
                }}
            >
                <ListItemIcon>
                    <VisibilityOutlined sx={{fontSize: 18}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500}}>
                        Xem bài thi
                    </Typography>
                </ListItemText>
            </MenuItem>

            {canEditContest && onDeleteProblem && (
                <MenuItem
                    onClick={() => {
                        const target = activeProblem;
                        onClose();
                        if (target) onDeleteProblem(target);
                    }}
                    sx={{color: "error.main"}}
                >
                    <ListItemIcon sx={{color: "error.main"}}>
                        <DeleteOutlined sx={{fontSize: 18}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500, color: "error.main"}}>
                            Gỡ khỏi kỳ thi
                        </Typography>
                    </ListItemText>
                </MenuItem>
            )}
        </Menu>
    );
};
