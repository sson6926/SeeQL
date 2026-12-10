import {Avatar, Box, Button, Chip, TableCell, TableRow, Typography} from "@mui/material";
import {CheckCircleOutlined, RemoveCircleOutlineOutlined} from "@mui/icons-material";
import dayjs from "dayjs";

const actionButtonSx = {borderRadius: 1, textTransform: "none", fontWeight: 600, fontSize: "0.75rem", px: 1.5, py: 0.5, whiteSpace: "nowrap"};

export const ContestParticipantRow = ({item, order, canModerate = false, onOpenLogs, onDisqualify, onRestore}) => {
    const isDisqualified = item.status === "DISQUALIFIED";
    const formattedDate = item.registeredAt ? dayjs(item.registeredAt).format("DD/MM/YYYY HH:mm") : "—";
    const participantId = item.id || item.participantId;

    const handleKeyDown = (event) => {
        if (event.target === event.currentTarget && event.key === "Enter") onOpenLogs(item);
    };

    const handleAction = (event, action) => {
        event.stopPropagation();
        action?.(participantId);
    };

    return (
        <TableRow
            hover
            tabIndex={canModerate ? 0 : undefined}
            onClick={canModerate ? () => onOpenLogs(item) : undefined}
            onKeyDown={canModerate ? handleKeyDown : undefined}
            sx={{cursor: canModerate ? "pointer" : "default", "&:last-child td, &:last-child th": {border: 0}}}
        >
            <TableCell sx={{textAlign: "center"}}>
                <Typography variant="body2" sx={{fontWeight: 700, color: "text.secondary"}}>
                    #{order}
                </Typography>
            </TableCell>
            <TableCell>
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <Avatar sx={{width: 32, height: 32, fontSize: 13, bgcolor: "divider", color: "text.primary"}}>
                        {item.name ? item.name.charAt(0).toUpperCase() : "U"}
                    </Avatar>
                    <Typography variant="body2" sx={{fontWeight: 700}}>
                        {item.name || "Thí sinh ẩn danh"}
                    </Typography>
                </Box>
            </TableCell>
            <TableCell sx={{textAlign: "center"}}>
                <Chip
                    icon={isDisqualified ? <RemoveCircleOutlineOutlined sx={{fontSize: 14}} /> : <CheckCircleOutlined sx={{fontSize: 14}} />}
                    label={isDisqualified ? "Mất quyền thi" : "Đã đăng ký"}
                    color={isDisqualified ? "error" : "success"}
                    size="small"
                    variant="outlined"
                    sx={{borderRadius: 1, fontWeight: 700, fontSize: "0.75rem"}}
                />
            </TableCell>
            <TableCell sx={{textAlign: "right"}}>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {formattedDate}
                </Typography>
            </TableCell>
            {canModerate && (
                <TableCell sx={{textAlign: "right"}}>
                    {isDisqualified ? (
                        <Button
                            size="small"
                            variant="outlined"
                            color="success"
                            startIcon={<CheckCircleOutlined sx={{fontSize: 16}} />}
                            onClick={(event) => handleAction(event, onRestore)}
                            sx={actionButtonSx}
                        >
                            Khôi phục quyền
                        </Button>
                    ) : (
                        <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            startIcon={<RemoveCircleOutlineOutlined sx={{fontSize: 16}} />}
                            onClick={(event) => handleAction(event, onDisqualify)}
                            sx={actionButtonSx}
                        >
                            Hủy quyền thi
                        </Button>
                    )}
                </TableCell>
            )}
        </TableRow>
    );
};