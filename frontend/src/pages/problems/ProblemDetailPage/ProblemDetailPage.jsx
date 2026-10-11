import {lazy, Suspense} from "react";
import {Link} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {ArrowBack, DeleteOutlined, EditOutlined} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {ProblemPreviewStep} from "../ProblemEditorPage/components/ProblemPreviewStep.jsx";
import {useProblemDetail} from "./useProblemDetail.js";

const DeleteConfirmDialog = lazy(() => import("@ui/modal/DeleteConfirmDialog.jsx"));

export const ProblemDetailPage = () => {
    const {
        problem,
        isLoading,
        statusProps,
        editUrl,
        previewFormData,
        deleteDialog,
        canEdit,
        canDelete,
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

                    <Box sx={{minWidth: 0}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
                            <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                                {problem.title}
                            </Typography>
                            <TagBadge color={statusProps.color} size="small">
                                {statusProps.label}
                            </TagBadge>
                        </Box>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                            Mã bài tập: #{problem.id} • Cập nhật lần cuối: {problem.updatedAt || "Vừa xong"}
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{display: "flex", gap: 1.5, alignItems: "center", flexWrap: "wrap"}}>
                    {canDelete && (
                        <Button
                            variant="outlined"
                            color="error"
                            startIcon={<DeleteOutlined />}
                            onClick={() => deleteDialog.openDialog()}
                            sx={{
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
                            sx={{borderRadius: 1.5, textTransform: "none", boxShadow: "none", px: 2.5}}
                        >
                            Chỉnh sửa bài tập
                        </Button>
                    )}
                </Box>
            </Box>

            <ProblemPreviewStep
                formData={previewFormData}
                showHeader={false}
                canViewTestCases={canViewTestCases}
                canViewSchemaSql={canViewSchemaSql}
                canViewSolutionSql={canViewSolutionSql}
            />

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
