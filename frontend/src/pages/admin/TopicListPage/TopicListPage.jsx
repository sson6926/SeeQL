import {lazy, Suspense, useMemo} from "react";
import {useNavigate} from "react-router-dom";
import {Box, Button, IconButton, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AssignmentOutlined, CategoryOutlined, DeleteOutlined, EditOutlined, Search} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {FormInput} from "@ui/form/FormInput.jsx";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {useTopicList} from "./useTopicList.js";
import {TopicCardItem} from "./components/TopicCardItem.jsx";
import {TopicActionMenu} from "./components/TopicActionMenu.jsx";

const CreateTopicDialog = lazy(() => import("@ui/modal/CreateTopicDialog.jsx"));
const EditTopicDialog = lazy(() => import("@ui/modal/EditTopicDialog.jsx"));
const DeleteConfirmDialog = lazy(() => import("@ui/modal/DeleteConfirmDialog.jsx"));

export const TopicListPage = () => {
    const navigate = useNavigate();
    const {data, filters, pagination, sorting, dialogs, menus, actions} = useTopicList();

    const columns = useMemo(() => [
        {
            id: "name",
            label: "Tên chủ đề",
            minWidth: 260,
            render: (topic) => (
                <Box
                    onClick={() => navigate(`${ADMIN_PATHS.TOPICS}/${topic.id}`, {state: {topicName: topic.name}})}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        cursor: "pointer",
                        "&:hover": {textDecoration: "underline", color: "primary.main"}
                    }}
                >
                    <CategoryOutlined sx={{color: "primary.main", fontSize: 22}} />
                    <Typography variant="body2" sx={{fontWeight: 600, color: "inherit"}}>
                        {topic.name}
                    </Typography>
                </Box>
            )
        },
        {
            id: "createdAt",
            label: "Ngày tạo",
            minWidth: 160,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (topic) => formatDateTime(topic.createdAt)
        },
        {
            id: "updatedAt",
            label: "Cập nhật",
            minWidth: 160,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (topic) => formatDateTime(topic.updatedAt)
        }
    ], [navigate]);

    const toolbarActions = (
        <Box sx={{maxWidth: 360, width: "100%"}}>
            <FormInput
                variant="outlined"
                placeholder="Tìm kiếm chủ đề..."
                value={filters.searchTerm}
                onChange={(e) => filters.onSearchChange(e.target.value)}
                startIcon={<Search sx={{color: "text.secondary", fontSize: 20}} />}
            />
        </Box>
    );

    return (
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", sm: "center"},
                    gap: 2,
                    mb: 3
                }}
            >
                <Box sx={{minWidth: 0}}>
                    <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        Quản lý chủ đề
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Quản lý các chủ đề kiến thức và danh sách bài tập thuộc từng chủ đề.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    color="primary"
                    onClick={dialogs.createDialog.openDialog}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 2,
                        py: 0.75,
                        whiteSpace: "nowrap"
                    }}
                >
                    + Tạo chủ đề
                </Button>
            </Box>

            <ResponsiveDataTable
                columns={columns}
                data={data.topics}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                sorting={sorting}
                emptyMessage={data.isLoading ? "Đang tải dữ liệu..." : "Không tìm thấy chủ đề nào."}
                toolbarActions={toolbarActions}
                actions={{
                    hasActions: true,
                    onActionClick: menus.actionMenu.onOpen
                }}
                cardConfig={{
                    mobileBreakpoint: "md",
                    cardBorderRadius: 1,
                    renderMobileCard: (topic, _idx, onAction) => (
                        <TopicCardItem
                            topic={topic}
                            onViewProblems={(t) => navigate(`${ADMIN_PATHS.TOPICS}/${t.id}`, {state: {topicName: t.name}})}
                        />
                    )
                }}
            />

            <TopicActionMenu
                anchorEl={menus.actionMenu.anchorEl}
                selectedTopic={menus.actionMenu.selectedTopic}
                onClose={menus.actionMenu.onClose}
                onViewProblems={(topic) => navigate(`${ADMIN_PATHS.TOPICS}/${topic.id}`, {state: {topicName: topic.name}})}
                onEditClick={(topic) => dialogs.editDialog.openDialog(topic)}
                onDeleteClick={(topic) => dialogs.deleteDialog.openDialog(topic)}
            />

            <Suspense fallback={null}>
                {dialogs.createDialog.isOpen && (
                    <CreateTopicDialog
                        open={dialogs.createDialog.isOpen}
                        onClose={dialogs.createDialog.closeDialog}
                        onConfirm={actions.handleCreateTopic}
                        loading={data.isCreating}
                    />
                )}
                {dialogs.editDialog.isOpen && (
                    <EditTopicDialog
                        open={dialogs.editDialog.isOpen}
                        topic={dialogs.editDialog.data}
                        onClose={dialogs.editDialog.closeDialog}
                        onConfirm={(id, name) => actions.handleEditTopic(id, name)}
                    />
                )}
                {dialogs.deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={dialogs.deleteDialog.isOpen}
                        onClose={dialogs.deleteDialog.closeDialog}
                        onConfirm={() => actions.handleDeleteTopic(dialogs.deleteDialog.data?.id)}
                        entityLabel="chủ đề"
                        itemName={dialogs.deleteDialog.data?.name}
                        description="Chủ đề này sẽ bị xóa khỏi hệ thống."
                        warningNote="Hành động này không thể hoàn tác. Bạn có chắc chắn muốn xóa chủ đề này không?"
                        confirmText="Xóa chủ đề"
                        cancelText="Hủy"
                    />
                )}
            </Suspense>
        </Box>
    );
};

export default TopicListPage;
