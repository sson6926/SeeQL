import {useMemo, useState} from "react";
import {useParams} from "react-router-dom";
import {useQuery} from "@tanstack/react-query";
import {Alert, Box, Card, CircularProgress, Typography} from "@mui/material";
import {AccessTimeOutlined, EmojiEventsOutlined} from "@mui/icons-material";
import dayjs from "dayjs";
import {useContestTimer} from "@hooks/contest/useContestTimer.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {CONTEST_LIVE_POLL_MS, CONTEST_STATUS, CONTEST_STATUS_META, getContestModeLabel} from "@constants/contestConstants.js";
import {getContestBySlug, getContestLeaderboard} from "@services/contestService.js";
import {getContestDetailPollInterval, isContestLeaderboardFrozen} from "@utils/contest/contestHelpers.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {ContestLeaderboard} from "@pages/contests/ContestDetailPage/components/ContestLeaderboard.jsx";

export const ContestLeaderboardPage = () => {
    const {slug} = useParams();
    const [searchTerm, setSearchTerm] = useState("");

    const {data: apiContest, isLoading, isError} = useQuery({
        queryKey: ["contest", slug],
        queryFn: () => getContestBySlug(slug),
        enabled: Boolean(slug),
        retry: false,
        refetchOnMount: "always",
        refetchInterval: (query) => getContestDetailPollInterval(query.state.data?.data)
    });

    const contest = apiContest?.data || apiContest;
    const contestSlug = contest?.slug || slug;
    const contestStatus = contest?.status;
    const isContestActive = contestStatus === CONTEST_STATUS.ONGOING || contestStatus === CONTEST_STATUS.UPCOMING;

    useDocumentTitle(contest?.title ? `Bảng xếp hạng | ${contest.title}` : "Bảng xếp hạng kỳ thi");

    const {formattedTime, effectiveStatus} = useContestTimer(contest);
    const currentStatus = effectiveStatus || contestStatus;
    const statusMeta = CONTEST_STATUS_META[currentStatus] || CONTEST_STATUS_META[CONTEST_STATUS.ENDED];

    const isUpcoming = currentStatus === CONTEST_STATUS.UPCOMING &&
        (!contest?.startTime || dayjs().isBefore(dayjs(contest.startTime)));
    const isEnded = currentStatus === CONTEST_STATUS.ENDED || currentStatus === CONTEST_STATUS.CANCELLED;

    const {data: apiLeaderboard} = useQuery({
        queryKey: ["contestLeaderboard", contestSlug, "public-view", isEnded],
        queryFn: () => getContestLeaderboard(contestSlug),
        enabled: Boolean(contestSlug && contest?.id),
        retry: false,
        refetchOnMount: "always",
        refetchInterval: isContestActive && !isEnded && !isContestLeaderboardFrozen(contest) ? CONTEST_LIVE_POLL_MS : false
    });

    const leaderboard = useMemo(() => {
        const raw = apiLeaderboard?.data || apiLeaderboard || [];
        const list = Array.isArray(raw) ? raw : [];
        if (!searchTerm.trim()) return list;
        const keyword = searchTerm.trim().toLowerCase();
        return list.filter((entry) => entry.name?.toLowerCase().includes(keyword));
    }, [apiLeaderboard, searchTerm]);

    if (isLoading) {
        return (
            <Box sx={{display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh"}}>
                <CircularProgress />
            </Box>
        );
    }

    if (isError || !contest?.id) {
        return (
            <Box sx={{maxWidth: 960, mx: "auto", py: 6}}>
                <Alert severity="error" sx={{borderRadius: 1.5}}>
                    Không tìm thấy kỳ thi hoặc đường dẫn bảng xếp hạng không hợp lệ.
                </Alert>
            </Box>
        );
    }

    return (
        <Box sx={{maxWidth: 1200, mx: "auto", pb: 6}}>
            <Card
                elevation={0}
                sx={{
                    p: {xs: 2.5, md: 3},
                    mb: 3,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", md: "center"},
                    gap: 2
                }}
            >
                <Box sx={{minWidth: 0}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 1}}>
                        <TagBadge color="default" size="small">
                            <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                                <EmojiEventsOutlined sx={{fontSize: 13}} />
                                {getContestModeLabel(contest.mode)}
                            </Box>
                        </TagBadge>
                        <TagBadge color={statusMeta.color} size="small">
                            {statusMeta.label}
                        </TagBadge>
                    </Box>
                    <Typography variant="h5" sx={{fontWeight: 800, lineHeight: 1.3}}>
                        {contest.title}
                    </Typography>
                </Box>

                <Box
                    sx={{
                        px: 2.5,
                        py: 1.5,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "divider",
                        backgroundColor: "action.hover",
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        flexShrink: 0
                    }}
                >
                    <AccessTimeOutlined color="primary" />
                    <Box>
                        <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600, display: "block"}}>
                            {statusMeta.timerLabel}
                        </Typography>
                        <Typography variant="h6" sx={{fontWeight: 800, fontFamily: "monospace", lineHeight: 1.2}}>
                            {formattedTime || "00:00:00"}
                        </Typography>
                    </Box>
                </Box>
            </Card>

            <ContestLeaderboard
                contest={contest}
                leaderboard={leaderboard}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                isUpcoming={isUpcoming}
                isEnded={isEnded}
                canManage={false}
            />
        </Box>
    );
};
