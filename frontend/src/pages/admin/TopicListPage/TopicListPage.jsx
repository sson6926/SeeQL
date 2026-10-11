import {lazy, Suspense, useMemo} from "react";
import {useNavigate} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AssignmentOutlined, CategoryOutlined, Search} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {FormInput} from "@ui/form/FormInput.jsx";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {useTopicList} from "./useTopicList.js";
import {TopicCardItem} from "./components/TopicCardItem.jsx";

const CreateTopicDialog = lazy(() => import("@ui/modal/CreateTopicDialog.jsx"));

export const TopicListPage = () => {
    const navigate = useNavigate();
    const {data, filters, pagination, sorting, dialogs, actions} = useTopicList();

    const columns = useMemo(() => [
        {
            id: "name",
            label: "Tên chủ đề",
            minWidth: 240,
            render: (topic) => (
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <CategoryOutlined sx={{color: "primary.main", fontSize: 22}} />
                    <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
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
        },
        {
            id: "actions",
            label: "Bài tập",
            minWidth: 160,
            sortable: false,
            render: (topic) => (
                <Button
                    size="small"
                    startIcon={<AssignmentOutlined sx={{fontSize: 16}} />}
                    onClick={() => navigate(`${ADMIN_PATHS.TOPICS}/${topic.id}`, {state: {topicName: topic.name}})}
                    sx={(theme) => ({
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontSize: "0.8125rem",
                        fontWeight: 600,
                        py: 0.5,
                        px: 1.5,
                        color: theme.palette.mode === "dark" ? theme.palette.primary.light : theme.palette.primary.main,
                        backgroundColor: theme.palette.mode === "dark"
                            ? alpha(theme.palette.primary.main, 0.16)
                            : alpha(theme.palette.primary.main, 0.1),
                        border: "1px solid",
                        borderColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.3 : 0.2),
                        "&:hover": {
                            backgroundColor: theme.palette.mode === "dark"
                                ? alpha(theme.palette.primary.main, 0.24)
                                : alpha(theme.palette.primary.main, 0.16),
                            borderColor: alpha(theme.palette.primary.main, theme.palette.mode === "dark" ? 0.45 : 0.35)
                        }
                    })}
                >
                    Xem bài tập
                </Button>
            )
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
                cardConfig={{
                    mobileBreakpoint: "md",
                    cardBorderRadius: 1,
                    renderMobileCard: (topic) => (
                        <TopicCardItem
                            topic={topic}
                            onViewProblems={(t) => navigate(`${ADMIN_PATHS.TOPICS}/${t.id}`, {state: {topicName: t.name}})}
                        />
                    )
                }}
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
            </Suspense>
        </Box>
    );
};

export default TopicListPage;
