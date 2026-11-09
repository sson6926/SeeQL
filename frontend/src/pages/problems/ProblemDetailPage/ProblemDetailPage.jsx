import {Suspense, useState} from "react";
import {Link} from "react-router-dom";
import {Box, Button, Grid, Typography} from "@mui/material";
import {ArrowBack, DeleteOutlined, EditOutlined} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {SqlCodeEditorCard} from "@ui/editor/code/SqlCodeEditorCard.jsx";
import {ProblemConsoleAccordion} from "./components/ProblemConsoleAccordion.jsx";
import {ProblemPracticeWorkspaceLeftPanel} from "./components/ProblemPracticeWorkspaceLeftPanel.jsx";
import {useProblemDetail} from "./useProblemDetail.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";

const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

export const ProblemDetailPage = () => {
    const [isConsoleExpanded, setIsConsoleExpanded] = useState(false);
    const [consoleTab, setConsoleTab] = useState(0);
    const {
        data,
        editor,
        execution,
        permissions,
        dialogs,
        actions
    } = useProblemDetail();

    const {
        problem,
        sampleTestCases,
        submissions,
        isLoading,
        isSubmissionsLoading,
        statusProps,
        diffProps,
        previewFormData,
        editUrl
    } = data;
    const {
        sql: userSql,
        setSql: setUserSql,
        dialect: selectedDialect,
        setDialect: setSelectedDialect,
        supportedDialects
    } = editor;
    const {
        result: executionResult,
        isRunning,
        isSubmitting,
        onRun: handleRunCode,
        onSubmit: handleSubmitCode,
        onReset: handleResetCode
    } = execution;
    const {
        canEdit,
        canDelete,
        canViewInternalDetails,
        canViewTestCases,
        canViewSchemaSql,
        canViewSolutionSql
    } = permissions;
    const {deleteDialog} = dialogs;
    const {handleBack, handleDelete} = actions;

    const handleRun = (code) => {
        setIsConsoleExpanded(true);
        setConsoleTab(1);
        handleRunCode(code);
    };

    const handleSubmit = (code) => {
        setIsConsoleExpanded(true);
        setConsoleTab(1);
        handleSubmitCode(code);
    };

    if (isLoading) {
        return null;
    }

    if (!problem) {
        return (
            <Box sx={{maxWidth: 1400, mx: "auto", pb: 6, textAlign: "center", py: 8}}>
                <Typography variant="h6" sx={{mb: 2}}>
                    Không tìm thấy bài tập yêu cầu!
                </Typography>
                <Button
                    variant="contained"
                    component={Link}
                    to={ADMIN_PATHS.PROBLEMS}
                    startIcon={<ArrowBack />}
                >
                    Về danh sách bài tập
                </Button>
            </Box>
        );
    }

    return (
        <Box
            sx={{
                height: {xs: "auto", lg: "calc(100vh - 112px)"},
                display: "flex",
                flexDirection: "column",
                overflow: {xs: "visible", lg: "hidden"},
                pb: {xs: 4, lg: 0}
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", lg: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "stretch", lg: "center"},
                    gap: 2,
                    mb: 2,
                    flexShrink: 0
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 2, minWidth: 0}}>
                    <TooltipButton
                        title="Quay lại danh sách bài tập"
                        variant="outlined"
                        size="small"
                        onClick={handleBack}
                        sx={{
                            minWidth: 40,
                            width: 40,
                            height: 40,
                            borderRadius: 1.5,
                            borderColor: "divider",
                            color: "text.primary",
                            flexShrink: 0
                        }}
                    >
                        <ArrowBack sx={{fontSize: 20}} />
                    </TooltipButton>

                    <Box sx={{minWidth: 0, flex: 1}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
                            <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}, wordBreak: "break-word"}}>
                                {problem.title}
                            </Typography>
                            {canViewInternalDetails && (
                                <TagBadge color={statusProps.color} size="small">
                                    {statusProps.label}
                                </TagBadge>
                            )}
                            <TagBadge color={diffProps.color} size="small">
                                {diffProps.label}
                            </TagBadge>
                            {canViewInternalDetails && problem.author?.name && (
                                <Typography variant="caption" sx={{color: "text.secondary", ml: 0.5}}>
                                    Tác giả: <Box component="span" sx={{color: "text.primary", fontWeight: 600}}>{problem.author.name}</Box>
                                </Typography>
                            )}
                        </Box>
                    </Box>
                </Box>

                <Box sx={{display: "flex", gap: 1.5, alignItems: "center", flexWrap: "wrap", width: {xs: "100%", md: "auto"}}}>
                    {canDelete && (
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteOutlined />}
                            onClick={() => deleteDialog.openDialog()}
                            sx={{
                                width: {xs: "100%", sm: "auto"},
                                borderRadius: 1.5,
                                fontWeight: 600,
                                textTransform: "none",
                                borderColor: "divider",
                                "&:hover": {
                                    borderColor: "error.main",
                                    backgroundColor: "action.hover"
                                }
                            }}
                        >
                            Xóa bài tập
                        </Button>
                    )}

                    {canEdit && (
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<EditOutlined />}
                            component={Link}
                            to={editUrl}
                            sx={{
                                width: {xs: "100%", sm: "auto"},
                                borderRadius: 1.5,
                                fontWeight: 600,
                                textTransform: "none",
                                boxShadow: "none",
                                px: 2.5
                            }}
                        >
                            Chỉnh sửa bài tập
                        </Button>
                    )}
                </Box>
            </Box>

            <Grid container spacing={2.5} sx={{flex: 1, minHeight: 0, height: {xs: "auto", lg: "100%"}, alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}}}>
                    <ProblemPracticeWorkspaceLeftPanel
                        problem={problem}
                        submissions={submissions}
                        isSubmissionsLoading={isSubmissionsLoading}
                        canViewInternalDetails={canViewInternalDetails}
                        previewFormData={previewFormData}
                        canViewTestCases={canViewTestCases}
                        canViewSchemaSql={canViewSchemaSql}
                        canViewSolutionSql={canViewSolutionSql}
                        sx={{flex: 1, minHeight: 0, height: "100%"}}
                    />
                </Grid>

                <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}, gap: 1.5}}>
                    <SqlCodeEditorCard
                        title="Trình viết mã"
                        value={userSql}
                        onChange={setUserSql}
                        dialect={selectedDialect}
                        onDialectChange={setSelectedDialect}
                        supportedDialects={supportedDialects}
                        onRun={handleRun}
                        onSubmit={handleSubmit}
                        onReset={handleResetCode}
                        height="100%"
                        sx={{flex: 1, minHeight: {xs: 360, lg: 180}}}
                    />

                    <ProblemConsoleAccordion
                        expanded={isConsoleExpanded}
                        onToggle={() => setIsConsoleExpanded((prev) => !prev)}
                        activeTab={consoleTab}
                        onTabChange={setConsoleTab}
                        testcases={sampleTestCases}
                        result={executionResult}
                        isLoading={isRunning || isSubmitting}
                    />
                </Grid>
            </Grid>

            <Suspense fallback={null}>
                {deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={deleteDialog.isOpen}
                        onClose={deleteDialog.closeDialog}
                        onConfirm={handleDelete}
                        entityLabel="bài tập"
                        itemName={problem.title}
                        description="Bài tập này cùng toàn bộ các bài nộp và dữ liệu kiểm thử liên quan sẽ bị xóa vĩnh viễn khỏi hệ thống và không thể hoàn tác."
                        confirmText="Xóa bài tập"
                        cancelText="Giữ lại"
                    />
                )}
            </Suspense>
        </Box>
    );
};
