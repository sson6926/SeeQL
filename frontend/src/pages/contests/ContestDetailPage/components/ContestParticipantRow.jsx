import {Avatar, Box, Button, TableCell, TableRow, Typography} from "@mui/material";
import {CheckCircleOutlined, PolicyOutlined, RemoveCircleOutlineOutlined} from "@mui/icons-material";
import dayjs from "dayjs";
import {CONTEST_PARTICIPANT_STATUS} from "@constants/contestConstants.js";
import {ContestParticipantStatusChip} from "./ContestParticipantStatusChip.jsx";

const actionButtonSx = {borderRadius: 1, textTransform: "none", fontWeight: 600, fontSize: "0.75rem", px: 1.5, py: 0.5, whiteSpace: "nowrap"};

export const ContestParticipantRow = ({item, order, canModerate = false, onOpenLogs, onDisqualify, onRestore}) => {
    const isDisqualified = item.status === CONTEST_PARTICIPANT_STATUS.DISQUALIFIED;
    const formattedDate = item.registeredAt ? dayjs(item.registeredAt).format("DD/MM/YYYY HH:mm") : "—";
    const participantId = item.id || item.participantId;

    return (
        <TableRow hover sx={{"&:last-child td, &:last-child th": {border: 0}}}>
            <TableCell sx={{textAlign: "center"}}>
                <Typography variant="body2" sx={{fontWeight: 700, color: "text.secondary"}}>
                    #{order}
                </Typography>
            </TableCell>
            <TableCell>
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <Avatar
                        src={item.avatarUrl || undefined}
                        alt={item.name || "Thí sinh"}
                        sx={{width: 32, height: 32, fontSize: 13, bgcolor: "divider", color: "text.primary"}}
                    >
                        {item.name ? item.name.charAt(0).toUpperCase() : "U"}
                    </Avatar>
                    <Typography variant="body2" sx={{fontWeight: 700}}>
                        {item.name || "Thí sinh ẩn danh"}
                    </Typography>
                </Box>
            </TableCell>
            <TableCell sx={{textAlign: "center"}}>
                <ContestParticipantStatusChip status={item.status} />
            </TableCell>
            <TableCell sx={{textAlign: "right"}}>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {formattedDate}
                </Typography>
            </TableCell>
            {canModerate && (
                <TableCell sx={{textAlign: "center"}}>
                    <Button
                        size="small"
                        variant="text"
                        color="inherit"
                        startIcon={<PolicyOutlined sx={{fontSize: 16, color: "warning.main"}} />}
                        onClick={() => onOpenLogs(item)}
                        sx={actionButtonSx}
                    >
                        Xem nhật ký
                    </Button>
                </TableCell>
            )}
            {canModerate && (
                <TableCell sx={{textAlign: "right"}}>
                    {isDisqualified ? (
                        <Button
                            size="small"
                            variant="outlined"
                            color="success"
                            startIcon={<CheckCircleOutlined sx={{fontSize: 16}} />}
                            onClick={() => onRestore?.(participantId)}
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
                            onClick={() => onDisqualify?.(participantId)}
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