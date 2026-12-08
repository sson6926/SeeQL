import {useState} from "react";
import {Box, Button, Card, Typography} from "@mui/material";
import {Add, LockOutlined} from "@mui/icons-material";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";
import {ContestProblemActionMenu} from "./ContestProblemActionMenu.jsx";
import {useContestProblemColumns} from "./useContestProblemColumns.jsx";

export const ContestProblemList = ({
    problems = [],
    onProblemClick,
    isUpcoming = false,
    isEnded = false,
    canManage = false,
    canSeeOriginalTitle = false,
    canEditContest = false,
    isStudent = false,
    isDisqualified = false,
    onAddProblemClick,
    onDeleteProblem
}) => {
    const [menuAnchorEl, setMenuAnchorEl] = useState(null);
    const [activeProblem, setActiveProblem] = useState(null);

    const handleOpenMenu = (e, problem) => {
        e.stopPropagation();
        setMenuAnchorEl(e.currentTarget);
        setActiveProblem(problem);
    };

    const handleCloseMenu = () => {
        setMenuAnchorEl(null);
        setActiveProblem(null);
    };

    const columns = useContestProblemColumns({
        canSeeOriginalTitle,
        isStudent,
        isDisqualified,
        isUpcoming,
        isEnded,
        canManage,
        onProblemClick,
        onOpenMenu: handleOpenMenu
    });

    if (isStudent && isUpcoming && !canManage) {
        return (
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
                <LockOutlined sx={{fontSize: 48, color: "text.secondary", mb: 1.5}} />
                <Typography variant="h6" sx={{fontWeight: 800, mb: 0.5}}>
                    Danh sách bài thi chưa được mở
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", maxWidth: 460, mx: "auto"}}>
                    Số lượng bài tập, đề bài và thang điểm sẽ được hiển thị ngay khi kỳ thi chính thức bắt đầu.
                </Typography>
            </Card>
        );
    }

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                overflow: "hidden"
            }}
        >
            {canManage && (
                <Box
                    sx={{
                        p: 2,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 1.5
                    }}
                >
                    <Box>
                        <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                            Bài thi trong kỳ thi ({problems.length})
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Quản lý danh sách câu hỏi và phân bổ điểm số cho từng bài thi.
                        </Typography>
                    </Box>

                    {canEditContest && (
                        <Button
                            variant="contained"
                            size="small"
                            startIcon={<Add />}
                            onClick={onAddProblemClick}
                            sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 700, boxShadow: "none"}}
                        >
                            Cấu hình bài thi
                        </Button>
                    )}
                </Box>
            )}

            <ResponsiveTable
                columns={columns}
                data={problems}
                keyExtractor={(p) => p.code || p.id}
                emptyMessage={canManage
                    ? "Vui lòng chọn bài tập từ ngân hàng đề để thêm vào kỳ thi."
                    : "Ban tổ chức đang chuẩn bị đề thi, vui lòng quay lại sau."}
                tableMinWidth={650}
                onRowClick={(p) => {
                    if (isDisqualified || (isStudent && isUpcoming)) return;
                    onProblemClick(p);
                }}
            />

            <ContestProblemActionMenu
                anchorEl={menuAnchorEl}
                open={Boolean(menuAnchorEl)}
                onClose={handleCloseMenu}
                activeProblem={activeProblem}
                onProblemClick={onProblemClick}
                canEditContest={canEditContest}
                onDeleteProblem={onDeleteProblem}
            />
        </Card>
    );
};
