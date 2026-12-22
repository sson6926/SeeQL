import {useCallback, useMemo, useState} from "react";
import {Box, Button, Card, IconButton, Tab, Tabs, Typography} from "@mui/material";
import {Add, CheckCircleOutlined, HowToRegOutlined, MoreVert, PlayArrow, RotateLeftOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CONTEST_STATUS_META, getContestModeLabel} from "@constants/contestConstants.js";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";
import {ResponsiveDataTable, ViewModeToggle} from "@ui/table/ResponsiveDataTable.jsx";
import {DeleteConfirmDialog} from "@ui/modal/DeleteConfirmDialog.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {CreateContestDialog} from "../components/CreateContestDialog.jsx";
import {RegisterContestDialog} from "../components/RegisterContestDialog.jsx";
import {ContestActionMenu} from "./components/ContestActionMenu.jsx";
import {ContestCardItem} from "./components/ContestCardItem.jsx";
import {useContestList} from "./useContestList.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

export const ContestListPage = () => {
    useDocumentTitle("Kỳ thi");

    const {
        isAdmin,
        isTeacher,
        isStudent,
        isManagementRoute,
        statusFilter,
        setStatusFilter,
        modeFilter,
        setModeFilter,
        visibilityFilter,
        setVisibilityFilter,
        onlyMine,
        setOnlyMine,
        searchTerm,
        setSearchTerm,
        createOpen,
        setCreateOpen,
        editTarget,
        setEditTarget,
        cancelTarget,
        setCancelTarget,
        deleteTarget,
        setDeleteTarget,
        registerContestTarget,
        setRegisterContestTarget,
        isLoading,
        paginatedContests,
        viewMode,
        setViewMode,
        pagination,
        isPendingRegister,
        handleNavigateDetail,
        handleRegisterClick,
        handleEditClick,
        handleConfirmCancel,
        handleConfirmDelete
    } = useContestList();

    const [inputValue, setInputValue] = useState(searchTerm || "");
    const [menuState, setMenuState] = useState({anchorEl: null, contest: null});

    const handleOpenMenu = useCallback((event, contest) => {
        setMenuState({anchorEl: event.currentTarget, contest});
    }, []);

    const handleCloseMenu = useCallback(() => {
        setMenuState({anchorEl: null, contest: null});
    }, []);

    const handleSearch = () => {
        setSearchTerm(inputValue.trim());
    };

    const isFiltered = Boolean(
        searchTerm?.trim() ||
        statusFilter !== "ALL" ||
        modeFilter !== "ALL" ||
        visibilityFilter !== "ALL"
    );

    const handleReset = () => {
        setInputValue("");
        setSearchTerm("");
        setStatusFilter("ALL");
        setModeFilter("ALL");
        setVisibilityFilter("ALL");
    };

    const modeOptions = useMemo(() => [
        {value: "ALL", label: "Tất cả thể thức"},
        {value: "ICPC", label: "ICPC"},
        {value: "IOI", label: "Thông thường"}
    ], []);

    const visibilityOptions = useMemo(() => [
        {value: "ALL", label: "Tất cả chế độ"},
        {value: "PUBLIC", label: "Công khai"},
        {value: "PRIVATE", label: "Nội bộ"}
    ], []);

    const statusOptions = useMemo(() => [
        {value: "ALL", label: "Tất cả trạng thái"},
        {value: "ONGOING", label: "Đang diễn ra"},
        {value: "UPCOMING", label: "Sắp diễn ra"},
        {value: "ENDED", label: "Đã kết thúc"},
        {value: "CANCELLED", label: "Đã hủy"},
        ...(isStudent ? [{value: "DISQUALIFIED", label: "Mất quyền thi"}] : [])
    ], [isStudent]);

    const columns = useMemo(() => [
        {
            id: "title",
            label: "Tên kỳ thi",
            minWidth: 210,
            render: (row) => (
                <Box sx={{cursor: "pointer"}} onClick={() => handleNavigateDetail(row)}>
                    <Typography variant="body2" sx={{fontWeight: 700, color: "text.primary", "&:hover": {color: "primary.main"}}}>
                        {row.title}
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden"}}>
                        {row.description}
                    </Typography>
                </Box>
            )
        },
        ...(!isStudent ? [{
            id: "creator",
            label: "Người tạo",
            minWidth: 115,
            whiteSpace: "nowrap",
            render: (row) => (
                <Typography variant="body2" sx={{color: "text.secondary", whiteSpace: "nowrap"}}>
                    {row.creatorDisplayName || row.createdBy?.name || row.author?.name || "Ban tổ chức"}
                </Typography>
            )
        }] : []),
        ...(isAdmin ? [{
            id: "createdAt",
            label: "Thời gian tạo",
            minWidth: 135,
            whiteSpace: "nowrap",
            render: (row) => (
                <Typography variant="body2" sx={{color: "text.secondary", whiteSpace: "nowrap"}}>
                    {formatDateTime(row.createdAt)}
                </Typography>
            )
        }] : []),
        {
            id: "mode",
            label: "Thể thức",
            minWidth: 105,
            whiteSpace: "nowrap",
            render: (row) => (
                <Typography variant="body2" sx={{fontWeight: 600, whiteSpace: "nowrap"}}>
                    {getContestModeLabel(row.mode)}
                </Typography>
            )
        },
        {
            id: "visibility",
            label: "Chế độ",
            minWidth: 95,
            whiteSpace: "nowrap",
            render: (row) => {
                const isPrivate = row.visibility === "PRIVATE";
                return (
                    <TagBadge color={isPrivate ? "warning" : "success"} size="small">
                        {isPrivate ? "Nội bộ" : "Công khai"}
                    </TagBadge>
                );
            }
        },
        ...(!isStudent ? [{
            id: "participants",
            label: "Thí sinh",
            minWidth: 90,
            whiteSpace: "nowrap",
            render: (row) => (
                <Typography variant="body2" sx={{color: "text.secondary", whiteSpace: "nowrap"}}>
                    {row.totalParticipants} thí sinh
                </Typography>
            )
        }] : []),
        {
            id: "status",
            label: "Trạng thái",
            minWidth: 115,
            whiteSpace: "nowrap",
            render: (row) => {
                if (isStudent && row.isDisqualified) {
                    return (
                        <TagBadge color="error" size="small">
                            MẤT QUYỀN THI
                        </TagBadge>
                    );
                }
                const cfg = CONTEST_STATUS_META[row.status] || CONTEST_STATUS_META.ONGOING;
                return (
                    <TagBadge color={cfg.color} size="small">
                        {cfg.label}
                    </TagBadge>
                );
            }
        },
        {
            id: "actions",
            label: "Thao tác",
            width: isManagementRoute ? 68 : 130,
            minWidth: isManagementRoute ? 68 : 130,
            align: isManagementRoute ? "center" : "right",
            whiteSpace: "nowrap",
            render: (row) => {
                if (isManagementRoute) {
                    return (
                        <IconButton
                            size="small"
                            aria-label="Thao tác kỳ thi"
                            onClick={(e) => handleOpenMenu(e, row)}
                        >
                            <MoreVert fontSize="small" />
                        </IconButton>
                    );
                }
                if (row.status === "ENDED" || row.isDisqualified) {
                    return (
                        <Button
                            size="small"
                            variant="outlined"
                            onClick={() => handleNavigateDetail(row)}
                            sx={{textTransform: "none", fontWeight: 600, borderRadius: 1, whiteSpace: "nowrap"}}
                        >
                            Xem chi tiết
                        </Button>
                    );
                }
                if (row.status === "ONGOING") {
                    if (row.isRegistered) {
                        return (
                            <Button
                                size="small"
                                variant="contained"
                                color="primary"
                                startIcon={<PlayArrow sx={{fontSize: 16}} />}
                                onClick={() => handleNavigateDetail(row)}
                                sx={{textTransform: "none", fontWeight: 700, borderRadius: 1, whiteSpace: "nowrap"}}
                            >
                                Vào thi
                            </Button>
                        );
                    }
                    return (
                        <Button
                            size="small"
                            variant="contained"
                            color={row.visibility === "PRIVATE" ? "warning" : "primary"}
                            onClick={() => handleRegisterClick(row, true)}
                            disabled={isPendingRegister}
                            sx={{textTransform: "none", fontWeight: 700, borderRadius: 1, whiteSpace: "nowrap"}}
                        >
                            {row.visibility === "PRIVATE" ? "Nhập mã" : "Đăng ký"}
                        </Button>
                    );
                }
                if (row.status === "UPCOMING") {
                    if (row.isRegistered) {
                        return (
                            <Button
                                size="small"
                                variant="outlined"
                                color="success"
                                disabled
                                startIcon={<CheckCircleOutlined sx={{fontSize: 16}} />}
                                sx={{
                                    textTransform: "none",
                                    fontWeight: 700,
                                    borderRadius: 1,
                                    whiteSpace: "nowrap",
                                    px: 1.5,
                                    "&.Mui-disabled": {borderColor: "success.main", color: "success.main"}
                                }}
                            >
                                Đã đăng ký
                            </Button>
                        );
                    }
                    return (
                        <Button
                            size="small"
                            variant="contained"
                            color="primary"
                            startIcon={<HowToRegOutlined sx={{fontSize: 16}} />}
                            onClick={() => handleRegisterClick(row)}
                            disabled={isPendingRegister}
                            sx={{textTransform: "none", fontWeight: 700, borderRadius: 1, whiteSpace: "nowrap"}}
                        >
                            Đăng ký
                        </Button>
                    );
                }
                return null;
            }
        }
    ], [handleNavigateDetail, handleOpenMenu, handleRegisterClick, isAdmin, isManagementRoute, isPendingRegister, isStudent]);

    return (
        <Box sx={{pb: 6}}>
            <Box sx={{mb: 3, display: "flex", justifyContent: "space-between", alignItems: {xs: "flex-start", sm: "center"}, flexWrap: "wrap", gap: 2}}>
                <Box>
                    <Typography variant="h5" sx={{fontWeight: 800, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        Danh sách kỳ thi SQL
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Tham gia các cuộc thi lập trình SQL trực tiếp, thi kết thúc học phần và nâng cao thứ hạng trên bảng tổng sắp.
                    </Typography>
                </Box>
                {(isAdmin || isTeacher) && (
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => setCreateOpen(true)}
                        sx={{fontWeight: 700, borderRadius: 1.5, textTransform: "none"}}
                    >
                        Tạo kỳ thi
                    </Button>
                )}
            </Box>

            {isManagementRoute && (
                <Tabs
                    value={onlyMine}
                    onChange={(_e, val) => setOnlyMine(val)}
                    sx={{borderBottom: 1, borderColor: "divider", mb: 2.5}}
                >
                    <Tab value={false} label="Tất cả kỳ thi" sx={{textTransform: "none", fontWeight: 600}} />
                    <Tab value={true} label="Kỳ thi của tôi" sx={{textTransform: "none", fontWeight: 600}} />
                </Tabs>
            )}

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
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, width: "100%", flexWrap: {xs: "wrap", sm: "nowrap"}}}>
                    <ViewModeToggle
                        viewMode={viewMode}
                        onChange={setViewMode}
                        sx={{flexShrink: 0}}
                    />
                    <SearchBarInput
                        label="Tìm kiếm kỳ thi"
                        placeholder="Nhập tiêu đề hoặc từ khóa..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onSearch={handleSearch}
                        sx={{flex: 1, minWidth: 0}}
                    />
                </Box>

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        justifyContent: "flex-start",
                        alignItems: "center",
                        gap: 1.5,
                        width: "100%"
                    }}
                >
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5, width: {xs: "100%", sm: "auto"}, flex: 1, flexWrap: "wrap"}}>
                        <Box sx={{width: {xs: "100%", sm: 210}, minWidth: 0}}>
                            <FormSelect
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                options={statusOptions}
                            />
                        </Box>

                        <Box sx={{width: {xs: "100%", sm: 170}, minWidth: 0}}>
                            <FormSelect
                                value={modeFilter}
                                onChange={(e) => setModeFilter(e.target.value)}
                                options={modeOptions}
                            />
                        </Box>

                        <Box sx={{width: {xs: "100%", sm: 170}, minWidth: 0}}>
                            <FormSelect
                                value={visibilityFilter}
                                onChange={(e) => setVisibilityFilter(e.target.value)}
                                options={visibilityOptions}
                            />
                        </Box>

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
                </Box>
            </Card>

            <ResponsiveDataTable
                columns={columns}
                data={paginatedContests}
                keyExtractor={(item) => item.id}
                pagination={pagination}
                emptyMessage={isLoading ? "Đang tải dữ liệu kỳ thi..." : "Không tìm thấy kỳ thi phù hợp."}
                cardConfig={{
                    mobileBreakpoint: "md",
                    cardBorderRadius: 1.5,
                    cardGridProps: {xs: 12, md: 12, lg: 6},
                    showViewToggle: false,
                    viewMode,
                    onViewModeChange: setViewMode,
                    renderMobileCard: (contest) => (
                        <ContestCardItem
                            contest={contest}
                            isStudent={isStudent}
                            isPendingRegister={isPendingRegister}
                            onNavigateDetail={handleNavigateDetail}
                            onRegisterClick={handleRegisterClick}
                        />
                    )
                }}
            />

            <CreateContestDialog
                open={createOpen || Boolean(editTarget)}
                contest={editTarget}
                onClose={() => {
                    setCreateOpen(false);
                    setEditTarget(null);
                }}
            />

            <RegisterContestDialog
                open={Boolean(registerContestTarget)}
                contest={registerContestTarget}
                onClose={() => setRegisterContestTarget(null)}
            />

            <ContestActionMenu
                anchorEl={menuState.anchorEl}
                contest={menuState.contest}
                onClose={handleCloseMenu}
                onViewDetail={handleNavigateDetail}
                onEdit={handleEditClick}
                onCancelContest={setCancelTarget}
                onDelete={setDeleteTarget}
            />

            <DeleteConfirmDialog
                open={Boolean(cancelTarget)}
                onClose={() => setCancelTarget(null)}
                onConfirm={handleConfirmCancel}
                title="Xác nhận hủy kỳ thi?"
                itemName={cancelTarget?.title}
                description="Kỳ thi sẽ chuyển sang trạng thái Đã hủy và thí sinh không thể tiếp tục tham gia."
                confirmText="Hủy kỳ thi"
                cancelText="Đóng"
            />

            <DeleteConfirmDialog
                open={Boolean(deleteTarget)}
                onClose={() => setDeleteTarget(null)}
                onConfirm={handleConfirmDelete}
                entityLabel="kỳ thi"
                itemName={deleteTarget?.title}
            />
        </Box>
    );
};
