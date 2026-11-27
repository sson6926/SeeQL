import {Box, Button, Card, Typography} from "@mui/material";
import {Code} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";
import {getDialectLabel} from "@constants/problemConstants.js";

export const SubmissionCardItem = ({
    submission,
    onViewCode,
    problemTitle = "",
    canViewInternalDetails = true,
    isStudent = false,
    currentUser = null,
    sx = {}
}) => {
    if (!submission) return null;

    const vProps = getVerdictTagProps(submission.verdict, submission.status);

    const displayProblemTitle = problemTitle || submission?.problemTitle || "";

    const dateStr = submission.submittedAt
        ? `${new Date(submission.submittedAt).toLocaleTimeString("vi-VN", {hour: "2-digit", minute: "2-digit"})} ${new Date(submission.submittedAt).toLocaleDateString("vi-VN")}`
        : "Chưa ghi nhận";

    const passedText = submission.totalCount != null
        ? `Vượt qua: ${submission.passedCount ?? 0}/${submission.totalCount}`
        : (submission.passedCount != null ? `Vượt qua: ${submission.passedCount}` : "");

    const timeText = submission.executionTimeMs != null && submission.executionTimeMs > 0
        ? `${submission.executionTimeMs} ms`
        : (submission.executionTimeMs === 0 ? "0ms" : "Chưa có");

    const isMe = Boolean(
        isStudent ||
        (currentUser?.id && submission.userId && String(currentUser.id) === String(submission.userId)) ||
        (currentUser?.name && submission.userName && currentUser.name.trim() === submission.userName.trim()) ||
        (currentUser?.email && submission.userEmail && currentUser.email.trim() === submission.userEmail.trim())
    );

    const displayName = canViewInternalDetails && !isStudent
        ? (submission.userName || submission.userEmail || (isMe ? "Bạn" : "Học viên"))
        : (isMe ? "Bạn" : "Bài nộp của bạn");

    return (
        <Card
            elevation={0}
            sx={{
                p: 1.5,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                display: "flex",
                flexDirection: "column",
                gap: 1,
                ...sx
            }}
        >
            {/* Dòng 1: Trạng thái, phương ngữ và nút Xem code */}
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1, minWidth: 0}}>
                    <TagBadge color={vProps.color} size="small">
                        {vProps.label}
                    </TagBadge>
                    {submission.dialect && (
                        <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", fontSize: "0.75rem"}}>
                            {getDialectLabel(submission.dialect)}
                        </Typography>
                    )}
                </Box>
                <Button
                    size="small"
                    variant="text"
                    startIcon={<Code sx={{fontSize: 14}} />}
                    onClick={() => onViewCode?.(submission)}
                    sx={{
                        textTransform: "none",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        py: 0,
                        px: 0.75,
                        minWidth: "auto",
                        lineHeight: 1.5,
                        whiteSpace: "nowrap"
                    }}
                >
                    Xem code
                </Button>
            </Box>

            {/* Dòng riêng cho tên đề bài */}
            {displayProblemTitle ? (
                <Typography
                    variant="body2"
                    sx={{
                        fontWeight: 700,
                        color: "text.primary",
                        wordBreak: "break-word"
                    }}
                >
                    {displayProblemTitle}
                </Typography>
            ) : null}

            {/* Dòng 2: Người nộp và số testcase vượt qua */}
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Người nộp:
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.primary", fontWeight: 700}}>
                        {displayName}
                        {isMe && submission.userName && !isStudent && (
                            <Typography component="span" variant="caption" sx={{color: "primary.main", fontWeight: 700, ml: 0.5}}>
                                (Bạn)
                            </Typography>
                        )}
                    </Typography>
                </Box>
                {passedText ? (
                    <Typography variant="caption" sx={{fontWeight: 600, color: "text.secondary"}}>
                        {passedText}
                    </Typography>
                ) : null}
            </Box>

            {/* Dòng 3: Thời gian nộp và thời gian chạy đặt riêng */}
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1, pt: 0.75, borderTop: "1px dashed", borderColor: "divider"}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Thời gian nộp:
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.primary", fontWeight: 600}}>
                        {dateStr}
                    </Typography>
                </Box>
                <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Thời gian chạy:
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.primary", fontWeight: 600}}>
                        {timeText}
                    </Typography>
                </Box>
            </Box>
        </Card>
    );
};
