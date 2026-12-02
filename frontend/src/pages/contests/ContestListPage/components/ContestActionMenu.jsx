import {Divider, ListItemIcon, ListItemText, Menu, MenuItem, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {CancelOutlined, DeleteOutlined, EditOutlined, VisibilityOutlined} from "@mui/icons-material";
import {CONTEST_STATUS} from "@constants/contestConstants.js";

export const ContestActionMenu = ({
    anchorEl,
    contest,
    onClose,
    onViewDetail,
    onEdit,
    onCancelContest,
    onDelete
}) => {
    if (!contest) return null;

    const canCancel = contest.status !== CONTEST_STATUS.CANCELLED && contest.status !== CONTEST_STATUS.FINISHED;

    return (
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={onClose}
            slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 195, mt: 0.5}}}}
        >
            <MenuItem
                onClick={() => {
                    const target = contest;
                    onClose();
                    onViewDetail?.(target);
                }}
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

            <MenuItem
                onClick={() => {
                    const target = contest;
                    onClose();
                    onEdit?.(target);
                }}
                sx={{py: 1.25}}
            >
                <ListItemIcon sx={{minWidth: 32}}>
                    <EditOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500}}>
                        Cập nhật thông tin
                    </Typography>
                </ListItemText>
            </MenuItem>

            {canCancel && (
                <MenuItem
                    onClick={() => {
                        const target = contest;
                        onClose();
                        onCancelContest?.(target);
                    }}
                    sx={{py: 1.25}}
                >
                    <ListItemIcon sx={{minWidth: 32}}>
                        <CancelOutlined sx={{fontSize: 20, color: "warning.main"}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500}}>
                            Hủy kỳ thi
                        </Typography>
                    </ListItemText>
                </MenuItem>
            )}

            <Divider sx={{my: 0.5}} />

            <MenuItem
                onClick={() => {
                    const target = contest;
                    onClose();
                    onDelete?.(target);
                }}
                sx={{
                    py: 1.25,
                    color: "error.main",
                    "&:hover": {
                        backgroundColor: (theme) => alpha(theme.palette.error.main, 0.08)
                    }
                }}
            >
                <ListItemIcon sx={{minWidth: 32, color: "error.main"}}>
                    <DeleteOutlined sx={{fontSize: 20}} />
                </ListItemIcon>
                <ListItemText>
                    <Typography variant="body2" sx={{fontWeight: 500, color: "error.main"}}>
                        Xóa kỳ thi
                    </Typography>
                </ListItemText>
            </MenuItem>
        </Menu>
    );
};
