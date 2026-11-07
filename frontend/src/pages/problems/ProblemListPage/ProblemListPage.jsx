import {Suspense, useMemo, useState} from "react";
import {useLocation} from "react-router-dom";
import {Box, Typography} from "@mui/material";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {getProblemCreateUrl} from "@utils/problem/problemHelpers.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {useProblemList} from "./useProblemList.js";
import {useProblemImport} from "./hooks/useProblemImport.js";
import {useProblemTableColumns} from "./hooks/useProblemTableColumns.jsx";
import {ProblemListToolbar} from "./components/ProblemListToolbar.jsx";
import {ProblemCardItem} from "./components/ProblemCardItem.jsx";
import {ProblemActionMenu} from "./components/ProblemActionMenu.jsx";
import {ProblemCreateButtonGroup} from "./components/ProblemCreateButtonGroup.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

const FileUploadDialog = lazyNamed(() => import("@ui/modal/FileUploadDialog.jsx"), "FileUploadDialog");
const DeleteConfirmDialog = lazyNamed(() => import("@ui/modal/DeleteConfirmDialog.jsx"), "DeleteConfirmDialog");

export const ProblemListPage = () => {
    useDocumentTitle("Danh sách bài tập");

    const location = useLocation();
    const {data, filters, pagination, sorting, menus, dialogs, permissions, actions} = useProblemList();
    const {handleDownloadTemplate, handleFileSelected} = useProblemImport({
        onSuccess: () => dialogs.importDialog.closeDialog()
    });

    const [viewMode, setViewMode] = useState("table");
    const isManagementRoute = location.pathname.startsWith("/admin") || location.pathname.startsWith("/teacher");
    const isStudentRoute = location.pathname.startsWith("/student");
    const canViewInternalDetails = !isStudentRoute && (isManagementRoute || Boolean(permissions.canViewInternalDetails));
    const createUrl = useMemo(() => getProblemCreateUrl(location.pathname), [location.pathname]);
    const columns = useProblemTableColumns(location.pathname, {canViewInternalDetails});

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
                        Danh sách bài tập
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        {canViewInternalDetails
                            ? "Quản lý toàn bộ ngân hàng câu hỏi và bài tập SQL của hệ thống."
                            : "Khám phá và luyện tập các bài tập SQL từ cơ bản đến nâng cao."}
                    </Typography>
                </Box>

                {permissions.canCreate && (
                    <ProblemCreateButtonGroup
                        createUrl={createUrl}
                        menu={menus.createMenu}
                        onImportClick={() => dialogs.importDialog.openDialog()}
                    />
                )}
            </Box>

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
                showStatusFilter={canViewInternalDetails}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
            />

            <ResponsiveDataTable
                columns={columns}
                data={data.problems}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                sorting={sorting}
                emptyMessage={data.isLoading ? "Đang tải dữ liệu..." : "Không tìm thấy bài tập nào phù hợp."}
                actions={{
                    hasActions: true,
                    onActionClick: menus.actionMenu.onOpen
                }}
                cardConfig={{
                    mobileBreakpoint: "md",
                    cardBorderRadius: 1,
                    showViewToggle: false,
                    viewMode,
                    onViewModeChange: setViewMode,
                    renderMobileCard: (problem, _idx, onAction) => (
                        <ProblemCardItem
                            problem={problem}
                            pathname={location.pathname}
                            onAction={onAction}
                            canViewInternalDetails={canViewInternalDetails}
                        />
                    )
                }}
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