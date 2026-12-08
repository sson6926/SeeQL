import {Box, Grid, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {EmojiEventsOutlined, LocalFireDepartmentOutlined, WorkspacePremiumOutlined} from "@mui/icons-material";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {StatTile} from "@ui/card/StatTile.jsx";

export const StudentStreakCard = ({streak}) => (
    <DashboardCard
        icon={<LocalFireDepartmentOutlined sx={{color: "warning.main", fontSize: 22}} />}
        title="Chuỗi rèn luyện"
    >
        {!streak && <CardEmptyState isError />}
        {streak && (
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
                        Duy trì thói quen giải bài mỗi ngày
                    </Typography>
                </Grid>

                <Grid size={{xs: 12, md: 5}}>
                    <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 700, mb: 1, display: "block"}}>
                        Tiến độ tuần này
                    </Typography>
                    <Box sx={{display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 1}}>
                        {streak.weekDays.map((day) => (
                            <Box
                                key={day.label}
                                sx={(theme) => ({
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
                                <Typography variant="caption" sx={{fontWeight: 700, color: day.active ? "warning.main" : "text.secondary"}}>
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

                <Grid
                    size={{xs: 12, md: 3.5}}
                    sx={{display: "flex", flexDirection: "column", gap: 1.25, pl: {md: 2}, borderLeft: {md: "1px solid"}, borderColor: {md: "divider"}}}
                >
                    <StatTile
                        icon={<EmojiEventsOutlined sx={{color: "warning.main", fontSize: 22}} />}
                        label="Kỷ lục chuỗi dài nhất"
                        value={`${streak.longestStreak} ngày`}
                    />
                    <StatTile
                        icon={<WorkspacePremiumOutlined sx={{color: "primary.main", fontSize: 22}} />}
                        label="Tổng số bài tập đã giải"
                        value={`${streak.totalSolved} bài tập`}
                    />
                </Grid>
            </Grid>
        )}
    </DashboardCard>
);