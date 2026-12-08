import {Suspense, useMemo, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {Box, Button, Card, Typography} from "@mui/material";
import {CategoryOutlined, RotateLeftOutlined} from "@mui/icons-material";
import {ADMIN_PATHS, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {ViewModeToggle} from "@ui/table/ViewModeToggle.jsx";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {useTopicList} from "./useTopicList.js";
import {useTopicProgress} from "./useTopicProgress.js";
import {TopicProgressCell} from "./components/TopicProgressCell.jsx";
import {TopicCardItem} from "./components/TopicCardItem.jsx";
import {TopicActionMenu} from "./components/TopicActionMenu.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";

const CreateTopicDialog = lazyNamed(() => import("@ui/modal/CreateTopicDialog.jsx"), "CreateTopicDialog");
const EditTopicDialog = lazyNamed(() => import("@ui/modal/EditTopicDialog.jsx"), "EditTopicDialog");
const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

export const TopicListPage = () => {
    useDocumentTitle("Chủ đề");

    const navigate = useNavigate();
    const location = useLocation();
    const {hasRole} = useAuth();
    const isAdmin = hasRole(USER_ROLES.ADMIN);
    const isStudent = location.pathname.startsWith("/student");
    const topicBasePath = location.pathname.startsWith("/teacher")
        ? TEACHER_PATHS.TOPICS
        : (location.pathname.startsWith("/student") ? STUDENT_PATHS.TOPICS : ADMIN_PATHS.TOPICS);
    const {data, filters, pagination, sorting, dialogs, menus, actions} = useTopicList();
    const {progressById} = useTopicProgress(isStudent);

    const [prevSearchTerm, setPrevSearchTerm] = useState(filters.searchTerm);
    const [searchTermInput, setSearchTermInput] = useState(filters.searchTerm || "");

    if (prevSearchTerm !== filters.searchTerm) {
        setPrevSearchTerm(filters.searchTerm);
        setSearchTermInput(filters.searchTerm || "");
    }

    const handleSearch = () => {
        filters.onSearchChange(searchTermInput.trim());
    };
    const [viewMode, setViewMode] = useState("table");

    const columns = useMemo(() => [
        {
            id: "name",
            label: "Tên chủ đề",
            render: (topic) => (
                <Box
                    onClick={() => navigate(`${topicBasePath}/${topic.id}`, {state: {topicName: topic.name}})}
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
        ...(progressById ? [{
            id: "progress",
            label: "Tiến độ của bạn",
            headSx: {width: 260},
            sortable: false,
            render: (topic) => <TopicProgressCell progress={progressById.get(topic.id)} />
        }] : []),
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
    ], [navigate, topicBasePath, progressById]);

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
                        Danh sách chủ đề
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        {isStudent
                            ? "Khám phá các chủ đề kiến thức và danh sách bài tập ôn luyện."
                            : "Quản lý các chủ đề kiến thức và danh sách bài tập thuộc từng chủ đề."}
                    </Typography>
                </Box>

                {isAdmin && (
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
                            whiteSpace: "nowrap",
                            alignSelf: {xs: "flex-start", md: "auto"}
                        }}
                    >
                        + Tạo chủ đề
                    </Button>
                )}
            </Box>

            <Card
                elevation={0}
                sx={{
                    p: 2,
                    mb: 3,
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    alignItems: {xs: "stretch", md: "center"},
                    gap: 1.5
                }}
            >
                <ViewModeToggle viewMode={viewMode} onChange={setViewMode} sx={{alignSelf: {xs: "flex-start", md: "center"}}} />

                <SearchBarInput
                    label="Tìm kiếm chủ đề"
                    placeholder="Nhập tên chủ đề..."
                    value={searchTermInput}
                    onChange={(e) => setSearchTermInput(e.target.value)}
                    onSearch={handleSearch}
                    sx={{flex: 1, minWidth: 0}}
                />

                <Button
                    variant="outlined"
                    color="inherit"
                    startIcon={<RotateLeftOutlined sx={{fontSize: 18}} />}
                    disabled={!filters.isFiltered}
                    onClick={() => {
                        setSearchTermInput("");
                        filters.onResetFilters();
                    }}
                    sx={{
                        height: 40,
                        px: 2,
                        whiteSpace: "nowrap",
                        borderRadius: 1.5,
                        borderColor: "divider",
                        textTransform: "none",
                        fontWeight: 600,
                        width: {xs: "100%", sm: "auto"}
                    }}
                >
                    Đặt lại
                </Button>
            </Card>

            <ResponsiveDataTable
                columns={columns}
                data={data.topics}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                sorting={sorting}
                emptyMessage={data.isLoading ? "Đang tải dữ liệu..." : "Không tìm thấy chủ đề nào."}
                actions={{
                    hasActions: !isStudent,
                    onActionClick: menus.actionMenu.onOpen
                }}
                cardConfig={{
                    mobileBreakpoint: "md",
                    cardBorderRadius: 1,
                    showViewToggle: false,
                    viewMode,
                    onViewModeChange: setViewMode,
                    renderMobileCard: (topic) => (
                        <TopicCardItem
                            topic={topic}
                            progress={progressById?.get(topic.id)}
                            showProgress={Boolean(progressById)}
                            onViewProblems={(t) => navigate(`${topicBasePath}/${t.id}`, {state: {topicName: t.name}})}
                        />
                    )
                }}
            />

            <TopicActionMenu
                anchorEl={menus.actionMenu.anchorEl}
                selectedTopic={menus.actionMenu.selectedTopic}
                isAdmin={isAdmin}
                onClose={menus.actionMenu.onClose}
                onViewProblems={(topic) => navigate(`${topicBasePath}/${topic.id}`, {state: {topicName: topic.name}})}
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
                        description="Chủ đề này và các dữ liệu liên quan sẽ bị xóa khỏi hệ thống và không thể hoàn tác."
                        confirmText="Xóa chủ đề"
                        cancelText="Giữ lại"
                    />
                )}
            </Suspense>
        </Box>
    );
};