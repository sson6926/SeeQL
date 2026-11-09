import {Box, Grid, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {EmojiEventsOutlined, LocalFireDepartmentOutlined, WorkspacePremiumOutlined} from "@mui/icons-material";

const WEEK_DAYS = [
    {label: "T2", active: true},
    {label: "T3", active: true},
    {label: "T4", active: true},
    {label: "T5", active: true},
    {label: "T6", active: true},
    {label: "T7", active: false},
    {label: "CN", active: false}
];

export const StudentStreakCard = ({streak}) => {
    return (
        <Box
            sx={{
                p: 2.5,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                backgroundImage: "none",
                width: "100%"
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 2}}>
                <LocalFireDepartmentOutlined sx={{color: "warning.main", fontSize: 22}} />
                <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                    Chuỗi rèn luyện
                </Typography>
            </Box>

            <Grid container spacing={3} sx={{alignItems: "center"}}>
                <Grid size={{xs: 12, md: 3.5}}>
                    <Box sx={{display: "flex", alignItems: "baseline", gap: 1.25}}>
                        <Typography sx={{fontSize: "2.75rem", fontWeight: 900, lineHeight: 1, color: "warning.main"}}>
                            {streak.currentStreak}
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", fontWeight: 600}}>
                            ngày liên tục
                        </Typography>
                    </Box>
                    <Typography variant="caption" sx={{color: "text.secondary", mt: 0.5, display: "block"}}>
                        Duy trì thói quen giải thuật toán mỗi ngày
                    </Typography>
                </Grid>

                <Grid size={{xs: 12, md: 5}}>
                    <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 700, mb: 1, display: "block"}}>
                        TIẾN ĐỘ TUẦN NÀY
                    </Typography>
                    <Box sx={{display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1}}>
                        {WEEK_DAYS.map((day, index) => (
                            <Box
                                key={index}
                                sx={(theme) => ({
                                    flex: 1,
                                    py: 1,
                                    borderRadius: 1,
                                    border: "1px solid",
                                    borderColor: day.active ? "warning.main" : "divider",
                                    backgroundColor: day.active ? alpha(theme.palette.warning.main, 0.12) : "transparent",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    gap: 0.5
                                })}
                            >
                                <Typography variant="caption" sx={{fontSize: "0.75rem", fontWeight: 700, color: day.active ? "warning.main" : "text.secondary"}}>
                                    {day.label}
                                </Typography>
                                {day.active ? (
                                    <LocalFireDepartmentOutlined sx={{fontSize: 14, color: "warning.main"}} />
                                ) : (
                                    <Box sx={{width: 6, height: 6, borderRadius: "50%", backgroundColor: "action.disabled", my: 0.5}} />
                                )}
                            </Box>
                        ))}
                    </Box>
                </Grid>

                <Grid size={{xs: 12, md: 3.5}}>
                    <Box sx={{display: "flex", flexDirection: "column", gap: 1.25, pl: {md: 2}, borderLeft: {md: "1px solid"}, borderColor: {md: "divider"}}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1.5, p: 1.25, borderRadius: 1, backgroundColor: "action.hover"}}>
                            <EmojiEventsOutlined sx={{color: "warning.main", fontSize: 22, flexShrink: 0}} />
                            <Box>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    Kỷ lục chuỗi dài nhất
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800}}>
                                    {streak.longestStreak} ngày
                                </Typography>
                            </Box>
                        </Box>

                        <Box sx={{display: "flex", alignItems: "center", gap: 1.5, p: 1.25, borderRadius: 1, backgroundColor: "action.hover"}}>
                            <WorkspacePremiumOutlined sx={{color: "primary.main", fontSize: 22, flexShrink: 0}} />
                            <Box>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    Tổng số bài tập đã giải
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 800}}>
                                    {streak.totalSolved} bài tập
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};