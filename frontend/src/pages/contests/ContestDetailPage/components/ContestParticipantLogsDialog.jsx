import {Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Table, TableBody, TableCell, TableHead, TableRow, Typography} from "@mui/material";
import {PolicyOutlined} from "@mui/icons-material";
import dayjs from "dayjs";
import {CONTEST_EVENT_LOG_TYPE_LABELS} from "@constants/contestConstants.js";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {useParticipantEventLogs} from "@pages/contests/ContestDetailPage/useParticipantEventLogs.js";

const ParticipantLogList = ({contestId, userId}) => {
    const {logs, isLoading, isError} = useParticipantEventLogs(contestId, userId);

    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", py: 4}}>
                <CircularProgress size={28} />
            </Box>
        );
    }

    if (isError || logs.length === 0) {
        return <CardEmptyState isError={isError} message="Thí sinh chưa có vi phạm nào" />;
    }

    return (
        <Table stickyHeader sx={{"& .MuiTableCell-root": {py: 1.75, px: 2}}}>
            <TableHead>
                <TableRow>
                    <TableCell sx={{fontWeight: 700}}>Lỗi</TableCell>
                    <TableCell sx={{fontWeight: 700, textAlign: "right"}}>Thời gian</TableCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {logs.map((log) => (
                    <TableRow key={log.id} hover>
                        <TableCell sx={{fontWeight: 600}}>{CONTEST_EVENT_LOG_TYPE_LABELS[log.type] || log.type}</TableCell>
                        <TableCell sx={{textAlign: "right", color: "text.secondary", whiteSpace: "nowrap"}}>
                            {dayjs(log.createdAt).format("DD/MM/YYYY HH:mm:ss")}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};

export const ContestParticipantLogsDialog = ({contestId, participant, onClose}) => (
    <Dialog
        open={Boolean(participant)}
        onClose={onClose}
        maxWidth="md"
        aria-labelledby="participant-logs-title"
        slotProps={{
            paper: {
                sx: {
                    borderRadius: 2.5,
                    maxWidth: 760,
                    width: "100%",
                    height: "80vh",
                    display: "flex",
                    flexDirection: "column",
                    p: 3,
                    backgroundColor: "background.paper",
                    backgroundImage: "none",
                    border: "1px solid",
                    borderColor: "divider"
                }
            }
        }}
    >
        <DialogTitle
            id="participant-logs-title"
            sx={{display: "flex", alignItems: "center", gap: 1.25, fontWeight: 700, fontSize: "1.125rem", p: 0, mb: 2, color: "text.primary"}}
        >
            <PolicyOutlined sx={{color: "warning.main", fontSize: 24}} />
            Nhật ký giám sát
        </DialogTitle>
        <Typography variant="body2" sx={{color: "text.secondary", mb: 2.5}}>
            Các vi phạm được ghi nhận của thí sinh {participant?.name || ""}
        </Typography>
        <DialogContent sx={{p: 0, mb: 3, flex: 1, minHeight: 0, overflowY: "auto", pr: 0.5}}>
            {participant && <ParticipantLogList contestId={contestId} userId={participant.userId} />}
        </DialogContent>
        <DialogActions sx={{p: 0, gap: 1, justifyContent: "flex-end"}}>
            <Button color="inherit" onClick={onClose} sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5}}>
                Đóng
            </Button>
        </DialogActions>
    </Dialog>
);