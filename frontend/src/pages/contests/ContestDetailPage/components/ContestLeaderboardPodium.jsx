import {Box, Card, Grid, Typography} from "@mui/material";

const RANK_BADGES = {
    1: {color: "#eab308", label: "Quán quân", icon: "🥇"},
    2: {color: "#94a3b8", label: "Á quân", icon: "🥈"},
    3: {color: "#b45309", label: "Hạng ba", icon: "🥉"}
};

export const ContestLeaderboardPodium = ({podiumUsers = [], isIcpc = false}) => {
    if (!podiumUsers || podiumUsers.length === 0) return null;

    return (
        <Grid container spacing={2} sx={{mb: 3, alignItems: "flex-end"}}>
            {podiumUsers.map((user) => {
                const badge = RANK_BADGES[user.rank] || {color: "text.secondary", label: `Hạng ${user.rank}`, icon: "🎖️"};
                const isFirst = user.rank === 1;

                return (
                    <Grid
                        key={user.userId || user.rank}
                        size={{xs: 12, sm: 4}}
                        sx={{
                            order: {
                                xs: user.rank === 1 ? 1 : (user.rank === 2 ? 2 : 3),
                                sm: user.rank === 2 ? 1 : (user.rank === 1 ? 2 : 3)
                            }
                        }}
                    >
                        <Card
                            elevation={0}
                            sx={{
                                p: 2.5,
                                borderRadius: 1.5,
                                border: "1px solid",
                                borderColor: isFirst ? "#eab308" : "divider",
                                backgroundColor: "background.paper",
                                textAlign: "center",
                                transform: {sm: isFirst ? "translateY(-6px)" : "none"},
                                boxShadow: isFirst ? "0 4px 16px rgba(234, 179, 8, 0.12)" : "none"
                            }}
                        >
                            <Typography sx={{fontSize: isFirst ? "2.25rem" : "2rem", mb: 0.5}}>
                                {badge.icon}
                            </Typography>
                            <Typography variant="caption" sx={{fontWeight: 700, color: badge.color}}>
                                {badge.label}
                            </Typography>
                            <Typography variant="subtitle1" sx={{fontWeight: 800, mt: 0.5}}>
                                {user.name || "Thí sinh"}
                            </Typography>
                            <Box sx={{display: "flex", justifyContent: "center", gap: 3, mt: 1.5}}>
                                {!isIcpc && (
                                    <Box>
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>Điểm số</Typography>
                                        <Typography variant="subtitle2" sx={{fontWeight: 800, color: "primary.main"}}>{user.score}</Typography>
                                    </Box>
                                )}
                                <Box>
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>Bài đã giải</Typography>
                                    <Typography variant="subtitle2" sx={{fontWeight: 800, color: "success.main"}}>{user.solvedCount}</Typography>
                                </Box>
                                {isIcpc && (
                                    <Box>
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>Thời gian phạt</Typography>
                                        <Typography variant="subtitle2" sx={{fontWeight: 800}}>{user.penaltyMinutes} phút</Typography>
                                    </Box>
                                )}
                            </Box>
                        </Card>
                    </Grid>
                );
            })}
        </Grid>
    );
};
