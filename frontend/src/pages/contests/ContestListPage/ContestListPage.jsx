import {useMemo, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {Box, Button, Card, Chip, Grid, InputAdornment, Tab, Tabs, TextField, Typography} from "@mui/material";
import {AccessTime, BlockOutlined, LockOutlined, PeopleOutlined, PlayArrow, PublicOutlined, Search, VisibilityOutlined} from "@mui/icons-material";
import {useAuth} from "@hooks/auth/useAuth.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {getProblemRoutePrefix} from "@utils/problem/problemHelpers.js";
import {MOCK_CONTESTS} from "../mockContestData.js";

const STATUS_CONFIGS = {
    ONGOING: {label: "ĐANG DIỄN RA", color: "success", cta: "Vào thi đấu ngay", icon: <PlayArrow />},
    UPCOMING: {label: "SẮP DIỄN RA", color: "info", cta: "Xem thông tin & Đăng ký", icon: <AccessTime />},
    FINISHED: {label: "ĐÃ KẾT THÚC", color: "default", cta: "Xem bảng xếp hạng", icon: <VisibilityOutlined />},
    CANCELLED: {label: "ĐÃ HỦY", color: "error", cta: "Kỳ thi đã bị hủy", icon: <BlockOutlined />}
};

export const ContestListPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const {hasRole} = useAuth();

    const isAdmin = hasRole(USER_ROLES.ADMIN);
    const isTeacher = hasRole(USER_ROLES.TEACHER);
    const isStudent = location.pathname.startsWith("/student") || (!isAdmin && !isTeacher);

    const [statusFilter, setStatusFilter] = useState("ALL");
    const [searchTerm, setSearchTerm] = useState("");

    const statusCounts = useMemo(() => {
        const counts = {ALL: MOCK_CONTESTS.length, ONGOING: 0, UPCOMING: 0, FINISHED: 0, CANCELLED: 0};
        MOCK_CONTESTS.forEach((c) => {
            if (counts[c.status] !== undefined) {
                counts[c.status] += 1;
            }
        });
        return counts;
    }, []);

    const filteredContests = useMemo(() => {
        return MOCK_CONTESTS.filter((c) => {
            const matchStatus = statusFilter === "ALL" || c.status === statusFilter;
            const matchSearch = !searchTerm.trim() ||
                c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchStatus && matchSearch;
        });
    }, [searchTerm, statusFilter]);

    const handleNavigateDetail = (contestId) => {
        const prefix = getProblemRoutePrefix(location.pathname);
        navigate(`${prefix}/contests/${contestId}`);
    };

    return (
        <Box sx={{pb: 6}}>
            <Box sx={{mb: 3}}>
                <Typography variant="h5" sx={{fontWeight: 800, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                    Danh sách kỳ thi & Đấu trường SQL
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                    Tham gia các cuộc thi lập trình SQL trực tiếp, thi kết thúc học phần và nâng cao thứ hạng trên bảng tổng sắp.
                </Typography>
            </Box>

            <Card
                elevation={0}
                sx={{
                    p: 2,
                    mb: 3,
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    display: "flex",
                    flexDirection: {xs: "column", md: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "stretch", md: "center"},
                    gap: 2
                }}
            >
                <Tabs
                    value={statusFilter}
                    onChange={(_e, val) => setStatusFilter(val)}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 700,
                            minHeight: 40,
                            fontSize: "0.875rem"
                        }
                    }}
                >
                    <Tab label={`Tất cả (${statusCounts.ALL})`} value="ALL" />
                    <Tab label={`Đang diễn ra (${statusCounts.ONGOING})`} value="ONGOING" />
                    <Tab label={`Sắp diễn ra (${statusCounts.UPCOMING})`} value="UPCOMING" />
                    <Tab label={`Đã kết thúc (${statusCounts.FINISHED})`} value="FINISHED" />
                    <Tab
                        label={`Đã hủy (${statusCounts.CANCELLED})`}
                        value="CANCELLED"
                        sx={{
                            color: statusFilter === "CANCELLED" ? "error.main" : "text.secondary",
                            "&.Mui-selected": {color: "error.main"}
                        }}
                    />
                </Tabs>

                <TextField
                    size="small"
                    placeholder="Tìm kiếm kỳ thi..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search sx={{fontSize: 20, color: "text.secondary"}} />
                                </InputAdornment>
                            )
                        }
                    }}
                    sx={{maxWidth: {xs: "100%", md: 320}}}
                />
            </Card>

            <Grid container spacing={3}>
                {filteredContests.map((contest) => {
                    const statusCfg = STATUS_CONFIGS[contest.status] || STATUS_CONFIGS.ONGOING;
                    const isOngoing = contest.status === "ONGOING";
                    const isCancelled = contest.status === "CANCELLED";
                    const isAssigned = contest.participationType === "ASSIGNED";

                    const ctaText = isCancelled
                        ? "Kỳ thi đã bị hủy"
                        : isOngoing
                            ? (isAssigned ? "Vào phòng thi kín" : "Vào thi đấu ngay")
                            : statusCfg.cta;

                    return (
                        <Grid key={contest.id} size={{xs: 12, md: 6, lg: 4}}>
                            <Card
                                elevation={0}
                                sx={{
                                    p: 2.5,
                                    height: "100%",
                                    display: "flex",
                                    flexDirection: "column",
                                    borderRadius: 1.5,
                                    border: "1px solid",
                                    borderColor: isCancelled ? "error.main" : "divider",
                                    backgroundColor: "background.paper",
                                    transition: "border-color 0.2s ease, transform 0.2s ease",
                                    "&:hover": {borderColor: isCancelled ? "error.main" : "primary.main", transform: isCancelled ? "none" : "translateY(-2px)"}
                                }}
                            >
                                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5, gap: 1, flexWrap: "wrap"}}>
                                    <Box sx={{display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center"}}>
                                        <Chip
                                            label={statusCfg.label}
                                            color={statusCfg.color}
                                            size="small"
                                            sx={{fontWeight: 700, fontSize: "0.75rem", borderRadius: 1}}
                                        />
                                        <Chip
                                            size="small"
                                            variant="outlined"
                                            color={isAssigned ? "warning" : "default"}
                                            icon={isAssigned ? <LockOutlined sx={{fontSize: 14}} /> : <PublicOutlined sx={{fontSize: 14}} />}
                                            label={isAssigned ? "Kỳ thi kín" : "Tham gia tự do"}
                                            sx={{fontSize: "0.75rem", borderRadius: 1, fontWeight: 600}}
                                        />
                                    </Box>
                                    <Box sx={{display: "flex", alignItems: "center", gap: 0.5, color: "text.secondary"}}>
                                        <PeopleOutlined sx={{fontSize: 16}} />
                                        <Typography variant="caption">{contest.totalParticipants} thí sinh</Typography>
                                    </Box>
                                </Box>

                                <Typography variant="h6" sx={{fontWeight: 800, fontSize: "1.125rem", mb: 1, wordBreak: "break-word"}}>
                                    {contest.title}
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        color: "text.secondary",
                                        mb: 2.5,
                                        flex: 1,
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                        overflow: "hidden"
                                    }}
                                >
                                    {contest.description}
                                </Typography>

                                <Box sx={{display: "flex", justifyContent: "space-between", mb: 2.5, p: 1.5, bgcolor: "action.hover", borderRadius: 1}}>
                                    <Box>
                                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời lượng</Typography>
                                        <Typography variant="body2" sx={{fontWeight: 700}}>{contest.durationMinutes} phút</Typography>
                                    </Box>
                                    <Box sx={{textAlign: "center"}}>
                                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Số bài thi</Typography>
                                        <Typography variant="body2" sx={{fontWeight: 700}}>
                                            {isStudent && contest.status === "UPCOMING" ? "Bảo mật" : `${contest.problems.length} câu`}
                                        </Typography>
                                    </Box>
                                    <Box sx={{textAlign: "right"}}>
                                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thể thức</Typography>
                                        <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                                            {contest.scoringType === "FINAL_EXAM" ? "Cuối học phần" : "ICPC"}
                                        </Typography>
                                    </Box>
                                </Box>

                                <Button
                                    variant={isOngoing ? "contained" : "outlined"}
                                    color={isCancelled ? "error" : (isOngoing ? "primary" : "inherit")}
                                    startIcon={statusCfg.icon}
                                    fullWidth
                                    disabled={isCancelled}
                                    onClick={() => handleNavigateDetail(contest.id)}
                                    sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 700}}
                                >
                                    {ctaText}
                                </Button>
                            </Card>
                        </Grid>
                    );
                })}
            </Grid>
        </Box>
    );
};

export default ContestListPage;
