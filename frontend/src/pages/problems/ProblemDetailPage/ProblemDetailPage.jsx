import {Suspense, useState} from "react";
import {Box, Button, Grid, Typography} from "@mui/material";
import {ArrowBack} from "@mui/icons-material";
import {SqlCodeEditorCard} from "@ui/editor/code/SqlCodeEditorCard.jsx";
import {ProblemConsoleAccordion} from "./components/ProblemConsoleAccordion.jsx";
import {ProblemDetailHeader} from "./components/ProblemDetailHeader.jsx";
import {ProblemPracticeWorkspaceLeftPanel} from "./components/ProblemPracticeWorkspaceLeftPanel.jsx";
import {useProblemDetail} from "./useProblemDetail.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";

const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

export const ProblemDetailPage = ({showComments = false}) => {
    const [isConsoleExpanded, setIsConsoleExpanded] = useState(false);
    const [consoleTab, setConsoleTab] = useState(0);
    const {
        data,
        editor,
        execution,
        permissions,
        dialogs,
        actions,
        ai
    } = useProblemDetail();

    const {
        problem,
        sampleTestCases,
        submissions,
        isLoading,
        isSubmissionsLoading,
        isPublishing,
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
    const {handleBack, handleDelete, handlePublish} = actions;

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
                    onClick={handleBack}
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
            <ProblemDetailHeader
                problem={problem}
                badges={{statusProps, diffProps}}
                permissions={{canEdit, canDelete, canViewInternalDetails}}
                actions={{onBack: handleBack, onDelete: () => deleteDialog.openDialog(), onPublish: handlePublish, isPublishing, editUrl}}
            />

            <Grid container spacing={2.5} sx={{flex: 1, minHeight: 0, height: {xs: "auto", lg: "100%"}, alignItems: "stretch"}}>
                <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column", minHeight: 0, height: {xs: "auto", lg: "100%"}}}>
                    <ProblemPracticeWorkspaceLeftPanel
                        problem={problem}
                        showComments={showComments}
                        submissions={submissions}
                        isSubmissionsLoading={isSubmissionsLoading}
                        canViewInternalDetails={canViewInternalDetails}
                        previewFormData={previewFormData}
                        canViewTestCases={canViewTestCases}
                        canViewSchemaSql={canViewSchemaSql}
                        canViewSolutionSql={canViewSolutionSql}
                        aiContext={ai.problemSlug ? {problemSlug: ai.problemSlug, sql: userSql} : null}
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
                        markers={ai.diagnose.markers}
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
                        diagnose={ai.diagnose}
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
