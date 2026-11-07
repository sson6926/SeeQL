import {useMemo, useState} from "react";
import {Box, Button, Card, Chip, Typography} from "@mui/material";
import {Add, CheckCircleOutlined, HowToRegOutlined, LockOutlined, PlayArrow, PublicOutlined, RotateLeftOutlined} from "@mui/icons-material";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";
import {ResponsiveDataTable, ViewModeToggle} from "@ui/table/ResponsiveDataTable.jsx";
import {formatDuration} from "@utils/date/dateHelpers.js";
import {CreateContestDialog} from "../components/CreateContestDialog.jsx";
import {RegisterContestDialog} from "../components/RegisterContestDialog.jsx";
import {ContestCardItem} from "./components/ContestCardItem.jsx";
import {useContestList} from "./useContestList.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

const STATUS_CHIPS = {
    ONGOING: {label: "ĐANG DIỄN RA", color: "success"},
    UPCOMING: {label: "SẮP DIỄN RA", color: "info"},
    FINISHED: {label: "ĐÃ KẾT THÚC", color: "default"},
    CANCELLED: {label: "ĐÃ HỦY", color: "error"}
};

export const ContestListPage = () => {
    useDocumentTitle("Kỳ thi");

    const {
        isAdmin,
        isTeacher,
        isStudent,
        statusFilter,
        setStatusFilter,
        searchTerm,
        setSearchTerm,
        createOpen,
        setCreateOpen,
        registerContestTarget,
        setRegisterContestTarget,
        isLoading,
        statusCounts,
        paginatedContests,
        viewMode,
        setViewMode,
        pagination,
        isPendingRegister,
        handleNavigateDetail,
        handleRegisterClick
    } = useContestList();

    const [inputValue, setInputValue] = useState(searchTerm || "");

    const handleSearch = () => {
        setSearchTerm(inputValue.trim());
    };

    const isFiltered = Boolean(searchTerm?.trim() || statusFilter !== "ALL");

    const handleReset = () => {
        setInputValue("");
        setSearchTerm("");
        setStatusFilter("ALL");
    };

    const statusOptions = useMemo(() => [
        {value: "ALL", label: `Tất cả trạng thái (${statusCounts.ALL})`},
        {value: "ONGOING", label: `Đang diễn ra (${statusCounts.ONGOING})`},
        {value: "UPCOMING", label: `Sắp diễn ra (${statusCounts.UPCOMING})`},
        {value: "FINISHED", label: `Đã kết thúc (${statusCounts.FINISHED})`},
        {value: "CANCELLED", label: `Đã hủy (${statusCounts.CANCELLED})`}
    ], [statusCounts]);

    const columns = useMemo(() => [
        {
            id: "title",
            label: "Tên kỳ thi",
            minWidth: 220,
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
        {
            id: "creator",
            label: "Người tạo",
            minWidth: 130,
            render: (row) => (
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {row.createdBy?.name || row.author?.name || "Ban tổ chức"}
                </Typography>
            )
        },
        {
            id: "duration",
            label: "Thời lượng",
            minWidth: 100,
            render: (row) => (
                <Typography variant="body2">
                    {formatDuration(row.durationMinutes)}
                </Typography>
            )
        },
        {
            id: "mode",
            label: "Thể thức",
            minWidth: 120,
            render: (row) => (
                <Typography variant="body2" sx={{fontWeight: 600, color: "primary.main"}}>
                    {row.mode === "IOI" ? "Cuối học phần" : "ICPC"}
                </Typography>
            )
        },
        {
            id: "visibility",
            label: "Chế độ",
            minWidth: 110,
            render: (row) => {
                const isPrivate = row.visibility === "PRIVATE";
                return (
                    <Chip
                        size="small"
                        variant="outlined"
                        color={isPrivate ? "warning" : "default"}
                        icon={isPrivate ? <LockOutlined sx={{fontSize: 14}} /> : <PublicOutlined sx={{fontSize: 14}} />}
                        label={isPrivate ? "Kín" : "Công khai"}
                        sx={{fontSize: "0.75rem", borderRadius: 1, fontWeight: 600}}
                    />
                );
            }
        },
        {
            id: "participants",
            label: "Thí sinh",
            minWidth: 100,
            render: (row) => (
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {row.totalParticipants} thí sinh
                </Typography>
            )
        },
        {
            id: "status",
            label: "Trạng thái",
            minWidth: 130,
            render: (row) => {
                if (isStudent && row.isDisqualified) {
                    return (
                        <Chip
                            label="BỊ HỦY QUYỀN THI"
                            color="error"
                            size="small"
                            sx={{fontWeight: 700, fontSize: "0.75rem", borderRadius: 1}}
                        />
                    );
                }
                const cfg = STATUS_CHIPS[row.status] || STATUS_CHIPS.ONGOING;
                return (
                    <Chip
                        label={cfg.label}
                        color={cfg.color}
                        size="small"
                        sx={{fontWeight: 700, fontSize: "0.75rem", borderRadius: 1}}
                    />
                );
            }
        },
        {
            id: "actions",
            label: "Thao tác",
            minWidth: 160,
            align: "right",
            render: (row) => {
                if (!isStudent || row.status === "FINISHED" || row.isDisqualified) {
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
    ], [handleNavigateDetail, handleRegisterClick, isPendingRegister, isStudent]);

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
                <SearchBarInput
                    label="Tìm kiếm kỳ thi"
                    placeholder="Nhập tiêu đề hoặc từ khóa..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onSearch={handleSearch}
                    sx={{width: "100%"}}
                />

                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 1.5,
                        width: "100%"
                    }}
                >
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5, width: {xs: "100%", sm: "auto"}, flex: 1}}>
                        <Box sx={{width: {xs: "100%", sm: 260}, minWidth: 0}}>
                            <FormSelect
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                options={statusOptions}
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

                    <ViewModeToggle
                        viewMode={viewMode}
                        onChange={setViewMode}
                        sx={{alignSelf: {xs: "flex-start", sm: "center"}}}
                    />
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
                open={createOpen}
                onClose={() => setCreateOpen(false)}
            />

            <RegisterContestDialog
                open={Boolean(registerContestTarget)}
                contest={registerContestTarget}
                onClose={() => setRegisterContestTarget(null)}
            />
        </Box>
    );
};
