import {Suspense, useMemo, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {Box, Card, Chip, Typography} from "@mui/material";
import {ArrowBack, AssignmentOutlined} from "@mui/icons-material";
import {USER_ROLES} from "@constants/userRoles.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {ViewModeToggle} from "@ui/table/ViewModeToggle.jsx";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getDifficultyTagProps, getProblemDetailUrl} from "@utils/problem/problemHelpers.js";
import {TopicProblemCardItem} from "./components/TopicProblemCardItem.jsx";
import {TopicProblemActionMenu} from "./components/TopicProblemActionMenu.jsx";
import {useTopicDetail} from "./useTopicDetail.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";

const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

export const TopicDetailPage = () => {
    const location = useLocation();
    const {hasRole} = useAuth();
    const isAdmin = hasRole(USER_ROLES.ADMIN);
    const rolePrefix = location.pathname.startsWith("/teacher") ? "/teacher" : "/admin";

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
        actionMenu,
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
                        to={getProblemDetailUrl(prob.slug || prob.id, rolePrefix)}
                        variant="body2"
                        sx={{fontWeight: 600, color: "text.primary", textDecoration: "none", "&:hover": {color: "primary.main", textDecoration: "underline"}}}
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
                return <TagBadge color={diff.color} size="small">{diff.label}</TagBadge>;
            }
        }
    ], [rolePrefix]);

    const [viewMode, setViewMode] = useState("table");
    const [prevSearchTerm, setPrevSearchTerm] = useState(searchTerm);
    const [inputValue, setInputValue] = useState(searchTerm || "");

    if (prevSearchTerm !== searchTerm) {
        setPrevSearchTerm(searchTerm);
        setInputValue(searchTerm || "");
    }

    const handleSearch = () => {
        onSearchChange(inputValue.trim());
    };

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
                    sx={{minWidth: 40, width: 40, height: 40, borderRadius: 1.5, borderColor: "divider", color: "text.primary"}}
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
                    label="Tìm kiếm bài tập"
                    placeholder="Nhập tên bài tập..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onSearch={handleSearch}
                    sx={{flex: 1, minWidth: 0}}
                />
            </Card>

            <ResponsiveDataTable
                columns={columns}
                data={problems}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                sorting={sorting}
                emptyMessage={isLoading ? "Đang tải dữ liệu..." : "Chưa có bài tập nào thuộc chủ đề này."}
                actions={{
                    hasActions: isAdmin,
                    onActionClick: actionMenu.onOpen
                }}
                cardConfig={{
                    viewMode,
                    onViewModeChange: setViewMode,
                    showViewToggle: false,
                    renderMobileCard: (problem, _idx, onAction) => (
                        <TopicProblemCardItem
                            problem={problem}
                            rolePrefix={rolePrefix}
                            isAdmin={isAdmin}
                            onAction={onAction}
                        />
                    )
                }}
            />

            <TopicProblemActionMenu
                anchorEl={actionMenu.anchorEl}
                selectedProblem={actionMenu.selectedProblem}
                onClose={actionMenu.onClose}
                onRemoveClick={handleConfirmRemove}
            />

            <Suspense fallback={null}>
                {deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={deleteDialog.isOpen}
                        onClose={deleteDialog.closeDialog}
                        onConfirm={handleExecuteRemove}
                        title="Xác nhận gỡ bài tập?"
                        itemName={`Bài tập: ${deleteDialog.data?.title}`}
                        description={`Thao tác này chỉ gỡ bài tập khỏi chủ đề "${topic?.name}", dữ liệu bài tập gốc trên hệ thống vẫn được giữ nguyên.`}
                        confirmText={isRemoving ? "Đang gỡ..." : "Gỡ bài tập"}
                        cancelText="Giữ lại"
                    />
                )}
            </Suspense>
        </Box>
    );
};
