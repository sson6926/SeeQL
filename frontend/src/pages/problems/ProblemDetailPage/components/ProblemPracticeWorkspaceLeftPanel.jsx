import {useState} from "react";
import {Box, Button, Card, CircularProgress, Dialog, DialogContent, DialogTitle, IconButton, Tab, Tabs, Typography} from "@mui/material";
import {Close, Code, DescriptionOutlined, HistoryOutlined} from "@mui/icons-material";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {getDifficultyTagProps} from "@utils/problem/problemHelpers.js";

const getVerdictTagProps = (verdict, status) => {
    if (verdict === "ACCEPTED") return {color: "success", label: "ĐẠT (ACCEPTED)"};
    if (verdict === "WRONG_ANSWER") return {color: "error", label: "SAI KẾT QUẢ"};
    if (verdict === "RUNTIME_ERROR") return {color: "error", label: "LỖI RUNTIME"};
    if (status === "PENDING" || status === "RUNNING") return {color: "warning", label: "ĐANG CHẤM"};
    return {color: "error", label: verdict || status || "CHƯA ĐẠT"};
};

export const ProblemPracticeWorkspaceLeftPanel = ({
    problem,
    submissions = [],
    isSubmissionsLoading = false,
    canViewInternalDetails = false,
    sx = {}
}) => {
    const [tab, setTab] = useState(0);
    const [selectedSubmission, setSelectedSubmission] = useState(null);
    const diffProps = getDifficultyTagProps(problem?.difficulty);

    const historyTabLabel = canViewInternalDetails
        ? `Lịch sử làm bài (${submissions.length})`
        : `Lượt nộp của bạn (${submissions.length})`;

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                height: {xs: "auto", lg: "100%"},
                maxHeight: {xs: 500, lg: "none"},
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                minHeight: 0,
                ...sx
            }}
        >
            <Box
                sx={{
                    px: 1.5,
                    minHeight: 49,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1
                }}
            >
                <Tabs
                    value={tab}
                    onChange={(e, val) => setTab(val)}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{
                        minHeight: 48,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 700,
                            minHeight: 48,
                            fontSize: "0.8125rem",
                            px: 1.5
                        }
                    }}
                >
                    <Tab icon={<DescriptionOutlined sx={{fontSize: 16}} />} iconPosition="start" label="Đề bài & Yêu cầu" />
                    <Tab icon={<HistoryOutlined sx={{fontSize: 16}} />} iconPosition="start" label={historyTabLabel} />
                </Tabs>

                <Box sx={{pr: 1}}>
                    <TagBadge color={diffProps.color} size="small">
                        {diffProps.label}
                    </TagBadge>
                </Box>
            </Box>

            <Box sx={{flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column"}}>
                {tab === 0 ? (
                    <Box sx={{p: 2.5, flex: 1}}>
                        <MarkdownPreview
                            content={problem?.content || problem?.description || "Chưa có mô tả đề bài."}
                            sx={{
                                p: 0,
                                minHeight: "auto",
                                maxHeight: "none",
                                overflowY: "visible",
                                "& > *:first-child": {mt: 0}
                            }}
                        />
                    </Box>
                ) : (
                    <Box sx={{p: 2, flex: 1, display: "flex", flexDirection: "column", gap: 1.5}}>
                        {isSubmissionsLoading ? (
                            <Box sx={{py: 6, display: "flex", justifyContent: "center"}}>
                                <CircularProgress size={24} />
                            </Box>
                        ) : submissions.length === 0 ? (
                            <Box sx={{py: 6, textAlign: "center"}}>
                                <Typography variant="body2" sx={{color: "text.secondary"}}>
                                    {canViewInternalDetails ? "Chưa có học viên nào nộp bài." : "Bạn chưa có lượt nộp bài nào cho bài tập này."}
                                </Typography>
                            </Box>
                        ) : (
                            submissions.map((sub, idx) => {
                                const vProps = getVerdictTagProps(sub.verdict, sub.status);
                                const dateStr = sub.submittedAt
                                    ? new Date(sub.submittedAt).toLocaleTimeString("vi-VN", {hour: "2-digit", minute: "2-digit"}) + " - " + new Date(sub.submittedAt).toLocaleDateString("vi-VN")
                                    : "-";

                                return (
                                    <Box
                                        key={sub.id || idx}
                                        sx={{
                                            p: 1.5,
                                            borderRadius: 1,
                                            border: "1px solid",
                                            borderColor: "divider",
                                            backgroundColor: "action.hover",
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: 0.75
                                        }}
                                    >
                                        <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                                            <TagBadge color={vProps.color} size="small">
                                                {vProps.label}
                                            </TagBadge>
                                            <Typography variant="caption" sx={{fontWeight: 600, color: "text.secondary"}}>
                                                {sub.passedCount !== undefined && sub.totalCount !== undefined
                                                    ? `Vượt qua: ${sub.passedCount}/${sub.totalCount}`
                                                    : ""
                                                }
                                                {sub.executionTimeMs !== undefined ? ` • ${sub.executionTimeMs}ms` : ""}
                                            </Typography>
                                        </Box>

                                        <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                                            <Typography variant="caption" sx={{color: "text.primary", fontWeight: 600}}>
                                                {canViewInternalDetails ? (sub.userName || "Học viên") : "Bài nộp của bạn"}
                                            </Typography>
                                            <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                    {dateStr}
                                                </Typography>
                                                <Button
                                                    size="small"
                                                    variant="text"
                                                    startIcon={<Code sx={{fontSize: 14}} />}
                                                    onClick={() => setSelectedSubmission(sub)}
                                                    sx={{
                                                        textTransform: "none",
                                                        fontSize: "0.75rem",
                                                        fontWeight: 600,
                                                        py: 0,
                                                        px: 0.75,
                                                        minWidth: "auto",
                                                        lineHeight: 1.5
                                                    }}
                                                >
                                                    Xem code
                                                </Button>
                                            </Box>
                                        </Box>
                                    </Box>
                                );
                            })
                        )}
                    </Box>
                )}
            </Box>

            <Dialog
                open={Boolean(selectedSubmission)}
                onClose={() => setSelectedSubmission(null)}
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
                            Mã nguồn SQL lúc nộp bài
                        </Typography>
                        {selectedSubmission && (
                            <TagBadge color={getVerdictTagProps(selectedSubmission.verdict, selectedSubmission.status).color} size="small">
                                {getVerdictTagProps(selectedSubmission.verdict, selectedSubmission.status).label}
                            </TagBadge>
                        )}
                    </Box>
                    <IconButton size="small" onClick={() => setSelectedSubmission(null)}>
                        <Close fontSize="small" />
                    </IconButton>
                </DialogTitle>
                <DialogContent dividers sx={{p: 2.5}}>
                    <Box sx={{mb: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Người nộp: <b>{canViewInternalDetails ? (selectedSubmission?.userName || "Học viên") : "Bạn"}</b>
                            {selectedSubmission?.executionTimeMs !== undefined && ` • Thời gian chạy: ${selectedSubmission.executionTimeMs}ms`}
                        </Typography>
                    </Box>
                    <CodeViewerMockup
                        code={selectedSubmission?.sql || "-- Không tìm thấy mã nguồn của bài nộp này."}
                        language="sql"
                        showDecorators={false}
                    />
                </DialogContent>
            </Dialog>
        </Card>
    );
};
