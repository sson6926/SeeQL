import {useNavigate} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {AccessTimeOutlined, ChevronRight, EmojiEventsOutlined, PeopleOutlineOutlined} from "@mui/icons-material";
import {STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {TagBadge} from "@ui/badge/TagBadge.jsx";

export const DashboardContestsCard = ({
    contests = [],
    role = "student",
    title = "Kỳ thi đang và sắp diễn ra"
}) => {
    const navigate = useNavigate();
    const isTeacher = role === "teacher";
    const isStudent = role === "student";

    const allContestsPath = isTeacher ? TEACHER_PATHS.CONTESTS : STUDENT_PATHS.CONTESTS;
    const displayContests = contests.slice(0, 6);

    const handleActionClick = (contestId, isHappening) => {
        if (isTeacher) {
            navigate(`${TEACHER_PATHS.CONTESTS}/${contestId}`);
        } else if (isStudent && isHappening) {
            navigate(`${STUDENT_PATHS.CONTESTS}/${contestId}`);
        } else {
            navigate(`${STUDENT_PATHS.CONTESTS}/${contestId}`);
        }
    };

    return (
        <Box
            sx={{
                p: {xs: 2, sm: 2.5},
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                backgroundImage: "none",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 2
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", lg: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", lg: "center"},
                    gap: 1
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <EmojiEventsOutlined sx={{color: "warning.main", fontSize: 22, flexShrink: 0}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700, whiteSpace: "nowrap"}}>
                        {title}
                    </Typography>
                </Box>
                <Button
                    size="small"
                    onClick={() => navigate(allContestsPath)}
                    endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.8125rem",
                        color: "primary.main",
                        p: 0,
                        minWidth: "auto",
                        whiteSpace: "nowrap",
                        "&:hover": {backgroundColor: "transparent", color: "primary.light"}
                    }}
                >
                    Xem tất cả
                </Button>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.25,
                    maxHeight: 250,
                    overflowY: "auto",
                    pr: 0.5,
                    "&::-webkit-scrollbar": {width: 4},
                    "&::-webkit-scrollbar-track": {backgroundColor: "transparent"},
                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "rgba(148, 163, 184, 0.3)",
                        borderRadius: 99,
                        "&:hover": {backgroundColor: "rgba(148, 163, 184, 0.6)"}
                    }
                }}
            >
                {displayContests.map((contest) => {
                    const isHappening = contest.status === "HAPPENING";
                    const actionLabel = isHappening ? (isTeacher ? "Giám sát" : "Vào thi") : "Chi tiết";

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
                            <Box sx={{minWidth: 0, flex: 1, width: "100%", pr: {sm: 2}}}>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 0.5, flexWrap: "wrap"}}>
                                    <TagBadge color={isHappening ? "success" : "info"} size="small" sx={{whiteSpace: "nowrap"}}>
                                        {isHappening ? "Đang diễn ra" : "Sắp diễn ra"}
                                    </TagBadge>
                                    <Typography variant="caption" sx={{color: "text.secondary", whiteSpace: "nowrap"}}>
                                        {contest.duration}
                                    </Typography>
                                </Box>

                                <Typography variant="body2" sx={{fontWeight: 700, mb: 0.5}} noWrap>
                                    {contest.title}
                                </Typography>

                                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap"}}>
                                    <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                                        <AccessTimeOutlined sx={{fontSize: "0.95rem", color: isHappening ? "success.main" : "text.secondary"}} />
                                        <Typography variant="caption" sx={{color: isHappening ? "success.main" : "text.secondary", fontWeight: isHappening ? 600 : 400, whiteSpace: "nowrap"}}>
                                            {contest.timeInfo || contest.startTime || contest.endTime}
                                        </Typography>
                                    </Box>
                                    <Box sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                                        <PeopleOutlineOutlined sx={{fontSize: "0.95rem", color: "text.secondary"}} />
                                        <Typography variant="caption" sx={{color: "text.secondary", whiteSpace: "nowrap"}}>
                                            {contest.participantsCount || contest.totalStudents} thí sinh
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>

                            <Button
                                size="small"
                                variant={isHappening ? "contained" : "outlined"}
                                color={isHappening ? "primary" : "inherit"}
                                endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                                onClick={() => handleActionClick(contest.id, isHappening)}
                                sx={{
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    boxShadow: "none",
                                    py: 0.5,
                                    px: 1.5,
                                    fontSize: "0.8125rem",
                                    whiteSpace: "nowrap",
                                    flexShrink: 0,
                                    alignSelf: {xs: "flex-end", sm: "center"},
                                    ml: {sm: 1}
                                }}
                            >
                                {actionLabel}
                            </Button>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};