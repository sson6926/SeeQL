import {useMemo, useState} from "react";
import {Box, Button, Card, Grid, Typography} from "@mui/material";
import {Add, RotateLeftOutlined} from "@mui/icons-material";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {SearchBarInput} from "@ui/inputs/SearchBarInput.jsx";
import {CreateContestDialog} from "../components/CreateContestDialog.jsx";
import {RegisterContestDialog} from "../components/RegisterContestDialog.jsx";
import {ContestCardItem} from "./components/ContestCardItem.jsx";
import {useContestList} from "./useContestList.js";

export const ContestListPage = () => {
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
        statusCounts,
        filteredContests,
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
                        alignItems: "center",
                        gap: 1.5,
                        width: "100%"
                    }}
                >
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
            </Card>

            <Grid container spacing={3}>
                {filteredContests.length === 0 ? (
                    <Grid size={12}>
                        <Card
                            elevation={0}
                            sx={{
                                p: 6,
                                textAlign: "center",
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: "divider",
                                backgroundColor: "background.paper"
                            }}
                        >
                            <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                                Không tìm thấy kỳ thi phù hợp
                            </Typography>
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                Thử thay đổi bộ lọc trạng thái hoặc từ khóa tìm kiếm.
                            </Typography>
                        </Card>
                    </Grid>
                ) : (
                    filteredContests.map((contest) => (
                        <ContestCardItem
                            key={contest.id}
                            contest={contest}
                            isStudent={isStudent}
                            isPendingRegister={isPendingRegister}
                            onNavigateDetail={handleNavigateDetail}
                            onRegisterClick={handleRegisterClick}
                        />
                    ))
                )}
            </Grid>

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
