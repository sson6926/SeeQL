import {Suspense} from "react";
import {Box, Button, CircularProgress, Stack, Typography} from "@mui/material";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {AI_MESSAGES} from "@constants/aiConstants.js";
import {useAiModelList} from "./useAiModelList.js";
import {AiModelCardItem} from "./components/AiModelCardItem.jsx";
import {AiModelFormDialog} from "./components/AiModelFormDialog.jsx";

const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

const renderList = ({models, isLoading, isError}, renderItem) => {
    if (isLoading) return <Box sx={{py: 6, display: "flex", justifyContent: "center"}}><CircularProgress size={28} /></Box>;
    if (isError) return <CardEmptyState message={AI_MESSAGES.MODEL_LOAD_ERROR} />;
    if (models.length === 0) return <CardEmptyState message="Chưa có mô hình nào. Hãy thêm một mô hình và đặt làm mặc định để học viên dùng được trợ lý AI." />;
    return <Stack spacing={1.5}>{models.map(renderItem)}</Stack>;
};

export const AiModelListPage = () => {
    useDocumentTitle("Mô hình LLM");

    const {data, dialogs, status, actions} = useAiModelList();
    const {formDialog, deleteDialog} = dialogs;

    return (
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", md: "center"},
                    gap: 2,
                    mb: 3
                }}
            >
                <Box sx={{minWidth: 0}}>
                    <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        Mô hình LLM
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Quản lý các mô hình ngôn ngữ mà trợ lý AI dùng để trò chuyện và giải thích lỗi SQL.
                    </Typography>
                </Box>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={() => formDialog.openDialog()}
                    sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 600, boxShadow: "none", px: 2, py: 0.75, whiteSpace: "nowrap"}}
                >
                    + Thêm mô hình
                </Button>
            </Box>

            {renderList(data, (model) => (
                <AiModelCardItem
                    key={model.id}
                    model={model}
                    isTesting={status.testingId === model.id}
                    isBusy={status.isSettingDefault}
                    actions={{
                        onTest: () => actions.onTest(model.id),
                        onSetDefault: () => actions.onSetDefault(model.id),
                        onEdit: () => formDialog.openDialog(model),
                        onDelete: () => deleteDialog.openDialog(model)
                    }}
                />
            ))}

            {formDialog.isOpen && (
                <AiModelFormDialog
                    open={formDialog.isOpen}
                    model={formDialog.data}
                    status={{isSaving: status.isSaving, isTesting: status.testingId === (formDialog.data?.id || "draft")}}
                    onClose={formDialog.closeDialog}
                    actions={{onSave: actions.onSave, onTestDraft: actions.onTestDraft}}
                />
            )}

            <Suspense fallback={null}>
                {deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={deleteDialog.isOpen}
                        onClose={deleteDialog.closeDialog}
                        onConfirm={() => actions.onDelete(deleteDialog.data.id)}
                        entityLabel="mô hình"
                        itemName={deleteDialog.data?.name}
                        description="Mô hình này sẽ bị xóa khỏi danh sách và trợ lý AI không thể dùng nó nữa."
                        confirmText="Xóa mô hình"
                    />
                )}
            </Suspense>
        </Box>
    );
};