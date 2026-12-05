import {Box, Dialog, DialogContent, DialogTitle, Grid, IconButton, Typography} from "@mui/material";
import {Close, Code} from "@mui/icons-material";
import {useQuery} from "@tanstack/react-query";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {getProblemById} from "@services/problemService.js";
import {getSubmissionById, getSubmissionRunById} from "@services/submissionService.js";
import {getDialectLabel} from "@constants/problemConstants.js";

export const SubmissionDetailModal = ({
    open,
    submission,
    problemTitle,
    showProblemTitle = true,
    isStudent = false,
    canViewInternalDetails = true,
    onClose
}) => {
    const problemId = submission?.problemId;
    const submissionId = submission?.id;
    const hasInlineSql = Boolean(submission?.sql || submission?.code);

    const {data: problemData} = useQuery({
        queryKey: ["problem-detail", problemId],
        queryFn: () => getProblemById(problemId),
        enabled: Boolean(open && problemId && !problemTitle && showProblemTitle)
    });

    const {data: detailData, isLoading: isDetailLoading} = useQuery({
        queryKey: ["submission-detail", submission?.kind || "SUBMIT", submissionId],
        queryFn: () => (submission?.kind === "RUN" ? getSubmissionRunById(submissionId) : getSubmissionById(submissionId)),
        enabled: Boolean(open && submissionId && !hasInlineSql)
    });

    if (!submission) return null;

    const fetchedDetail = detailData?.data || detailData;
    const activeSubmission = fetchedDetail?.id === submission.id
        ? {...submission, ...fetchedDetail}
        : submission;

    const resolvedProblemTitle = problemTitle
        || problemData?.data?.title
        || problemData?.title
        || "";

    const verdictProps = getVerdictTagProps(submission.verdict, submission.status);

    const submittedDateStr = submission.submittedAt
        ? `${new Date(submission.submittedAt).toLocaleTimeString("vi-VN", {hour: "2-digit", minute: "2-digit"})} ${new Date(submission.submittedAt).toLocaleDateString("vi-VN")}`
        : "Chưa ghi nhận";

    const submitterDisplayName = isStudent || !canViewInternalDetails
        ? "Bạn"
        : (submission.userName || submission.userEmail || "Học viên");

    const executionTimeStr = submission.executionTimeMs != null
        ? `${submission.executionTimeMs} ms`
        : "Chưa ghi nhận";

    const passedCountStr = submission.totalCount != null
        ? `${submission.passedCount ?? 0}/${submission.totalCount} bộ kiểm thử`
        : "Chưa có dữ liệu";

    const resolvedSql = activeSubmission.sql || activeSubmission.code;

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
                        border: "1px solid",
                        borderColor: "divider",
                        backgroundColor: "background.paper",
                        backgroundImage: "none"
                    }
                }
            }}
        >
            <DialogTitle sx={{display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
                    <Code sx={{fontSize: 20, color: "primary.main"}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Bài nộp
                    </Typography>
                    <TagBadge color={verdictProps.color} size="small">
                        {verdictProps.label}
                    </TagBadge>
                </Box>
                <IconButton size="small" onClick={onClose} aria-label="Đóng">
                    <Close fontSize="small" />
                </IconButton>
            </DialogTitle>

            <DialogContent sx={{p: 2.5}}>
                <Grid
                    container
                    spacing={2}
                    sx={{
                        mb: 2,
                        p: 2,
                        borderRadius: 1.5,
                        backgroundColor: "action.hover",
                        border: "1px solid",
                        borderColor: "divider"
                    }}
                >
                    {showProblemTitle && resolvedProblemTitle ? (
                        <Grid size={{xs: 12, sm: 4}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                Bài tập
                            </Typography>
                            <Typography variant="body2" sx={{fontWeight: 700, wordBreak: "break-word"}}>
                                {resolvedProblemTitle}
                            </Typography>
                        </Grid>
                    ) : null}

                    <Grid size={{xs: 12, sm: 4}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            Người nộp
                        </Typography>
                        <Typography variant="body2" sx={{fontWeight: 700}}>
                            {submitterDisplayName}
                        </Typography>
                    </Grid>

                    <Grid size={{xs: 12, sm: 4}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            Thời gian nộp
                        </Typography>
                        <Typography variant="body2" sx={{fontWeight: 600}}>
                            {submittedDateStr}
                        </Typography>
                    </Grid>

                    <Grid size={{xs: 6, sm: 4}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            Ngôn ngữ
                        </Typography>
                        <Typography variant="body2" sx={{fontWeight: 600}}>
                            {getDialectLabel(submission.dialect)}
                        </Typography>
                    </Grid>

                    <Grid size={{xs: 6, sm: 4}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            Thời gian chạy
                        </Typography>
                        <Typography variant="body2" sx={{fontWeight: 600}}>
                            {executionTimeStr}
                        </Typography>
                    </Grid>

                    <Grid size={{xs: 12, sm: 4}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            Bộ kiểm thử vượt qua
                        </Typography>
                        <Typography variant="body2" sx={{fontWeight: 600}}>
                            {passedCountStr}
                        </Typography>
                    </Grid>

                    {submission.errorMessage && (
                        <Grid size={{xs: 12}}>
                            <Typography variant="caption" sx={{color: "error.main", display: "block"}}>
                                Thông báo lỗi
                            </Typography>
                            <Typography variant="body2" sx={{color: "error.main", fontFamily: "monospace", mt: 0.25}}>
                                {submission.errorMessage}
                            </Typography>
                        </Grid>
                    )}
                </Grid>

                <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", mb: 0.5, display: "block"}}>
                    Mã nguồn câu truy vấn:
                </Typography>
                <CodeViewerMockup
                    code={resolvedSql || (isDetailLoading ? "-- Đang tải mã nguồn..." : "-- Không tìm thấy mã nguồn của bài nộp này.")}
                    language="sql"
                    showDecorators={false}
                    sx={{maxHeight: 460, overflowY: "auto"}}
                />
            </DialogContent>
        </Dialog>
    );
};
