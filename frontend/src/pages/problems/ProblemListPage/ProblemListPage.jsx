import {Suspense, useMemo, useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {Box, Button, Tab, Tabs, Typography} from "@mui/material";
import {ArchiveOutlined, ArrowBackOutlined} from "@mui/icons-material";
import {ADMIN_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {getProblemCreateUrl} from "@utils/problem/problemHelpers.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {ProblemDataTable} from "@pages/problems/components/ProblemDataTable.jsx";
import {useProblemList} from "./useProblemList.js";
import {useProblemImport} from "./hooks/useProblemImport.js";
import {ProblemListToolbar} from "./components/ProblemListToolbar.jsx";
import {ProblemActionMenu} from "./components/ProblemActionMenu.jsx";
import {ProblemCreateButtonGroup} from "./components/ProblemCreateButtonGroup.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

const FileUploadDialog = lazyNamed(() => import("@ui/modal/FileUploadDialog.jsx"), "FileUploadDialog");
const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

export const ProblemListPage = ({isArchivePage = false}) => {
    useDocumentTitle(isArchivePage ? "Mục lưu trữ bài tập" : "Danh sách bài tập");

    const location = useLocation();
    const {data, filters, pagination, sorting, menus, dialogs, permissions, actions} = useProblemList({isArchivePage});
    const {handleDownloadTemplate, handleFileSelected} = useProblemImport({
        onSuccess: () => dialogs.importDialog.closeDialog()
    });

    const [viewMode, setViewMode] = useState("table");
    const isAdminRoute = location.pathname.startsWith("/admin");
    const isTeacherRoute = !isAdminRoute && location.pathname.startsWith("/teacher");
    const isManagementRoute = isAdminRoute || isTeacherRoute;
    const isStudentRoute = location.pathname.startsWith("/student");
    const canViewInternalDetails = !isStudentRoute && (isManagementRoute || Boolean(permissions.canViewInternalDetails));
    const hideStatusOnTeacherAllTab = isTeacherRoute && !isArchivePage && !filters.onlyMine;
    const createUrl = useMemo(() => getProblemCreateUrl(location.pathname), [location.pathname]);

    return (
        <Box sx={{pb: 6}}>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", lg: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", lg: "center"},
                    gap: 2,
                    mb: 3
                }}
            >
                <Box sx={{minWidth: 0, flex: 1}}>
                    <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        {isArchivePage ? "Mục lưu trữ bài tập" : "Danh sách bài tập"}
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        {isArchivePage
                            ? "Quản lý và khôi phục các bài tập SQL đã được đưa vào mục lưu trữ."
                            : (canViewInternalDetails
                                ? "Quản lý toàn bộ ngân hàng câu hỏi và bài tập SQL của hệ thống."
                                : "Khám phá và luyện tập các bài tập SQL từ cơ bản đến nâng cao.")}
                    </Typography>
                </Box>

                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap", flexShrink: 0}}>
                    {isManagementRoute && (
                        <Button
                            component={Link}
                            to={isArchivePage
                                ? (isAdminRoute ? ADMIN_PATHS.PROBLEMS : TEACHER_PATHS.PROBLEMS)
                                : (isAdminRoute ? ADMIN_PATHS.PROBLEMS_ARCHIVE : TEACHER_PATHS.PROBLEMS_ARCHIVE)}
                            variant="outlined"
                            color="inherit"
                            startIcon={isArchivePage ? <ArrowBackOutlined sx={{fontSize: 18}} /> : <ArchiveOutlined sx={{fontSize: 18}} />}
                            sx={{textTransform: "none", borderRadius: 1.5, borderColor: "divider", px: 2, py: 0.75, whiteSpace: "nowrap"}}
                        >
                            {isArchivePage ? "Về danh sách bài tập" : "Mục lưu trữ"}
                        </Button>
                    )}

                    {permissions.canCreate && !isArchivePage && (
                        <ProblemCreateButtonGroup
                            createUrl={createUrl}
                            menu={menus.createMenu}
                            onImportClick={() => dialogs.importDialog.openDialog()}
                        />
                    )}
                </Box>
            </Box>

            {canViewInternalDetails && !isArchivePage && (
                <Tabs
                    value={filters.onlyMine}
                    onChange={(_e, val) => filters.onMineChange(val)}
                    sx={{borderBottom: 1, borderColor: "divider", mb: 2.5}}
                >
                    <Tab value={false} label="Tất cả bài tập" sx={{textTransform: "none", fontWeight: 600}} />
                    <Tab value={true} label="Bài tập của tôi" sx={{textTransform: "none", fontWeight: 600}} />
                </Tabs>
            )}

            <ProblemListToolbar
                searchTerm={filters.searchTerm}
                onSearchChange={filters.onSearchChange}
                selectedDifficulty={filters.selectedDifficulty}
                onDifficultyChange={filters.onDifficultyChange}
                selectedStatus={filters.selectedStatus}
                onStatusChange={filters.onStatusChange}
                selectedVisibility={filters.selectedVisibility}
                onVisibilityChange={filters.onVisibilityChange}
                onResetFilters={filters.onResetFilters}
                isFiltered={filters.isFiltered}
                showStatusFilter={canViewInternalDetails && !isArchivePage}
                hideStatusDropdown={hideStatusOnTeacherAllTab}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
            />

            <ProblemDataTable
                pathname={location.pathname}
                problems={data.problems}
                pagination={pagination}
                sorting={sorting}
                emptyMessage={data.isLoading ? "Đang tải dữ liệu..." : "Không tìm thấy bài tập nào phù hợp."}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                currentUserId={permissions.currentUserId}
                canViewInternalDetails={canViewInternalDetails}
                hideStatusColumn={isArchivePage || hideStatusOnTeacherAllTab}
                hideStatusBadge={isArchivePage || hideStatusOnTeacherAllTab}
                hasActions
                onActionClick={menus.actionMenu.onOpen}
            />

            <ProblemActionMenu
                menu={menus.actionMenu}
                pathname={location.pathname}
                permissions={permissions}
                onChangeStatus={actions.handleChangeStatus}
                onChangeVisibility={actions.handleChangeVisibility}
                onDeleteClick={(target) => dialogs.deleteDialog.openDialog(target)}
            />

            <Suspense fallback={null}>
                {dialogs.importDialog.isOpen && (
                    <FileUploadDialog
                        open={dialogs.importDialog.isOpen}
                        onClose={dialogs.importDialog.closeDialog}
                        onFileSelected={handleFileSelected}
                        title="Nhập bài tập từ file Markdown (.md)"
                        description="Tải lên file định dạng .md chứa đầy đủ tiêu đề, cấu hình, cấu trúc bảng và bộ test case để tự động điền vào form tạo bài."
                        accept=".md,.markdown,.txt"
                        acceptLabel="tệp tin .md, .markdown"
                        maxFiles={1}
                        confirmText="Tiến hành tạo bài"
                        templateButtonText="Tải file mẫu (.md) về máy"
                        onDownloadTemplate={handleDownloadTemplate}
                    />
                )}
                {dialogs.deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={dialogs.deleteDialog.isOpen}
                        onClose={dialogs.deleteDialog.closeDialog}
                        onConfirm={actions.handleDeleteProblem}
                        entityLabel="bài tập"
                        itemName={dialogs.deleteDialog.data?.title || menus.actionMenu.selectedProblem?.title}
                        description="Bài tập này cùng toàn bộ các bài nộp và dữ liệu kiểm thử liên quan sẽ bị xóa vĩnh viễn khỏi hệ thống và không thể hoàn tác."
                        confirmText="Xóa bài tập"
                        cancelText="Giữ lại"
                    />
                )}
            </Suspense>
        </Box>
    );
};