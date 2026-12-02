import {Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography} from "@mui/material";
import {CodeOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {MonacoCodeEditor} from "@ui/editor/code/MonacoCodeEditor.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";

export const ContestSubmissionViewerDialog = ({open, onClose, submission, isLoading}) => {
    const vProps = getVerdictTagProps(submission?.verdict, submission?.status);

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 680,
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
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 2,
                    color: "text.primary"
                }}
            >
                <CodeOutlined sx={{color: "primary.main", fontSize: 24}} />
                Chi tiết bài nộp thí sinh
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3}}>
                {isLoading ? (
                    <Box sx={{display: "flex", justifyContent: "center", py: 6}}>
                        <CircularProgress size={28} />
                    </Box>
                ) : submission ? (
                    <Stack spacing={2}>
                        <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                            <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                                    {submission.name || submission.username || "Thí sinh"}
                                </Typography>
                                <TagBadge color={vProps.color} size="small">
                                    {vProps.label}
                                </TagBadge>
                            </Box>
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Nộp lúc: {formatDateTime(submission.submittedAt)}
                            </Typography>
                        </Box>

                        <Box sx={{display: "flex", gap: 2, flexWrap: "wrap"}}>
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                Điểm: <strong style={{color: "inherit"}}>{submission.score ?? "-"}</strong>
                            </Typography>
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                Vượt qua: <strong style={{color: "inherit"}}>{submission.passedCount ?? 0}/{submission.totalCount ?? 0} testcase</strong>
                            </Typography>
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                Thời gian chạy: <strong style={{color: "inherit"}}>{submission.executionTimeMs != null ? `${submission.executionTimeMs} ms` : "-"}</strong>
                            </Typography>
                        </Box>

                        <Box sx={{borderRadius: 1.5, overflow: "hidden", border: "1px solid", borderColor: "divider"}}>
                            <MonacoCodeEditor
                                value={submission.sql || submission.sourceCode || "-- Không tìm thấy mã nguồn nộp"}
                                language="sql"
                                readOnly
                                height={280}
                            />
                        </Box>
                    </Stack>
                ) : (
                    <Typography variant="body2" sx={{color: "text.secondary", py: 4, textAlign: "center"}}>
                        Không tìm thấy dữ liệu bài nộp này.
                    </Typography>
                )}
            </DialogContent>

            <DialogActions sx={{p: 0, gap: 1, justifyContent: "flex-end"}}>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={onClose}
                    sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5, boxShadow: "none"}}
                >
                    Đóng
                </Button>
            </DialogActions>
        </Dialog>
    );
};
