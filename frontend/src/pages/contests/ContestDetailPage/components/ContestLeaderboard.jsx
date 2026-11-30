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
    canManage = false
}) => {
    const {enqueueSnackbar} = useSnackbar();
    const [previewFrozen, setPreviewFrozen] = useState(false);

    const isFreezeActive = Boolean(
        contest?.freezeTime &&
        dayjs().isAfter(dayjs(contest.freezeTime)) &&
        contest?.status !== "FINISHED"
    );
    const isFrozenBannerVisible = isFreezeActive || (canManage && previewFrozen);

    const handleShareLeaderboard = async () => {
        const target = contest?.slug || contest?.id;
        const shareUrl = target
            ? `${window.location.origin}/contests/${target}?tab=leaderboard`
            : `${window.location.origin}${window.location.pathname}?tab=leaderboard`;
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
            {isFrozenBannerVisible && (
                <Alert severity="info" icon={<AcUnit />} sx={{mb: 2.5, borderRadius: 1.5, fontWeight: 600}}>
                    {canManage && isFreezeActive && !previewFrozen
                        ? `Bảng xếp hạng đang trong thời gian đóng băng từ ${formatDateTime(contest?.freezeTime)}. Với quyền quản trị hoặc chủ kỳ thi, bạn vẫn xem được kết quả cập nhật liên tục từ đầu đến cuối.`
                        : `Bảng xếp hạng đã đóng băng${contest?.freezeTime ? ` từ ${formatDateTime(contest.freezeTime)}` : ""}. Người xem thông thường chỉ thấy kết quả trước thời điểm đóng băng.`}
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
                        {contest?.visibility === "PUBLIC" && (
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
                        )}
                        {canManage && (
                            <Button
                                variant={previewFrozen ? "contained" : "outlined"}
                                color={previewFrozen ? "info" : "inherit"}
                                size="small"
                                startIcon={<AcUnit sx={{fontSize: 16}} />}
                                onClick={() => setPreviewFrozen((prev) => !prev)}
                                sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", borderRadius: 1, px: 1.5, py: 0.5}}
                            >
                                {previewFrozen ? "Đang xem chế độ đóng băng" : "Xem chế độ đóng băng"}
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
                    <ResponsiveTable
                        columns={columns}
                        data={leaderboard}
                        keyExtractor={(u) => u.userId || u.rank}
                        tableMinWidth={550}
                    />
                )}
            </Card>

            <ContestLeaderboardDisqualified
                disqualifiedList={disqualifiedList}
                leaderboard={leaderboard}
            />
        </Box>
    );
};
