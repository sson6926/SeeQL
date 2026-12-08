import {useMemo, useState} from "react";
import {
    Alert,
    Avatar,
    Box,
    Button,
    Card,
    InputAdornment,
    TextField,
    Typography
} from "@mui/material";
import {AcUnit, EmojiEventsOutlined, SearchOutlined, ShareOutlined} from "@mui/icons-material";
import dayjs from "dayjs";
import {useSnackbar} from "notistack";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";
import {ServerPagination} from "@ui/pagination/ServerPagination.jsx";
import {ContestLeaderboardPodium} from "./ContestLeaderboardPodium.jsx";
import {ContestLeaderboardDisqualified} from "./ContestLeaderboardDisqualified.jsx";
import {ContestLeaderboardUpcoming} from "./ContestLeaderboardUpcoming.jsx";

export const ContestLeaderboard = ({
    contest,
    leaderboard = [],
    disqualifiedList = [],
    searchTerm = "",
    onSearchChange,
    isUpcoming = false,
    isEnded = false,
    canManage = false,
    showUnfrozen = false,
    onChangeUnfrozen,
    onToggleFreeze,
    isTogglingFreeze = false
}) => {
    const {enqueueSnackbar} = useSnackbar();
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(20);

    const isFreezeActive = Boolean(
        contest?.freezeTime &&
        !dayjs().isBefore(dayjs(contest.freezeTime)) &&
        !isEnded &&
        contest?.status !== "ENDED" &&
        contest?.status !== "CANCELLED"
    );

    const safePage = page * rowsPerPage >= leaderboard.length ? 0 : page;
    const paginatedLeaderboard = useMemo(() => {
        const start = safePage * rowsPerPage;
        return leaderboard.slice(start, start + rowsPerPage);
    }, [leaderboard, safePage, rowsPerPage]);

    const handleShareLeaderboard = async () => {
        const target = contest?.slug || contest?.id;
        const shareUrl = target
            ? `${window.location.origin}/contests/${target}/leaderboard`
            : `${window.location.origin}${window.location.pathname}/leaderboard`;
        try {
            await navigator.clipboard.writeText(shareUrl);
            enqueueSnackbar("Đã sao chép liên kết bảng xếp hạng!", {variant: "success"});
        } catch {
            enqueueSnackbar("Không thể sao chép liên kết.", {variant: "error"});
        }
    };

    const allScoresZero = useMemo(() => {
        if (!Array.isArray(leaderboard) || leaderboard.length === 0) return true;
        return leaderboard.every((u) => Number(u.score || 0) === 0 && Number(u.solvedCount || 0) === 0);
    }, [leaderboard]);

    const shouldShowPodium = !isUpcoming && !allScoresZero;

    const rank1 = leaderboard.find((u) => u.rank === 1);
    const rank2 = leaderboard.find((u) => u.rank === 2);
    const rank3 = leaderboard.find((u) => u.rank === 3);
    const podiumUsers = shouldShowPodium ? [rank2, rank1, rank3].filter(Boolean) : [];

    const columns = useMemo(() => [
        {
            id: "rank",
            label: "Hạng",
            align: "center",
            sortable: false,
            minWidth: 80,
            render: (u) => (
                <Typography variant="body2" sx={{fontWeight: 800, color: u.rank <= 3 && !allScoresZero ? "primary.main" : "text.secondary"}}>
                    #{u.rank}
                </Typography>
            )
        },
        {
            id: "name",
            label: "Thí sinh",
            sortable: false,
            render: (u) => (
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <Avatar sx={{width: 32, height: 32, fontSize: 13, bgcolor: "divider", color: "text.primary"}}>
                        {u.name ? u.name.charAt(0).toUpperCase() : "U"}
                    </Avatar>
                    <Typography variant="body2" sx={{fontWeight: 700}}>
                        {u.name || "Thí sinh ẩn danh"}
                    </Typography>
                </Box>
            )
        },
        {
            id: "score",
            label: "Tổng điểm",
            align: "center",
            sortable: false,
            minWidth: 120,
            render: (u) => (
                <Typography variant="body2" sx={{fontWeight: 800, color: "primary.main"}}>
                    {u.score}
                </Typography>
            )
        },
        {
            id: "solvedCount",
            label: "Số bài đã giải",
            align: "center",
            sortable: false,
            minWidth: 120,
            render: (u) => (
                <Typography variant="body2" sx={{fontWeight: 700, color: "success.main"}}>
                    {u.solvedCount} bài
                </Typography>
            )
        }
    ], [allScoresZero]);

    if (isUpcoming) {
        return <ContestLeaderboardUpcoming />;
    }

    return (
        <Box>
            {isFreezeActive && (
                <Alert severity="info" icon={<AcUnit />} sx={{mb: 2.5, borderRadius: 1.5, fontWeight: 600}}>
                    {canManage && showUnfrozen
                        ? `Bảng xếp hạng đang đóng băng từ ${formatDateTime(contest?.freezeTime)}. Bạn đang xem bảng cập nhật thực tế sau đóng băng.`
                        : `Bảng xếp hạng đã đóng băng từ ${formatDateTime(contest?.freezeTime)}. Kết quả hiển thị tính đến trước thời điểm đóng băng.`}
                </Alert>
            )}

            <ContestLeaderboardPodium podiumUsers={podiumUsers} />

            <Card
                elevation={0}
                sx={{
                    mb: 3,
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    overflow: "hidden"
                }}
            >
                <Box sx={{p: 2, borderBottom: "1px solid", borderColor: "divider", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5}}>
                    <TextField
                        size="small"
                        placeholder="Tìm kiếm thí sinh theo tên..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                                    </InputAdornment>
                                )
                            }
                        }}
                        sx={{maxWidth: 360, width: "100%"}}
                    />

                    <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                        <Button
                            variant="outlined"
                            color="primary"
                            size="small"
                            startIcon={<ShareOutlined sx={{fontSize: 16}} />}
                            onClick={handleShareLeaderboard}
                            sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                        >
                            Chia sẻ BXH
                        </Button>
                        {canManage && isFreezeActive && (
                            <>
                                <Button
                                    variant={!showUnfrozen ? "contained" : "outlined"}
                                    color="info"
                                    size="small"
                                    onClick={() => onChangeUnfrozen?.(false)}
                                    sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                                >
                                    Bảng đóng băng
                                </Button>
                                <Button
                                    variant={showUnfrozen ? "contained" : "outlined"}
                                    color="primary"
                                    size="small"
                                    onClick={() => onChangeUnfrozen?.(true)}
                                    sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                                >
                                    Bảng thực tế
                                </Button>
                            </>
                        )}
                        {canManage && !isEnded && onToggleFreeze && (
                            <Button
                                variant={isFreezeActive ? "contained" : "outlined"}
                                color={isFreezeActive ? "warning" : "info"}
                                size="small"
                                disabled={isTogglingFreeze}
                                startIcon={<AcUnit sx={{fontSize: 16}} />}
                                onClick={() => onToggleFreeze(!isFreezeActive)}
                                sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                            >
                                {isFreezeActive ? "Mở đóng băng" : "Đóng băng BXH"}
                            </Button>
                        )}
                    </Box>
                </Box>

                {leaderboard.length === 0 ? (
                    <Box sx={{p: 6, textAlign: "center"}}>
                        <EmojiEventsOutlined sx={{fontSize: 48, color: "text.disabled", mb: 1.5}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                            Chưa có dữ liệu bảng xếp hạng
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            Chưa có thí sinh nào nộp bài giải trong kỳ thi này.
                        </Typography>
                    </Box>
                ) : (
                    <>
                        <ResponsiveTable
                            columns={columns}
                            data={paginatedLeaderboard}
                            keyExtractor={(u) => u.userId || u.rank}
                            tableMinWidth={550}
                        />
                        <Box sx={{px: 2, pb: 1.5}}>
                            <ServerPagination
                                page={safePage}
                                pageSize={rowsPerPage}
                                rowCount={leaderboard.length}
                                onPageChange={setPage}
                                onPageSizeChange={(newSize) => {
                                    setRowsPerPage(newSize);
                                    setPage(0);
                                }}
                            />
                        </Box>
                    </>
                )}
            </Card>

            <ContestLeaderboardDisqualified
                disqualifiedList={disqualifiedList}
                leaderboard={leaderboard}
            />
        </Box>
    );
};
