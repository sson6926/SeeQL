import {useMemo, useState} from "react";
import {Alert, Box, Card, Typography} from "@mui/material";
import {AcUnit, EmojiEventsOutlined} from "@mui/icons-material";
import dayjs from "dayjs";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {CONTEST_MODE} from "@constants/contestConstants.js";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";
import {ServerPagination} from "@ui/pagination/ServerPagination.jsx";
import {ContestLeaderboardPodium} from "./ContestLeaderboardPodium.jsx";
import {ContestLeaderboardDisqualified} from "./ContestLeaderboardDisqualified.jsx";
import {ContestLeaderboardUpcoming} from "./ContestLeaderboardUpcoming.jsx";
import {useContestLeaderboardColumns} from "./useContestLeaderboardColumns.jsx";
import {ContestLeaderboardToolbar} from "./ContestLeaderboardToolbar.jsx";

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

    const allScoresZero = useMemo(() => {
        if (!Array.isArray(leaderboard) || leaderboard.length === 0) return true;
        return leaderboard.every((u) => Number(u.score || 0) === 0 && Number(u.solvedCount || 0) === 0);
    }, [leaderboard]);

    const shouldShowPodium = !isUpcoming && !allScoresZero;

    const rank1 = leaderboard.find((u) => u.rank === 1);
    const rank2 = leaderboard.find((u) => u.rank === 2);
    const rank3 = leaderboard.find((u) => u.rank === 3);
    const podiumUsers = shouldShowPodium ? [rank2, rank1, rank3].filter(Boolean) : [];

    const isIcpc = contest?.mode === CONTEST_MODE.ICPC;
    const problemLabels = useMemo(() => leaderboard[0]?.problems?.map((cell) => cell.label), [leaderboard]);
    const {columns, tableMinWidth} = useContestLeaderboardColumns({isIcpc, problemLabels, highlightTop: !allScoresZero});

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

            <ContestLeaderboardPodium podiumUsers={podiumUsers} isIcpc={isIcpc} />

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
                <ContestLeaderboardToolbar
                    contest={contest}
                    search={{value: searchTerm, onChange: onSearchChange}}
                    freeze={{isActive: isFreezeActive, showUnfrozen, onChangeUnfrozen, onToggle: onToggleFreeze, isToggling: isTogglingFreeze}}
                    canManage={canManage}
                    isEnded={isEnded}
                />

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
                            tableMinWidth={tableMinWidth}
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
