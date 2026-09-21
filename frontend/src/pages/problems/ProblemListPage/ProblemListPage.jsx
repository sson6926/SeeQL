import {lazy, Suspense, useMemo} from "react";
import {Link as RouterLink, useLocation} from "react-router-dom";
import {
    Box,
    Button,
    ButtonGroup,
    Card,
    IconButton,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Typography
} from "@mui/material";
import {
    Add,
    ArrowDropDown,
    CloudUpload,
    DeleteOutlined,
    EditOutlined,
    MoreVert,
    Search,
    VisibilityOutlined
} from "@mui/icons-material";
import {Grid} from "@mui/material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {PROBLEM_DIFFICULTIES, PROBLEM_TOPICS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";
import {
    getDifficultyTagProps,
    getProblemCreateUrl,
    getProblemDetailUrl,
    getProblemEditUrl,
    getStatusTagProps,
    getTopicLabel
} from "@utils/problem/problemHelpers.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {ResponsiveDataTable} from "@ui/table/ResponsiveDataTable.jsx";
import {useProblemList} from "./useProblemList.js";

const FileUploadDialog = lazy(() => import("@ui/modal/FileUploadDialog.jsx"));
const DeleteConfirmDialog = lazy(() => import("@ui/modal/DeleteConfirmDialog.jsx"));

