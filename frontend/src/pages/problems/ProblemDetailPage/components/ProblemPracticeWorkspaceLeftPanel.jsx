import {useState} from "react";
import {Box, Button, Card, CircularProgress, Dialog, DialogContent, DialogTitle, Grid, IconButton, Tab, Tabs, Typography} from "@mui/material";
import {Close, Code, DescriptionOutlined, HistoryOutlined, SchoolOutlined} from "@mui/icons-material";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {ProblemPreviewStep} from "@pages/problems/ProblemEditorPage/components/ProblemPreviewStep.jsx";
import {getVerdictTagProps} from "@utils/submission/submissionHelpers.js";

export const ProblemPracticeWorkspaceLeftPanel = ({
    problem,
    submissions = [],
    isSubmissionsLoading = false,
    canViewInternalDetails = false,
    previewFormData = null,
    canViewTestCases = true,
    canViewSchemaSql = true,
    canViewSolutionSql = true,
    sx = {}
}) => {
    const [tab, setTab] = useState(0);
    const [selectedSubmission, setSelectedSubmission] = useState(null);

    const historyTabLabel = submissions.length > 0
        ? `Lịch sử nộp (${submissions.length})`
        : "Lịch sử nộp";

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
                    <Tab icon={<DescriptionOutlined sx={{fontSize: 16}} />} iconPosition="start" label="Đề bài" />
                    {canViewInternalDetails && (
                        <Tab icon={<SchoolOutlined sx={{fontSize: 16}} />} iconPosition="start" label="Cấu hình chi tiết" />
                    )}
                    <Tab icon={<HistoryOutlined sx={{fontSize: 16}} />} iconPosition="start" label={historyTabLabel} />
                </Tabs>
            </Box>

            <Box sx={{flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column"}}>
                {tab === 0 && (
                    <Box sx={{p: 2.5, flex: 1}}>
                        <MarkdownPreview
                            content={problem?.description || problem?.content || "Chưa có mô tả đề bài."}
                            sx={{
                                p: 0,
                                minHeight: "auto",
                                maxHeight: "none",
                                overflowY: "visible",
                                "& > *:first-child": {mt: 0}
                            }}
                        />
                    </Box>
                )}

                {canViewInternalDetails && tab === 1 && (
                    <Box sx={{p: 2.5, flex: 1, display: "flex", flexDirection: "column", gap: 2}}>
                        {previewFormData ? (
                            <ProblemPreviewStep
                                formData={previewFormData}
                                showHeader={false}
                                showDescription={false}
                                canViewTestCases={canViewTestCases}
                                canViewSchemaSql={canViewSchemaSql}
                                canViewSolutionSql={canViewSolutionSql}
                            />
                        ) : (
                            <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                                Chưa có dữ liệu cấu hình chi tiết.
                            </Typography>
                        )}
                    </Box>
                )}

                {(canViewInternalDetails ? tab === 2 : tab === 1) && (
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
                                    ? `${new Date(sub.submittedAt).toLocaleTimeString("vi-VN", {hour: "2-digit", minute: "2-digit"})} - ${new Date(sub.submittedAt).toLocaleDateString("vi-VN")}`
                                    : "Chưa ghi nhận thời gian";

                                const passedText = sub.totalCount != null
                                    ? `Vượt qua: ${sub.passedCount ?? 0}/${sub.totalCount}`
                                    : (sub.passedCount != null ? `Vượt qua: ${sub.passedCount}` : "");

                                const timeText = sub.executionTimeMs != null
                                    ? `${sub.executionTimeMs}ms`
                                    : "";

                                const summaryInfo = [passedText, timeText].filter(Boolean).join(" • ");
                                const displayName = canViewInternalDetails
                                    ? (sub.userName || sub.userEmail || "Học viên")
                                    : "Bài nộp của bạn";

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
                                            {summaryInfo ? (
                                                <Typography variant="caption" sx={{fontWeight: 600, color: "text.secondary"}}>
                                                    {summaryInfo}
                                                </Typography>
                                            ) : null}
                                        </Box>

                                        <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                                            <Box sx={{display: "flex", alignItems: "center", gap: 1.25, minWidth: 0, overflow: "hidden"}}>
                                                <Typography variant="caption" sx={{color: "text.primary", fontWeight: 600, whiteSpace: "nowrap"}}>
                                                    {displayName}
                                                </Typography>
                                                <Typography variant="caption" sx={{color: "text.secondary", whiteSpace: "nowrap"}}>
                                                    {dateStr}
                                                </Typography>
                                            </Box>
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
                                                    lineHeight: 1.5,
                                                    whiteSpace: "nowrap",
                                                    flexShrink: 0
                                                }}
                                            >
                                                Xem code
                                            </Button>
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
                    <Grid container spacing={2} sx={{mb: 2, p: 2, borderRadius: 1.5, backgroundColor: "action.hover", border: "1px solid", borderColor: "divider"}}>
                        <Grid size={{xs: 12, sm: 6}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Người nộp</Typography>
                            <Typography variant="body2" sx={{fontWeight: 700}}>
                                {canViewInternalDetails ? (selectedSubmission?.userName || selectedSubmission?.userEmail || "Học viên") : "Bạn"}
                            </Typography>
                        </Grid>

                        <Grid size={{xs: 12, sm: 6}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian nộp</Typography>
                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                {selectedSubmission?.submittedAt
                                    ? `${new Date(selectedSubmission.submittedAt).toLocaleTimeString("vi-VN", {hour: "2-digit", minute: "2-digit"})} - ${new Date(selectedSubmission.submittedAt).toLocaleDateString("vi-VN")}`
                                    : "Chưa ghi nhận"}
                            </Typography>
                        </Grid>

                        <Grid size={{xs: 6, sm: 6}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian chạy</Typography>
                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                {selectedSubmission?.executionTimeMs != null ? `${selectedSubmission.executionTimeMs} ms` : "Chưa ghi nhận"}
                            </Typography>
                        </Grid>

                        <Grid size={{xs: 6, sm: 6}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Bộ kiểm thử vượt qua</Typography>
                            <Typography variant="body2" sx={{fontWeight: 600}}>
                                {selectedSubmission?.totalCount != null
                                    ? `${selectedSubmission.passedCount ?? 0}/${selectedSubmission.totalCount} testcase`
                                    : "Chưa có dữ liệu"}
                            </Typography>
                        </Grid>

                        {selectedSubmission?.errorMessage && (
                            <Grid size={{xs: 12}}>
                                <Typography variant="caption" sx={{color: "error.main", display: "block"}}>Thông báo lỗi</Typography>
                                <Typography variant="body2" sx={{color: "error.main", fontFamily: "monospace", mt: 0.25}}>
                                    {selectedSubmission.errorMessage}
                                </Typography>
                            </Grid>
                        )}
                    </Grid>

                    <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", mb: 0.5, display: "block"}}>
                        Mã nguồn câu truy vấn:
                    </Typography>
                    <CodeViewerMockup
                        code={selectedSubmission?.sql || selectedSubmission?.code || "-- Không tìm thấy mã nguồn của bài nộp này."}
                        language="sql"
                        showDecorators={false}
                    />
                </DialogContent>
            </Dialog>
        </Card>
    );
};
