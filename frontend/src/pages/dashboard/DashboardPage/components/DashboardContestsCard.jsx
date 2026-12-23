import {useNavigate} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {AccessTimeOutlined, ChevronRight, EmojiEventsOutlined, PeopleOutlineOutlined} from "@mui/icons-material";
import {
    CONTEST_STATUS_HAPPENING,
    DASHBOARD_CONTEST_PATHS,
    DASHBOARD_LIST_MAX_HEIGHT,
    DASHBOARD_MESSAGES,
    DASHBOARD_ROLES
} from "@constants/dashboardConstants.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";

export const DashboardContestsCard = ({contests, role}) => {
    const navigate = useNavigate();
    const contestsPath = DASHBOARD_CONTEST_PATHS[role];
    const isStudent = role === DASHBOARD_ROLES.STUDENT;

    return (
        <DashboardCard
            icon={<EmojiEventsOutlined sx={{color: "warning.main", fontSize: 22}} />}
            title="Kỳ thi đang và sắp diễn ra"
            viewAllPath={contestsPath}
        >
            {contests === null && <CardEmptyState isError />}
            {contests?.length === 0 && <CardEmptyState message={DASHBOARD_MESSAGES.NO_CONTESTS} />}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.25,
                    maxHeight: DASHBOARD_LIST_MAX_HEIGHT,
                    overflowY: "auto",
                    pr: 0.5
                }}
            >
                {contests?.map((contest) => {
                    const isHappening = contest.status === CONTEST_STATUS_HAPPENING;
                    const timeColor = isHappening ? "success.main" : "text.secondary";
                    const happeningLabel = isStudent ? "Vào thi" : "Giám sát";

                    return (
                        <Box
                            key={contest.id}
                            sx={{
                                p: 1.5,
                                borderRadius: 1,
                                border: "1px solid",
                                borderColor: isHappening ? "success.main" : "divider",
                                display: "flex",
                                flexDirection: {xs: "column", sm: "row"},
                                justifyContent: "space-between",
                                alignItems: {xs: "flex-start", sm: "center"},
                                gap: 1.5,
                                flexShrink: 0
                            }}
                        >
                            <Box sx={{minWidth: 0, flex: 1, width: "100%"}}>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 0.5, flexWrap: "wrap"}}>
                                    <TagBadge color={isHappening ? "success" : "info"} size="small">
                                        {contest.statusLabel}
                                    </TagBadge>
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                        {contest.duration}
                                    </Typography>
                                </Box>
                                <Typography variant="body2" sx={{fontWeight: 700, mb: 0.5}} noWrap>
                                    {contest.title}
                                </Typography>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap"}}>
                                    <Typography variant="caption" sx={{display: "flex", alignItems: "center", gap: 0.5, color: timeColor, fontWeight: isHappening ? 600 : 400}}>
                                        <AccessTimeOutlined sx={{fontSize: "0.95rem"}} />
                                        {contest.timeInfo}
                                    </Typography>
                                    <Typography variant="caption" sx={{display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary"}}>
                                        <PeopleOutlineOutlined sx={{fontSize: "0.95rem"}} />
                                        {contest.participantsCount} thí sinh
                                    </Typography>
                                </Box>
                            </Box>
                            <Button
                                size="small"
                                variant={isHappening ? "contained" : "outlined"}
                                color={isHappening ? "primary" : "inherit"}
                                endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                                onClick={() => navigate(`${contestsPath}/${contest.slug}`)}
                                sx={{
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    boxShadow: "none",
                                    py: 0.5,
                                    px: 1.5,
                                    whiteSpace: "nowrap",
                                    flexShrink: 0,
                                    alignSelf: {xs: "flex-end", sm: "center"}
                                }}
                            >
                                {isHappening ? happeningLabel : "Chi tiết"}
                            </Button>
                        </Box>
                    );
                })}
            </Box>
        </DashboardCard>
    );
};