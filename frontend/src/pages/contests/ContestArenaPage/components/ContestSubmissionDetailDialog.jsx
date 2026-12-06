import {
    Box,
    CircularProgress,
    Dialog,
    DialogContent,
    DialogTitle,
    Grid,
    IconButton,
    Typography
} from "@mui/material";
import {Close} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getDialectLabel} from "@constants/problemConstants.js";

export const ContestSubmissionDetailDialog = ({
    open,
    onClose,
    activeSub,
    isDetailLoading,
    displaySql
}) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2,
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
                Chi tiết bài nộp
                <IconButton size="small" onClick={onClose} aria-label="Đóng">
                    <Close fontSize="small" />
                </IconButton>
            </DialogTitle>
            <DialogContent sx={{p: 0}}>
                <Grid container spacing={1.5} sx={{mb: 2, p: 2, borderRadius: 1.5, backgroundColor: "action.hover", border: "1px solid", borderColor: "divider"}}>
                    <Grid size={{xs: 6}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Trạng thái</Typography>
                        {activeSub && (
                            <TagBadge color={getVerdictTagProps(activeSub.verdict || activeSub.status).color} size="small">
                                {getVerdictTagProps(activeSub.verdict || activeSub.status).label}
                            </TagBadge>
                        )}
                    </Grid>
                    <Grid size={{xs: 6}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian nộp</Typography>
                        <Typography variant="body2" sx={{fontWeight: 600}}>
                            {activeSub?.submittedAt ? formatDateTime(activeSub.submittedAt) : ""}
                        </Typography>
                    </Grid>
                    <Grid size={{xs: 6}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Phương ngữ</Typography>
                        <Typography variant="body2" sx={{fontWeight: 700}}>
                            {activeSub?.dialect ? getDialectLabel(activeSub.dialect) : "Chưa xác định"}
                        </Typography>
                    </Grid>
                    <Grid size={{xs: 6}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian thực thi</Typography>
                        <Typography variant="body2" sx={{fontWeight: 600}}>
                            {activeSub?.executionTimeMs != null ? `${activeSub.executionTimeMs} ms` : ""}
                        </Typography>
                    </Grid>
                    {activeSub?.errorMessage && (
                        <Grid size={{xs: 12}}>
                            <Typography variant="caption" sx={{color: "error.main", display: "block"}}>Lỗi</Typography>
                            <Typography variant="body2" sx={{color: "error.main", fontFamily: "monospace", fontSize: "0.8rem"}}>
                                {activeSub.errorMessage}
                            </Typography>
                        </Grid>
                    )}
                </Grid>
                <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", mb: 0.5, display: "block"}}>
                    Mã nguồn câu truy vấn SQL:
                </Typography>
                {isDetailLoading ? (
                    <Box sx={{py: 4, display: "flex", justifyContent: "center", alignItems: "center"}}>
                        <CircularProgress size={24} />
                    </Box>
                ) : (
                    <CodeViewerMockup
                        code={displaySql || "Không có nội dung mã nguồn."}
                        language="sql"
                        showDecorators={false}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
};
