import {Box, Button, Card, Chip, CircularProgress, Grid, Tab, Tabs, ToggleButton, ToggleButtonGroup, Tooltip, Typography} from "@mui/material";
import {ArrowBack, CodeOutlined, DescriptionOutlined, HistoryOutlined, SchoolOutlined, VerifiedOutlined, VisibilityOutlined} from "@mui/icons-material";
import {getDifficultyTagProps} from "@utils/problem/problemHelpers.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {SqlCodeEditorCard} from "@ui/editor/code/SqlCodeEditorCard.jsx";
import {ProblemPreviewStep} from "@pages/problems/ProblemEditorPage/components/ProblemPreviewStep.jsx";
import {ProblemSolutionTab} from "@pages/problems/ProblemDetailPage/components/ProblemSolutionTab.jsx";
import {ProblemConsoleAccordion} from "@pages/problems/ProblemDetailPage/components/ProblemConsoleAccordion.jsx";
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
        viewMode,
        setViewMode,
        activeTab,
        setActiveTab,
        editor,
        sampleTestCases,
        executionResult,
        isRunningPractice,
        isConsoleExpanded,
        setIsConsoleExpanded,
        consoleTab,
        setConsoleTab,
        handleRunPractice,
        submissionSearch,
        setSubmissionSearch,
        selectedSubmissionId,
        setSelectedSubmissionId,
        submissionDetail,
        isCodeLoading,
        canSeeOriginalTitle,
        canViewSourceCode,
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
        <Box
            sx={{
                height: {xs: "auto", lg: "calc(100vh - 110px)"},
                display: "flex",
                flexDirection: "column",
                overflow: {xs: "visible", lg: "hidden"},
                gap: 1.5,
                pb: {xs: 4, lg: 1}
            }}
        >
            <Box sx={{flexShrink: 0}}>
                <Button
                    variant="text"
                    color="inherit"
                    startIcon={<ArrowBack sx={{fontSize: 18}} />}
                    onClick={navigateBack}
                    sx={{
                        mb: 1,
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

                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: {xs: "flex-start", sm: "center"}, flexDirection: {xs: "column", sm: "row"}, gap: 1.5}}>
                    <Box>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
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

                    <ToggleButtonGroup
                        size="small"
                        exclusive
                        value={viewMode}
                        onChange={(_e, val) => val && setViewMode(val)}
                        sx={{flexShrink: 0}}
                    >
                        <ToggleButton value="monitor" sx={{textTransform: "none", fontWeight: 600, gap: 0.75, px: 1.5}}>
                            <VisibilityOutlined sx={{fontSize: 18}} />
                            Giám sát
                        </ToggleButton>
                        <Tooltip title="Chế độ làm thử: chạy thử SQL với testcase mẫu, không ghi nhận vào bảng xếp hạng." arrow>
                            <ToggleButton value="practice" sx={{textTransform: "none", fontWeight: 600, gap: 0.75, px: 1.5}}>
                                <CodeOutlined sx={{fontSize: 18}} />
                                Làm thử
                            </ToggleButton>
                        </Tooltip>
                    </ToggleButtonGroup>
                </Box>
            </Box>

            {viewMode === "practice" ? (
                <Grid container spacing={2.5} sx={{flex: 1, minHeight: 0, height: {xs: "auto", lg: "100%"}, alignItems: "stretch"}}>
                    <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}}}>
                        <Card
                            elevation={0}
                            sx={{
                                p: {xs: 2.5, md: 3},
                                width: "100%",
                                flex: 1,
                                minHeight: 0,
                                maxHeight: {xs: 500, lg: "none"},
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: "divider",
                                backgroundColor: "background.paper",
                                overflowY: "auto"
                            }}
                        >
                            <MarkdownPreview
                                content={problem?.content || problem?.description || "Chưa có mô tả đề bài."}
                                sx={{p: 0, minHeight: "auto", maxHeight: "none", overflowY: "visible", "& > *:first-of-type": {mt: 0}}}
                            />
                        </Card>
                    </Grid>

                    <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}, gap: 1.5}}>
                        <SqlCodeEditorCard
                            title="Trình soạn mã"
                            value={editor.sql}
                            onChange={editor.setSql}
                            dialect={editor.dialect}
                            onDialectChange={editor.setDialect}
                            supportedDialects={editor.supportedDialects}
                            onRun={handleRunPractice}
                            onReset={editor.resetSql}
                            height="100%"
                            sx={{flex: 1, minHeight: 180}}
                        />

                        <ProblemConsoleAccordion
                            expanded={isConsoleExpanded}
                            onToggle={() => setIsConsoleExpanded((prev) => !prev)}
                            activeTab={consoleTab}
                            onTabChange={setConsoleTab}
                            testcases={sampleTestCases}
                            result={executionResult}
                            isLoading={isRunningPractice}
                        />
                    </Grid>
                </Grid>
            ) : (
                <Grid container spacing={2.5} sx={{flex: 1, minHeight: 0, height: {xs: "auto", lg: "100%"}, alignItems: "stretch"}}>
                    <Grid size={{xs: 12, lg: 5}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}}}>
                        <Card
                            elevation={0}
                            sx={{
                                flex: 1,
                                minHeight: 0,
                                maxHeight: {xs: 520, lg: "none"},
                                display: "flex",
                                flexDirection: "column",
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: "divider",
                                backgroundColor: "background.paper",
                                overflow: "hidden"
                            }}
                        >
                            <Tabs
                                value={activeTab > 2 ? 0 : activeTab}
                                onChange={(_e, val) => setActiveTab(val)}
                                variant="scrollable"
                                scrollButtons="auto"
                                sx={{
                                    flexShrink: 0,
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    px: 2,
                                    "& .MuiTab-root": {textTransform: "none", fontWeight: 700, minHeight: 48, fontSize: "0.875rem"}
                                }}
                            >
                                <Tab icon={<DescriptionOutlined sx={{fontSize: 18}} />} iconPosition="start" label="Đề bài" />
                                <Tab icon={<SchoolOutlined sx={{fontSize: 18}} />} iconPosition="start" label="Cấu hình chi tiết" />
                                <Tab icon={<VerifiedOutlined sx={{fontSize: 18}} />} iconPosition="start" label="Lời giải chuẩn" />
                            </Tabs>

                            <Box sx={{flex: 1, minHeight: 0, overflowY: "auto"}}>
                                {(activeTab === 0 || activeTab > 2) && (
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
                            </Box>
                        </Card>
                    </Grid>

                    <Grid size={{xs: 12, lg: 7}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}}}>
                        <Card
                            elevation={0}
                            sx={{
                                flex: 1,
                                minHeight: 0,
                                maxHeight: {xs: 560, lg: "none"},
                                display: "flex",
                                flexDirection: "column",
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: "divider",
                                backgroundColor: "background.paper",
                                overflow: "hidden"
                            }}
                        >
                            <Box
                                sx={{
                                    px: 2.5,
                                    minHeight: 48,
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    flexShrink: 0
                                }}
                            >
                                <HistoryOutlined sx={{fontSize: 18, color: "primary.main"}} />
                                <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                                    Lượt nộp của thí sinh ({problemSubmissions.length})
                                </Typography>
                            </Box>

                            <Box sx={{flex: 1, minHeight: 0, overflowY: "auto"}}>
                                <ContestProblemAdminSubmissionsTab
                                    submissions={filteredSubmissions}
                                    searchTerm={submissionSearch}
                                    onSearchChange={setSubmissionSearch}
                                    onViewCode={(id) => setSelectedSubmissionId(id)}
                                    canViewSourceCode={canViewSourceCode}
                                />
                            </Box>
                        </Card>
                    </Grid>
                </Grid>
            )}

            <ContestSubmissionViewerDialog
                open={Boolean(selectedSubmissionId)}
                onClose={() => setSelectedSubmissionId(null)}
                submission={submissionDetail}
                isLoading={isCodeLoading}
            />
        </Box>
    );
};
