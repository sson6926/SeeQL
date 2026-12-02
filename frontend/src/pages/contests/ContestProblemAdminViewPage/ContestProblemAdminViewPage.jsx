import {Box, Button, Card, Chip, CircularProgress, Tab, Tabs, Typography} from "@mui/material";
import {ArrowBack, DescriptionOutlined, HistoryOutlined, SchoolOutlined, VerifiedOutlined, VisibilityOutlined} from "@mui/icons-material";
import {getDifficultyTagProps} from "@utils/problem/problemHelpers.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {ProblemPreviewStep} from "@pages/problems/ProblemEditorPage/components/ProblemPreviewStep.jsx";
import {ProblemSolutionTab} from "@pages/problems/ProblemDetailPage/components/ProblemSolutionTab.jsx";
import {useContestProblemAdminView} from "./useContestProblemAdminView.js";
import {ContestSubmissionViewerDialog} from "./components/ContestSubmissionViewerDialog.jsx";
import {ContestProblemAdminSubmissionsTab} from "./components/ContestProblemAdminSubmissionsTab.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

export const ContestProblemAdminViewPage = () => {
    const {
        contest,
        contestSlug,
        problemLabel,
        problem,
        previewFormData,
        pointValue,
        isLoading,
        problemSubmissions,
        filteredSubmissions,
        activeTab,
        setActiveTab,
        submissionSearch,
        setSubmissionSearch,
        selectedSubmissionId,
        setSelectedSubmissionId,
        submissionDetail,
        isCodeLoading,
        canSeeOriginalTitle,
        navigateBack
    } = useContestProblemAdminView();

    const displayedTitle = canSeeOriginalTitle && problem?.title
        ? problem.title
        : (problemLabel ? `Bài thi ${String(problemLabel).toUpperCase()}` : "Chi tiết bài thi");

    useDocumentTitle(displayedTitle);

    const diffProps = getDifficultyTagProps(problem?.difficulty || "MEDIUM");

    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh"}}>
                <CircularProgress color="primary" />
            </Box>
        );
    }
    
    return (
        <Box sx={{pb: 5}}>
            <Button
                variant="text"
                color="inherit"
                startIcon={<ArrowBack sx={{fontSize: 18}} />}
                onClick={navigateBack}
                sx={{
                    mb: 2,
                    px: 0.5,
                    py: 0.25,
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    color: "text.secondary",
                    "&:hover": {color: "text.primary", bgcolor: "transparent"}
                }}
            >
                Quay lại kỳ thi: {contest?.title || contestSlug}
            </Button>

            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: {xs: "flex-start", sm: "center"}, flexDirection: {xs: "column", sm: "row"}, gap: 1.5, mb: 2.5}}>
                <Box>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap", mb: 0.5}}>
                        <Chip label={`Bài ${String(problemLabel).toUpperCase()}`} color="primary" size="small" sx={{fontWeight: 800, fontSize: "0.8125rem", borderRadius: 1}} />
                        <Typography variant="h5" sx={{fontWeight: 800, lineHeight: 1.2}}>
                            {displayedTitle}
                        </Typography>
                        <TagBadge color={diffProps.color} size="small">{diffProps.label}</TagBadge>
                        <Chip label={`${pointValue} điểm`} size="small" variant="outlined" sx={{fontWeight: 700, borderRadius: 1, borderColor: "primary.main", color: "primary.main"}} />
                    </Box>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Thời gian chạy tối đa: {problem?.timeLimit || 1000} ms | Thể loại: {problem?.questionType || "QUERY"}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        py: 0.75,
                        px: 1.5,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "divider",
                        bgcolor: "action.hover",
                        color: "text.secondary",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        whiteSpace: "nowrap"
                    }}
                >
                    <VisibilityOutlined sx={{fontSize: 18}} />
                    <span>Chế độ giám sát bài thi</span>
                </Box>
            </Box>

            <Card elevation={0} sx={{borderRadius: 1.5, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper", overflow: "hidden"}}>
                <Tabs value={activeTab} onChange={(_e, val) => setActiveTab(val)} sx={{borderBottom: "1px solid", borderColor: "divider", px: 2, "& .MuiTab-root": {textTransform: "none", fontWeight: 700, minHeight: 48, fontSize: "0.875rem"}}}>
                    <Tab icon={<DescriptionOutlined sx={{fontSize: 18}} />} iconPosition="start" label="Đề bài" />
                    <Tab icon={<SchoolOutlined sx={{fontSize: 18}} />} iconPosition="start" label="Cấu hình chi tiết" />
                    <Tab icon={<VerifiedOutlined sx={{fontSize: 18}} />} iconPosition="start" label="Lời giải chuẩn" />
                    <Tab icon={<HistoryOutlined sx={{fontSize: 18}} />} iconPosition="start" label={`Lượt nộp của thí sinh (${problemSubmissions.length})`} />
                </Tabs>

                {activeTab === 0 && (
                    <Box sx={{p: {xs: 2.5, md: 3}}}>
                        <MarkdownPreview
                            content={problem?.content || problem?.description || "Chưa có mô tả đề bài."}
                            sx={{p: 0, minHeight: "auto", maxHeight: "none", overflowY: "visible", "& > *:first-of-type": {mt: 0}}}
                        />
                    </Box>
                )}

                {activeTab === 1 && (
                    <Box sx={{p: {xs: 2, md: 3}}}>
                        {previewFormData ? (
                            <ProblemPreviewStep
                                formData={previewFormData}
                                showHeader={false}
                                showDescription={false}
                                canViewTestCases={false}
                                canViewSolutionSql={false}
                            />
                        ) : (
                            <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic", py: 4, textAlign: "center"}}>
                                Chưa có dữ liệu cấu hình chi tiết cho bài thi này.
                            </Typography>
                        )}
                    </Box>
                )}

                {activeTab === 2 && (
                    <ProblemSolutionTab previewFormData={previewFormData} />
                )}

                {activeTab === 3 && (
                    <ContestProblemAdminSubmissionsTab
                        submissions={filteredSubmissions}
                        searchTerm={submissionSearch}
                        onSearchChange={setSubmissionSearch}
                        onViewCode={(id) => setSelectedSubmissionId(id)}
                    />
                )}
            </Card>

            <ContestSubmissionViewerDialog
                open={Boolean(selectedSubmissionId)}
                onClose={() => setSelectedSubmissionId(null)}
                submission={submissionDetail}
                isLoading={isCodeLoading}
            />
        </Box>
    );
};
