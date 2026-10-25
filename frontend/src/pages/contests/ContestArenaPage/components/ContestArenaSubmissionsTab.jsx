import {useState} from "react";
import {
    Box,
    Dialog,
    DialogContent,
    DialogTitle,
    Grid,
    IconButton,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";
import {Close, CodeOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";

export const ContestArenaSubmissionsTab = ({submissions = []}) => {
    const [selectedSubmission, setSelectedSubmission] = useState(null);

    if (submissions.length === 0) {
        return (
            <Typography variant="body2" sx={{color: "text.secondary", textAlign: "center", py: 4}}>
                Bạn chưa nộp lần nào cho bài thi này.
            </Typography>
        );
    }

    return (
        <>
            <TableContainer sx={{border: "1px solid", borderColor: "divider", borderRadius: 1}}>
                <Table size="small">
                    <TableHead>
                        <TableRow sx={{bgcolor: "action.hover"}}>
                            <TableCell sx={{fontWeight: 700}}>KẾT QUẢ</TableCell>
                            <TableCell sx={{fontWeight: 700, textAlign: "center"}}>THỜI GIAN</TableCell>
                            <TableCell sx={{fontWeight: 700, textAlign: "right"}}>LÚC</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {submissions.map((sub) => {
                            const vProps = getVerdictTagProps(sub.verdict || sub.status);
                            return (
                                <TableRow
                                    key={sub.id}
                                    hover
                                    sx={{cursor: "pointer"}}
                                    onClick={() => setSelectedSubmission(sub)}
                                >
                                    <TableCell>
                                        <TagBadge color={vProps.color} size="small">
                                            {vProps.label}
                                        </TagBadge>
                                    </TableCell>
                                    <TableCell sx={{textAlign: "center"}}>
                                        {sub.executionTimeMs != null ? `${sub.executionTimeMs} ms` : "-"}
                                    </TableCell>
                                    <TableCell sx={{textAlign: "right", color: "text.secondary", fontSize: "0.75rem"}}>
                                        {formatDateTime(sub.submittedAt)}
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog
                open={Boolean(selectedSubmission)}
                onClose={() => setSelectedSubmission(null)}
                maxWidth="sm"
                fullWidth
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: 2.5,
                            maxWidth: 520,
                            width: "100%",
                            p: 3,
                            backgroundColor: "background.paper",
                            backgroundImage: "none",
                            border: "1px solid",
                            borderColor: "divider"
                        }
                    }
                }}
            >
                <DialogTitle sx={{fontWeight: 700, fontSize: "1.125rem", p: 0, mb: 2, color: "text.primary", display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.25}}>
                        <CodeOutlined sx={{color: "primary.main", fontSize: 24}} />
                        <Typography variant="h6" sx={{fontWeight: 700, fontSize: "1.125rem"}}>
                            Chi tiết bài nộp
                        </Typography>
                    </Box>
                    <IconButton size="small" onClick={() => setSelectedSubmission(null)} aria-label="Đóng">
                        <Close fontSize="small" />
                    </IconButton>
                </DialogTitle>
                <DialogContent sx={{p: 0}}>
                    <Grid container spacing={1.5} sx={{mb: 2, p: 2, borderRadius: 1.5, backgroundColor: "action.hover", border: "1px solid", borderColor: "divider"}}>
                        <Grid size={{xs: 6}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Trạng thái</Typography>
                            {selectedSubmission && (
                                <TagBadge color={getVerdictTagProps(selectedSubmission.verdict || selectedSubmission.status).color} size="small">
                                    {getVerdictTagProps(selectedSubmission.verdict || selectedSubmission.status).label}
                                </TagBadge>
                            )}
                        </Grid>
                        <Grid size={{xs: 6}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian nộp</Typography>
                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                {selectedSubmission?.submittedAt ? formatDateTime(selectedSubmission.submittedAt) : "-"}
                            </Typography>
                        </Grid>
                        <Grid size={{xs: 6}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Ngôn ngữ</Typography>
                            <Typography variant="body2" sx={{fontWeight: 700}}>
                                {selectedSubmission?.dialect || "Chưa xác định"}
                            </Typography>
                        </Grid>
                        <Grid size={{xs: 6}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian thực thi</Typography>
                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                {selectedSubmission?.executionTimeMs != null ? `${selectedSubmission.executionTimeMs} ms` : "-"}
                            </Typography>
                        </Grid>
                        {selectedSubmission?.errorMessage && (
                            <Grid size={{xs: 12}}>
                                <Typography variant="caption" sx={{color: "error.main", display: "block"}}>Lỗi</Typography>
                                <Typography variant="body2" sx={{color: "error.main", fontFamily: "monospace", fontSize: "0.8rem"}}>
                                    {selectedSubmission.errorMessage}
                                </Typography>
                            </Grid>
                        )}
                    </Grid>
                    <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", mb: 0.5, display: "block"}}>
                        Mã nguồn câu truy vấn SQL:
                    </Typography>
                    <CodeViewerMockup
                        code={selectedSubmission?.sql || selectedSubmission?.code || "-- Không có nội dung mã nguồn."}
                        language="sql"
                        showDecorators={false}
                    />
                </DialogContent>
            </Dialog>
        </>
    );
};
