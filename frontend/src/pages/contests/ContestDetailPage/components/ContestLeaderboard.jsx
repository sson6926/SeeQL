import {Avatar, Box, Card, Grid, InputAdornment, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography} from "@mui/material";
import {EmojiEventsOutlined, HourglassEmptyOutlined, Search} from "@mui/icons-material";

const RANK_BADGES = {
    1: {color: "#eab308", label: "Quán quân", icon: "🥇"},
    2: {color: "#94a3b8", label: "Á quân", icon: "🥈"},
    3: {color: "#b45309", label: "Hạng ba", icon: "🥉"}
};

export const ContestLeaderboard = ({leaderboard = [], searchTerm = "", onSearchChange, isUpcoming = false}) => {
    if (isUpcoming) {
        return (
            <Card
                elevation={0}
                sx={{
                    p: 6,
                    textAlign: "center",
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <HourglassEmptyOutlined sx={{fontSize: 48, color: "text.secondary", mb: 1.5}} />
                <Typography variant="h6" sx={{fontWeight: 800, mb: 0.5}}>
                    Kỳ thi chưa bắt đầu
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", maxWidth: 450, mx: "auto"}}>
                    Bảng xếp hạng sẽ tự động hiển thị và cập nhật kết quả điểm số ngay sau khi kỳ thi chính thức bắt đầu.
                </Typography>
            </Card>
        );
    }

    const rank1 = leaderboard.find((u) => u.rank === 1);
    const rank2 = leaderboard.find((u) => u.rank === 2);
    const rank3 = leaderboard.find((u) => u.rank === 3);
    const podiumUsers = [rank2, rank1, rank3].filter(Boolean);

    return (
        <Box>
            {podiumUsers.length > 0 && (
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
                                    <Typography variant="caption" sx={{fontWeight: 700, color: badge.color, textTransform: "uppercase"}}>
                                        {badge.label}
                                    </Typography>
                                    <Typography variant="subtitle1" sx={{fontWeight: 800, mt: 0.5}}>
                                        {user.name || "Thí sinh"}
                                    </Typography>
                                    <Box sx={{display: "flex", justifyContent: "center", gap: 3, mt: 1.5}}>
                                        <Box>
                                            <Typography variant="caption" sx={{color: "text.secondary"}}>ĐIỂM SỐ</Typography>
                                            <Typography variant="subtitle2" sx={{fontWeight: 800, color: "primary.main"}}>{user.score}</Typography>
                                        </Box>
                                        <Box>
                                            <Typography variant="caption" sx={{color: "text.secondary"}}>BÀI ĐÃ GIẢI</Typography>
                                            <Typography variant="subtitle2" sx={{fontWeight: 800, color: "success.main"}}>{user.solvedCount}</Typography>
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
                        placeholder="Tìm kiếm thí sinh theo tên..."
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
                        sx={{maxWidth: 380, width: "100%"}}
                    />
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
                    <TableContainer>
                        <Table sx={{minWidth: 600}}>
                            <TableHead>
                                <TableRow sx={{backgroundColor: "action.hover"}}>
                                    <TableCell sx={{fontWeight: 700, width: 90, textAlign: "center"}}>HẠNG</TableCell>
                                    <TableCell sx={{fontWeight: 700}}>THÍ SINH</TableCell>
                                    <TableCell sx={{fontWeight: 700, width: 140, textAlign: "center"}}>TỔNG ĐIỂM</TableCell>
                                    <TableCell sx={{fontWeight: 700, width: 140, textAlign: "center"}}>SỐ BÀI ĐÃ GIẢI</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {leaderboard.map((u) => (
                                    <TableRow
                                        key={u.userId || u.rank}
                                        hover
                                        sx={{"&:last-child td, &:last-child th": {border: 0}}}
                                    >
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{fontWeight: 800, color: u.rank <= 3 ? "primary.main" : "text.secondary"}}>
                                                #{u.rank}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                                                <Avatar sx={{width: 32, height: 32, fontSize: 13, bgcolor: "divider", color: "text.primary"}}>
                                                    {u.name ? u.name.charAt(0).toUpperCase() : "U"}
                                                </Avatar>
                                                <Typography variant="body2" sx={{fontWeight: 700}}>
                                                    {u.name || "Thí sinh ẩn danh"}
                                                </Typography>
                                            </Box>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{fontWeight: 800, color: "primary.main"}}>
                                                {u.score}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{textAlign: "center"}}>
                                            <Typography variant="body2" sx={{fontWeight: 700, color: "success.main"}}>
                                                {u.solvedCount} bài
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Card>
        </Box>
    );
};
