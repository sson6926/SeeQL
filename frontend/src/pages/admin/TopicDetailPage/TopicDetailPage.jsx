import {lazy, Suspense, useMemo} from "react";
import {Link} from "react-router-dom";
import {Box, Button, Chip, Typography} from "@mui/material";
import {ArrowBack, AssignmentOutlined, LinkOffOutlined, Search} from "@mui/icons-material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getProblemDetailUrl} from "@utils/problem/problemHelpers.js";
import {useTopicDetail} from "./useTopicDetail.js";

const DeleteConfirmDialog = lazy(() => import("@ui/modal/DeleteConfirmDialog.jsx"));

export const TopicDetailPage = () => {
    const {
        topic,
        problems,
        totalCount,
        isLoading,
        isRemoving,
        searchTerm,
        onSearchChange,
        pagination,
        sorting,
        deleteDialog,
        handleBack,
        handleConfirmRemove,
        handleExecuteRemove
    } = useTopicDetail();

    const columns = useMemo(() => [
        {
            id: "title",
            label: "Tên bài tập",
            minWidth: 260,
            render: (prob) => (
                <Box sx={{minWidth: 0}}>
                    <Typography
                        component={Link}
                        to={getProblemDetailUrl(prob.slug || prob.id, "/admin")}
                        variant="body2"
                        sx={{
                            fontWeight: 600,
                            color: "text.primary",
                            textDecoration: "none",
                            "&:hover": {color: "primary.main", textDecoration: "underline"}
                        }}
                    >
                        {prob.title || "Chưa đặt tiêu đề"}
                    </Typography>
                    {prob.slug && (
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            {prob.slug}
                        </Typography>
                    )}
                </Box>
            )
        },
        {
            id: "difficulty",
            label: "Độ khó",
            minWidth: 140,
            render: (prob) => {
                const diff = getDifficultyTagProps(prob.difficulty);
                return (
                    <TagBadge color={diff.color} size="small">
                        {diff.label}
                    </TagBadge>
                );
            }
        },
        {
            id: "actions",
            label: "Thao tác",
            minWidth: 120,
            sortable: false,
            render: (prob) => (
                <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<LinkOffOutlined sx={{fontSize: 16}} />}
                    onClick={() => handleConfirmRemove(prob)}
                    sx={{
                        borderRadius: 1,
                        textTransform: "none",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        py: 0.5,
                        px: 1.25,
                        whiteSpace: "nowrap"
                    }}
                >
                    Gỡ
                </Button>
            )
        }
    ], [handleConfirmRemove]);

    const toolbarActions = (
        <Box sx={{maxWidth: 360, width: "100%"}}>
            <FormInput
                variant="outlined"
                placeholder="Tìm kiếm bài tập..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                startIcon={<Search sx={{color: "text.secondary", fontSize: 20}} />}
            />
        </Box>
    );

    return (
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    mb: 3
                }}
            >
                <TooltipButton
                    title="Quay lại danh sách chủ đề"
                    variant="outlined"
                    size="small"
                    onClick={handleBack}
                    sx={{
                        minWidth: 40,
                        width: 40,
                        height: 40,
                        borderRadius: 1.5,
                        borderColor: "divider",
                        color: "text.primary"
                    }}
                >
                    <ArrowBack sx={{fontSize: 20}} />
                </TooltipButton>

                <Box sx={{minWidth: 0, flex: 1}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap"}}>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                            {topic?.name ? `Chủ đề: ${topic.name}` : "Chi tiết chủ đề"}
                        </Typography>
                        <Chip
                            icon={<AssignmentOutlined sx={{fontSize: "1rem !important"}} />}
                            label={`${totalCount} bài tập`}
                            size="small"
                            sx={{fontWeight: 600, borderRadius: 1}}
                        />
                    </Box>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Danh sách các bài tập thuộc chủ đề này.
                    </Typography>
                </Box>
            </Box>

            <ResponsiveDataTable
                columns={columns}
                data={problems}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                sorting={sorting}
                emptyMessage={isLoading ? "Đang tải dữ liệu..." : "Chưa có bài tập nào thuộc chủ đề này."}
                toolbarActions={toolbarActions}
            />

            <Suspense fallback={null}>
                {deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={deleteDialog.isOpen}
                        onClose={deleteDialog.closeDialog}
                        onConfirm={handleExecuteRemove}
                        title="Xác nhận gỡ bài tập"
                        itemName={deleteDialog.data?.title}
                        description={`Bạn có chắc muốn gỡ bài tập này khỏi chủ đề "${topic?.name}"?`}
                        warningNote="Lưu ý: Thao tác này chỉ gỡ liên kết giữa bài tập và chủ đề, không xóa bài tập gốc khỏi hệ thống."
                        confirmText={isRemoving ? "Đang gỡ..." : "Gỡ bài tập"}
                        cancelText="Hủy"
                    />
                )}
            </Suspense>
        </Box>
    );
};

export default TopicDetailPage;
