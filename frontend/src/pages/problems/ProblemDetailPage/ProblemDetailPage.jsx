import {lazy, Suspense, useState} from "react";
import {Link} from "react-router-dom";
import {Box, Button, Card, Grid, Tab, Tabs, Typography} from "@mui/material";
import {ArrowBack, Code, DeleteOutlined, EditOutlined, School} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {SqlCodeEditorCard} from "@ui/editor/code/SqlCodeEditorCard.jsx";
import {ProblemPreviewStep} from "../ProblemEditorPage/components/ProblemPreviewStep.jsx";
import {PracticeOutputPanel} from "./components/PracticeOutputPanel.jsx";
import {ProblemPracticeWorkspaceLeftPanel} from "./components/ProblemPracticeWorkspaceLeftPanel.jsx";
import {useProblemDetail} from "./useProblemDetail.js";

const DeleteConfirmDialog = lazy(() => import("@ui/modal/DeleteConfirmDialog.jsx"));

export const ProblemDetailPage = () => {
    const [viewModeTab, setViewModeTab] = useState(0);
    const {
        problem,
        isLoading,
        statusProps,
        diffProps,
        editUrl,
        previewFormData,
        deleteDialog,
        userSql,
        setUserSql,
        executionResult,
        isRunning,
        isSubmitting,
        submissions,
        isSubmissionsLoading,
        handleRunCode,
        handleSubmitCode,
        handleResetCode,
        canEdit,
        canDelete,
        canViewInternalDetails,
        canViewTestCases,
        canViewSchemaSql,
        canViewSolutionSql,
        handleBack,
        handleDelete
    } = useProblemDetail();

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
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "stretch", md: "center"},
                    gap: 2,
                    mb: 3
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
                            {canViewInternalDetails ? (
                                <TagBadge color={statusProps.color} size="small">
                                    {statusProps.label}
                                </TagBadge>
                            ) : (
                                <TagBadge color={diffProps.color} size="small">
                                    {diffProps.label}
                                </TagBadge>
                            )}
                        </Box>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5, wordBreak: "break-all"}}>
                            Đường dẫn: <code>{problem.slug}</code>{canViewInternalDetails && <> • Độ khó: <b>{diffProps.label}</b></>}
                        </Typography>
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

            {canViewInternalDetails && (
                <Card
                    elevation={0}
                    sx={{
                        mb: 3,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "divider",
                        backgroundColor: "background.paper"
                    }}
                >
                    <Tabs
                        value={viewModeTab}
                        onChange={(e, val) => setViewModeTab(val)}
                        variant="scrollable"
                        allowScrollButtonsMobile
                        sx={{
                            borderBottom: "1px solid",
                            borderColor: "divider",
                            px: 2,
                            "& .MuiTab-root": {
                                textTransform: "none",
                                fontWeight: 700,
                                minHeight: 48,
                                fontSize: "0.875rem"
                            }
                        }}
                    >
                        <Tab icon={<Code sx={{fontSize: 18}} />} iconPosition="start" label="Không gian làm bài" />
                        <Tab icon={<School sx={{fontSize: 18}} />} iconPosition="start" label="Cấu hình & Đáp án chi tiết" />
                    </Tabs>
                </Card>
            )}

            {viewModeTab === 0 ? (
                <Grid container spacing={3} sx={{alignItems: "stretch"}}>
                    <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column", minHeight: 0}}>
                        <ProblemPracticeWorkspaceLeftPanel
                            problem={problem}
                            submissions={submissions}
                            isSubmissionsLoading={isSubmissionsLoading}
                            canViewInternalDetails={canViewInternalDetails}
                            sx={{flex: 1, minHeight: 0}}
                        />
                    </Grid>

                    <Grid size={{xs: 12, lg: 6}} sx={{display: "flex", flexDirection: "column"}}>
                        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5, flex: 1}}>
                            <SqlCodeEditorCard
                                title="Trình viết truy vấn SQL"
                                value={userSql}
                                onChange={setUserSql}
                                onRun={handleRunCode}
                                onSubmit={handleSubmitCode}
                                onReset={handleResetCode}
                                height={380}
                            />

                            <PracticeOutputPanel
                                result={executionResult}
                                isLoading={isRunning || isSubmitting}
                            />
                        </Box>
                    </Grid>
                </Grid>
            ) : (
                <ProblemPreviewStep
                    formData={previewFormData}
                    showHeader={false}
                    canViewTestCases={canViewTestCases}
                    canViewSchemaSql={canViewSchemaSql}
                    canViewSolutionSql={canViewSolutionSql}
                />
            )}

            <Suspense fallback={null}>
                {deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={deleteDialog.isOpen}
                        onClose={deleteDialog.closeDialog}
                        onConfirm={handleDelete}
                        entityLabel="bài tập"
                        itemName={problem.title}
                        description="Bài tập này cùng toàn bộ các bài nộp và dữ liệu kiểm thử liên quan sẽ bị xóa vĩnh viễn khỏi hệ thống."
                        warningNote="Hành động này không thể hoàn tác. Bạn có chắc chắn muốn xóa bài tập này không?"
                        confirmText="Xóa bài tập"
                        cancelText="Giữ lại"
                    />
                )}
            </Suspense>
        </Box>
    );
};

export default ProblemDetailPage;
