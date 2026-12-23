import {Box, CircularProgress, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography} from "@mui/material";
import dayjs from "dayjs";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {ParticipantLogTypeBadge} from "./ParticipantLogTypeBadge.jsx";

export const ParticipantLogTable = ({logs = [], isLoading = false, isError = false}) => {
    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", py: 6}}>
                <CircularProgress size={28} />
            </Box>
        );
    }

    if (isError || logs.length === 0) {
        return <CardEmptyState isError={isError} message="Không có vi phạm nào" />;
    }

    return (
        <TableContainer>
            <Table sx={{minWidth: 720, "& .MuiTableCell-root": {py: 2, px: 2.5}}}>
                <TableHead>
                    <TableRow sx={{backgroundColor: "action.hover"}}>
                        <TableCell sx={{fontWeight: 700, width: 150}}>Thời gian</TableCell>
                        <TableCell sx={{fontWeight: 700, width: 320}}>Loại vi phạm</TableCell>
                        <TableCell sx={{fontWeight: 700}}>Chi tiết</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {logs.map((log) => (
                        <TableRow key={log.id} hover sx={{"&:last-child td": {border: 0}}}>
                            <TableCell sx={{whiteSpace: "nowrap"}}>
                                <Typography variant="body2" sx={{fontWeight: 700, fontVariantNumeric: "tabular-nums"}}>
                                    {dayjs(log.createdAt).format("HH:mm:ss")}
                                </Typography>
                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                    {dayjs(log.createdAt).format("DD/MM/YYYY")}
                                </Typography>
                            </TableCell>
                            <TableCell>
                                <ParticipantLogTypeBadge type={log.type} />
                            </TableCell>
                            <TableCell sx={{color: "text.secondary", wordBreak: "break-word"}}>{log.message}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
};