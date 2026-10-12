import {Avatar, Box, Card, Grid, InputAdornment, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography} from "@mui/material";
import {Search} from "@mui/icons-material";

const RANK_BADGES = {
    1: {color: "#eab308", label: "Quán quân", icon: "🥇"},
    2: {color: "#94a3b8", label: "Á quân", icon: "🥈"},
    3: {color: "#b45309", label: "Hạng ba", icon: "🥉"}
};

export const ContestLeaderboard = ({leaderboard, searchTerm, onSearchChange}) => {
    const rank1 = leaderboard.find((u) => u.rank === 1);
    const rank2 = leaderboard.find((u) => u.rank === 2);
    const rank3 = leaderboard.find((u) => u.rank === 3);

    const podiumUsers = [rank2, rank1, rank3].filter(Boolean);
    const problemCodes = ["A", "B", "C", "D", "E"];

    return (
        <Box>
            {podiumUsers.length > 0 && (
                <Grid container spacing={2} sx={{mb: 3, alignItems: "flex-end"}}>
                    {podiumUsers.map((user) => {
                        const badge = RANK_BADGES[user.rank] || {color: "text.secondary", label: `Hạng ${user.rank}`, icon: "🎖️"};
                        const isFirst = user.rank === 1;

                        return (
                            <Grid
                                key={user.username || user.rank}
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
                                        position: "relative",
                                        transform: {sm: isFirst ? "translateY(-6px)" : "none"},
                                        transition: "transform 0.2s ease, border-color 0.2s ease",
                                        boxShadow: isFirst ? "0 4px 16px rgba(234, 179, 8, 0.12)" : "none"
                                    }}
                                >
                                    <Typography sx={{fontSize: isFirst ? "2.25rem" : "2rem", mb: 0.5}}>
                                        {badge.icon}
                                    </Typography>
                                    <Typography variant="caption" sx={{fontWeight: 700, color: badge.color, textTransform: "uppercase"}}>
                                        {badge.label}
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{fontWeight: 800, mt: 0.5}}>
                                        {user.fullName}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 1.5}}>
                                        @{user.username}
                                    </Typography>
                                    <Box sx={{display: "flex", justifyContent: "center", gap: 3}}>
                                        <Box>
                                            <Typography variant="caption" sx={{color: "text.secondary"}}>ĐIỂM</Typography>
                                            <Typography variant="subtitle2" sx={{fontWeight: 800, color: "primary.main"}}>{user.score}</Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" sx={{color: "text.secondary"}}>GIẢI</Typography>
                                            <Typography variant="subtitle2" sx={{fontWeight: 800, color: "success.main"}}>{user.solvedCount}/5</Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" sx={{color: "text.secondary"}}>PHẠT</Typography>
                                            <Typography variant="subtitle2" sx={{fontWeight: 800}}>{user.penaltyTime}p</Typography>
                                        </Box>
                                    </Box>
                                </Card>
                            </Grid>
                        );
                    })}
                </Grid>
            )}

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
                <Box sx={{p: 2, borderBottom: "1px solid", borderColor: "divider"}}>
                    <TextField
                        size="small"
                        placeholder="Tìm kiếm thí sinh theo tên hoặc username..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search sx={{fontSize: 20, color: "text.secondary"}} />
                                    </InputAdornment>
                                )
                            }
                        }}
                        sx={{maxWidth: 400, width: "100%"}}
                    />
                </Box>

                <TableContainer>
                    <Table sx={{minWidth: 800}}>
                        <TableHead>
                            <TableRow sx={{backgroundColor: "action.hover"}}>
                                <TableCell sx={{fontWeight: 700, width: 80, textAlign: "center"}}>HẠNG</TableCell>
                                <TableCell sx={{fontWeight: 700}}>THÍ SINH</TableCell>
                                <TableCell sx={{fontWeight: 700, width: 100, textAlign: "center"}}>TỔNG ĐIỂM</TableCell>
                                <TableCell sx={{fontWeight: 700, width: 100, textAlign: "center"}}>SỐ BÀI</TableCell>
                                <TableCell sx={{fontWeight: 700, width: 110, textAlign: "center"}}>PHẠT (PHÚT)</TableCell>
                                {problemCodes.map((code) => (
                                    <TableCell key={code} sx={{fontWeight: 700, width: 80, textAlign: "center"}}>
                                        BÀI {code}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {leaderboard.map((u) => {
                                const isCurrent = Boolean(u.isCurrentStudent);
                                return (
                                    <TableRow
                                        key={u.username}
                                        hover
                                        sx={{
                                            backgroundColor: isCurrent ? "action.hover" : "inherit",
                                            "&:last-child td, &:last-child th": {border: 0}
                                        }}
                                    >
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{fontWeight: 800, color: u.rank <= 3 ? "primary.main" : "text.secondary"}}>
                                                #{u.rank}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                                                <Avatar sx={{width: 32, height: 32, fontSize: 13, bgcolor: isCurrent ? "primary.main" : "divider"}}>
                                                    {u.fullName.charAt(0)}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" sx={{fontWeight: 700, color: isCurrent ? "primary.main" : "text.primary"}}>
                                                        {u.fullName}
                                                    </Typography>
                                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                        @{u.username}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{fontWeight: 800, color: "primary.main"}}>
                                                {u.score}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{fontWeight: 700, color: "success.main"}}>
                                                {u.solvedCount}/5
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                                {u.penaltyTime}
                                            </Typography>
                                        </TableCell>
                                        {problemCodes.map((code) => {
                                            const pScore = u.problemScores?.[code];
                                            const isAccepted = pScore?.status === "ACCEPTED";
                                            const isAttempted = pScore?.status === "ATTEMPTED";

                                            return (
                                                <TableCell key={code} sx={{textAlign: "center", p: 1}}>
                                                    {isAccepted ? (
                                                        <Box sx={{borderRadius: 1, p: 0.5, bgcolor: "rgba(34, 197, 94, 0.12)"}}>
                                                            <Typography variant="caption" sx={{fontWeight: 700, color: "success.main", display: "block"}}>
                                                                +{pScore.attempts}
                                                            </Typography>
                                                            <Typography variant="caption" sx={{fontSize: 10, color: "text.secondary"}}>
                                                                {pScore.time}p
                                                            </Typography>
                                                        </Box>
                                                    ) : isAttempted ? (
                                                        <Box sx={{borderRadius: 1, p: 0.5, bgcolor: "rgba(239, 68, 68, 0.12)"}}>
                                                            <Typography variant="caption" sx={{fontWeight: 700, color: "error.main", display: "block"}}>
                                                                -{pScore.attempts}
                                                            </Typography>
                                                        </Box>
                                                    ) : (
                                                        <Typography variant="caption" sx={{color: "text.disabled"}}>
                                                            —
                                                        </Typography>
                                                    )}
                                                </TableCell>
                                            );
                                        })}
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>
        </Box>
    );
};
