import {Suspense, useState} from "react";
import {useLocation} from "react-router-dom";
import {Box, Button, Card, Chip, Typography} from "@mui/material";
import {ArrowBack, AssignmentOutlined, RotateLeftOutlined} from "@mui/icons-material";
import {USER_ROLES} from "@constants/userRoles.js";
import {useAuth} from "@hooks/auth/useAuth.js";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";
import {ViewModeToggle} from "@ui/table/ViewModeToggle.jsx";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {
    PROBLEM_DIFFICULTY_FILTER_OPTIONS,
    PROBLEM_STATUS_FILTER_OPTIONS,
    PROBLEM_VISIBILITY_FILTER_OPTIONS
} from "@constants/problemConstants.js";
import {ProblemDataTable} from "@pages/problems/components/ProblemDataTable.jsx";
import {TopicProblemActionMenu} from "./components/TopicProblemActionMenu.jsx";
import {useTopicDetail} from "./useTopicDetail.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";

const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

export const TopicDetailPage = () => {
    const location = useLocation();
    const {hasRole} = useAuth();
    const isAdmin = hasRole(USER_ROLES.ADMIN);
    const isTeacher = hasRole(USER_ROLES.TEACHER);
    const isStudent = location.pathname.startsWith("/student") || (!isAdmin && !isTeacher);

    const {
        topic,
        problems,
        totalCount,
        isLoading,
        isRemoving,
        searchTerm,
        onSearchChange,
        selectedDifficulty,
        onDifficultyChange,
        selectedStatus,
        onStatusChange,
        selectedVisibility,
        onVisibilityChange,
        onResetFilters,
        isFiltered,
        pagination,
        sorting,
        deleteDialog,
        actionMenu,
        handleBack,
        handleConfirmRemove,
        handleExecuteRemove
    } = useTopicDetail();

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

    const handleReset = () => {
        setInputValue("");
        onResetFilters();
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
                        {isStudent
                            ? "Danh sách các bài tập thực hành thuộc chủ đề này."
                            : "Danh sách các bài tập thuộc chủ đề này."}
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
                    flexDirection: "column",
                    gap: 1.5
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", md: "row"},
                        alignItems: {xs: "stretch", md: "center"},
                        gap: 1.5,
                        width: "100%"
                    }}
                >
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flex: 1, minWidth: 0}}>
                        <ViewModeToggle viewMode={viewMode} onChange={setViewMode} />
                        <SearchBarInput
                            label="Tìm kiếm bài tập"
                            placeholder="Nhập tên bài tập..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onSearch={handleSearch}
                            sx={{flex: 1, minWidth: 0}}
                        />
                    </Box>
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        alignItems: "center",
                        gap: 1.5,
                        width: "100%"
                    }}
                >
                    <Box sx={{width: isStudent ? {xs: "100%", sm: 260} : "100%", flex: isStudent ? "none" : 1, minWidth: 0}}>
                        <FormSelect
                            value={selectedDifficulty}
                            onChange={(e) => onDifficultyChange(e.target.value)}
                            options={PROBLEM_DIFFICULTY_FILTER_OPTIONS}
                        />
                    </Box>

                    {!isStudent && (
                        <Box sx={{width: "100%", flex: 1, minWidth: 0}}>
                            <FormSelect
                                value={selectedStatus}
                                onChange={(e) => onStatusChange(e.target.value)}
                                options={PROBLEM_STATUS_FILTER_OPTIONS}
                            />
                        </Box>
                    )}

                    {!isStudent && (
                        <Box sx={{width: "100%", flex: 1, minWidth: 0}}>
                            <FormSelect
                                value={selectedVisibility}
                                onChange={(e) => onVisibilityChange(e.target.value)}
                                options={PROBLEM_VISIBILITY_FILTER_OPTIONS}
                            />
                        </Box>
                    )}

                    <Button
                        variant="outlined"
                        color="inherit"
                        startIcon={<RotateLeftOutlined sx={{fontSize: 18}} />}
                        disabled={!isFiltered}
                        onClick={handleReset}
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
                </Box>
            </Card>

            <ProblemDataTable
                pathname={location.pathname}
                problems={problems}
                pagination={pagination}
                sorting={sorting}
                emptyMessage={isLoading ? "Đang tải dữ liệu..." : "Chưa có bài tập nào thuộc chủ đề này."}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                canViewInternalDetails={!isStudent}
                hideTopicColumn
                hideAuthorColumn
                hideUpdatedAtColumn
                hasActions={isAdmin}
                onActionClick={actionMenu.onOpen}
            />

            {isAdmin && (
                <TopicProblemActionMenu
                    anchorEl={actionMenu.anchorEl}
                    selectedProblem={actionMenu.selectedProblem}
                    onClose={actionMenu.onClose}
                    onRemoveClick={handleConfirmRemove}
                />
            )}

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