export const ProblemListPage = () => {
    const location = useLocation();
    const {
        createAnchorEl,
        actionAnchorEl,
        selectedProblem,
        importDialog,
        deleteDialog,
        canCreate,
        canEdit,
        canDelete,
        searchTerm,
        setSearchTerm,
        selectedTopic,
        setSelectedTopic,
        selectedDifficulty,
        setSelectedDifficulty,
        orderBy,
        order,
        page,
        rowsPerPage,
        setPage,
        paginatedProblems,
        totalProblems,
        handleCreateMenuOpen,
        handleCreateMenuClose,
        handleActionMenuOpen,
        handleActionMenuClose,
        handleDeleteProblem,
        handleRequestSort,
        handleChangePage,
        handleChangeRowsPerPage,
        handleDownloadTemplate,
        handleFileSelected
    } = useProblemList();

    const createUrl = useMemo(() => getProblemCreateUrl(location.pathname), [location.pathname]);

    const columns = useMemo(() => [
        {
            id: "title",
            label: "Tiêu đề bài tập",
            minWidth: 200,
            cellSx: {fontWeight: 600, color: "text.primary"},
            render: (problem) => (
                <Typography
                    component={RouterLink}
                    to={getProblemDetailUrl(problem.id, location.pathname)}
                    sx={{
                        color: "text.primary",
                        textDecoration: "none",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        "&:hover": {
                            color: "primary.main",
                            textDecoration: "underline"
                        }
                    }}
                >
                    {problem.title}
                </Typography>
            )
        },
        {
            id: "topic",
            label: "Chủ đề",
            minWidth: 150,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (problem) => getTopicLabel(problem.topic)
        },
        {
            id: "difficulty",
            label: "Độ khó",
            minWidth: 100,
            whiteSpace: "nowrap",
            render: (problem) => {
                const diffProps = getDifficultyTagProps(problem.difficulty);
                return (
                    <TagBadge color={diffProps.color} size="small">
                        {diffProps.label}
                    </TagBadge>
                );
            }
        },
        {
            id: "status",
            label: "Trạng thái",
            minWidth: 120,
            whiteSpace: "nowrap",
            render: (problem) => {
                const statusProps = getStatusTagProps(problem.status);
                return (
                    <TagBadge color={statusProps.color} size="small">
                        {statusProps.textLabel}
                    </TagBadge>
                );
            }
        },
        {
            id: "updatedAt",
            label: "Cập nhật",
            minWidth: 120,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"}
        }
    ], [location.pathname]);

    const renderProblemCard = (problem, _index, onAction) => {
        const diffProps = getDifficultyTagProps(problem.difficulty);
        const statusProps = getStatusTagProps(problem.status);

        return (
            <Card
                elevation={0}
                sx={{
                    p: 2,
                    height: "100%",
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between"
                }}
            >
                <Box>
                    <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1, mb: 1.5}}>
                        <Typography
                            component={RouterLink}
                            to={getProblemDetailUrl(problem.id, location.pathname)}
                            sx={{
                                color: "text.primary",
                                textDecoration: "none",
                                fontWeight: 600,
                                fontSize: "0.9375rem",
                                lineHeight: 1.4,
                                "&:hover": {
                                    color: "primary.main",
                                    textDecoration: "underline"
                                }
                            }}
                        >
                            {problem.title}
                        </Typography>

                        <IconButton
                            size="small"
                            onClick={(e) => onAction && onAction(e, problem)}
                            aria-label="Thao tác"
                            sx={{color: "text.secondary", mt: -0.5, mr: -0.5}}
                        >
                            <MoreVert fontSize="small" />
                        </IconButton>
                    </Box>

                    <Box sx={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1, mb: 1.5}}>
                        <TagBadge color={diffProps.color} size="small">
                            {diffProps.label}
                        </TagBadge>
                        <TagBadge color={statusProps.color} size="small">
                            {statusProps.textLabel}
                        </TagBadge>
                    </Box>
                </Box>

                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1}}>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Chủ đề: <Box component="span" sx={{color: "text.primary", fontWeight: 500}}>{getTopicLabel(problem.topic)}</Box>
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        {problem.updatedAt}
                    </Typography>
                </Box>
            </Card>
        );
    };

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
                        Quản lý toàn bộ ngân hàng câu hỏi và bài tập SQL của hệ thống.
                    </Typography>
                </Box>

                {canCreate && (
                    <Box sx={{display: "flex", gap: 1.5, alignSelf: {xs: "flex-start", sm: "auto"}}}>
                        <ButtonGroup
                            variant="contained"
                            size="small"
                            sx={{
                                boxShadow: "none"
                            }}
                        >
                            <Button
                                component={RouterLink}
                                to={createUrl}
                                startIcon={<Add sx={{fontSize: 18}} />}
                                sx={{
                                    borderRadius: "6px 0 0 6px",
                                    textTransform: "none",
                                    boxShadow: "none",
                                    whiteSpace: "nowrap",
                                    fontSize: "0.8125rem",
                                    px: 1.5,
                                    py: 0.6
                                }}
                            >
                                Tạo bài tập
                            </Button>
                            <Button
                                size="small"
                                onClick={handleCreateMenuOpen}
                                sx={{borderRadius: "0 6px 6px 0", px: 0.75, boxShadow: "none"}}
                                aria-label="Tùy chọn tạo bài tập"
                            >
                                <ArrowDropDown sx={{fontSize: 18}} />
                            </Button>
                        </ButtonGroup>

                        <Menu
                            anchorEl={createAnchorEl}
                            open={Boolean(createAnchorEl)}
                            onClose={handleCreateMenuClose}
                            slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 200, mt: 0.5}}}}
                        >
                            <MenuItem
                                component={RouterLink}
                                to={createUrl}
                                onClick={handleCreateMenuClose}
                                sx={{fontSize: "0.875rem"}}
                            >
                                <Add sx={{fontSize: 18, mr: 1, color: "text.secondary"}} />
                                Tạo thủ công
                            </MenuItem>
                            <MenuItem
                                onClick={() => {
                                    handleCreateMenuClose();
                                    importDialog.openDialog();
                                }}
                                sx={{fontSize: "0.875rem"}}
                            >
                                <CloudUpload sx={{fontSize: 18, mr: 1, color: "text.secondary"}} />
                                Nhập từ file Markdown (.md)
                            </MenuItem>
                        </Menu>
                    </Box>
                )}
            </Box>

            <Box sx={{mb: 3}}>
                <Grid container spacing={2} sx={{alignItems: "center"}}>
                    <Grid size={{xs: 12, md: 5}}>
                        <FormInput
                            variant="outlined"
                            placeholder="Tìm kiếm bài tập theo tiêu đề..."
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setPage(0);
                            }}
                            startIcon={<Search sx={{color: "text.secondary", fontSize: 20}} />}
                        />
                    </Grid>
                    <Grid size={{xs: 12, sm: 6, md: 3.5}}>
                        <FormSelect
                            value={selectedTopic}
                            onChange={(e) => {
                                setSelectedTopic(e.target.value);
                                setPage(0);
                            }}
                            options={PROBLEM_TOPICS}
                        />
                    </Grid>
                    <Grid size={{xs: 12, sm: 6, md: 3.5}}>
                        <FormSelect
                            value={selectedDifficulty}
                            onChange={(e) => {
                                setSelectedDifficulty(e.target.value);
                                setPage(0);
                            }}
                            options={PROBLEM_DIFFICULTIES}
                        />
                    </Grid>
                </Grid>
            </Box>

            <ResponsiveDataTable
                columns={columns}
                data={paginatedProblems}
                keyExtractor={(item) => item.id}
                orderBy={orderBy}
                order={order}
                onRequestSort={handleRequestSort}
                page={page}
                rowsPerPage={rowsPerPage}
                totalCount={totalProblems}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                emptyMessage="Không tìm thấy bài tập nào phù hợp."
                hasActions={true}
                onActionClick={handleActionMenuOpen}
                renderMobileCard={renderProblemCard}
                mobileBreakpoint="md"
                cardBorderRadius={1}
            />

            <Menu
                anchorEl={actionAnchorEl}
                open={Boolean(actionAnchorEl)}
                onClose={handleActionMenuClose}
                slotProps={{paper: {sx: {borderRadius: 1.5, minWidth: 170, mt: 0.5}}}}
            >
                <MenuItem
                    component={RouterLink}
                    to={selectedProblem ? getProblemDetailUrl(selectedProblem.id, location.pathname) : "#"}
                    onClick={handleActionMenuClose}
                    sx={{py: 1.25}}
                >
                    <ListItemIcon sx={{minWidth: 32}}>
                        <VisibilityOutlined sx={{fontSize: 20}} />
                    </ListItemIcon>
                    <ListItemText>
                        <Typography variant="body2" sx={{fontWeight: 500}}>
                            Xem chi tiết
                        </Typography>
                    </ListItemText>
                </MenuItem>

                {canEdit(selectedProblem) && (
                    <MenuItem
                        component={RouterLink}
                        to={selectedProblem ? getProblemEditUrl(selectedProblem.id, location.pathname) : "#"}
                        onClick={handleActionMenuClose}
                        sx={{py: 1.25}}
                    >
                        <ListItemIcon sx={{minWidth: 32}}>
                            <EditOutlined sx={{fontSize: 20}} />
                        </ListItemIcon>
                        <ListItemText>
                            <Typography variant="body2" sx={{fontWeight: 500}}>
                                Chỉnh sửa
                            </Typography>
                        </ListItemText>
                    </MenuItem>
                )}

                {canDelete(selectedProblem) && (
                    <MenuItem
                        onClick={() => {
                            const target = selectedProblem;
                            handleActionMenuClose();
                            deleteDialog.openDialog(target);
                        }}
                        sx={{py: 1.25, color: "error.main"}}
                    >
                        <ListItemIcon sx={{minWidth: 32, color: "error.main"}}>
                            <DeleteOutlined sx={{fontSize: 20}} />
                        </ListItemIcon>
                        <ListItemText>
                            <Typography variant="body2" sx={{fontWeight: 500, color: "error.main"}}>
                                Xóa bài tập
                            </Typography>
                        </ListItemText>
                    </MenuItem>
                )}
            </Menu>

            <Suspense fallback={null}>
                {importDialog.isOpen && (
                    <FileUploadDialog
                        open={importDialog.isOpen}
                        onClose={importDialog.closeDialog}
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
                {deleteDialog.isOpen && (
                    <DeleteConfirmDialog
                        open={deleteDialog.isOpen}
                        onClose={deleteDialog.closeDialog}
                        onConfirm={handleDeleteProblem}
                        entityLabel="bài tập"
                        itemName={deleteDialog.data?.title || selectedProblem?.title}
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