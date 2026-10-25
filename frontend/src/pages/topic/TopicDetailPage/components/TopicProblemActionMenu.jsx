import {ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {LinkOffOutlined} from "@mui/icons-material";

export const TopicProblemActionMenu = ({anchorEl, selectedProblem, onClose, onRemoveClick}) => {
    if (!selectedProblem) return null;

    return (
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={onClose}
            slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 170, mt: 0.5}}}}
        >
            <MenuItem
                onClick={() => {
                    const target = selectedProblem;
                    onClose?.();
                    onRemoveClick?.(target);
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
                    <LinkOffOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 600, color: "inherit"}}>
                        Gỡ bài tập
                    </Typography>
                </ListItemText>
            </MenuItem>
        </Menu>
    );
};
