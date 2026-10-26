import {Box, Button, Card, Chip, Typography} from "@mui/material";
import {BlockOutlined, CheckCircleOutlined, HowToRegOutlined, InfoOutlined, LockOutlined, PeopleOutlined, PlayArrow, PublicOutlined} from "@mui/icons-material";
import {formatDuration} from "@utils/date/dateHelpers.js";
import {getEffectiveContestStatus} from "@hooks/contest/useContestTimer.js";

const STATUS_CONFIGS = {
    ONGOING: {label: "ĐANG DIỄN RA", color: "success"},
    UPCOMING: {label: "SẮP DIỄN RA", color: "info"},
    FINISHED: {label: "ĐÃ KẾT THÚC", color: "default"},
    CANCELLED: {label: "ĐÃ HỦY", color: "error"}
};

export const ContestCardItem = ({
    contest,
    isStudent,
    isPendingRegister = false,
    onNavigateDetail,
    onRegisterClick
}) => {
    const effectiveStatus = getEffectiveContestStatus(contest);
    const statusCfg = STATUS_CONFIGS[effectiveStatus] || STATUS_CONFIGS.ONGOING;
    const isCancelled = effectiveStatus === "CANCELLED";
    const isUpcoming = effectiveStatus === "UPCOMING";
    const isOngoing = effectiveStatus === "ONGOING";
    const isPrivate = contest.visibility === "PRIVATE";
    const isDisqualified = Boolean(contest.isDisqualified);
    const creatorName = contest.createdBy?.name || contest.author?.name || contest.creatorName || "Ban tổ chức";

    return (
        <Card
            elevation={0}
            sx={{
                p: 2.5,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: isCancelled || isDisqualified ? "error.main" : "divider",
                backgroundColor: "background.paper",
                transition: "border-color 0.2s ease, transform 0.2s ease",
                "&:hover": {
                    borderColor: isCancelled || isDisqualified ? "error.main" : "primary.main",
                    transform: isCancelled ? "none" : "translateY(-2px)"
                }
            }}
        >
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5, gap: 1, flexWrap: "wrap"}}>
                <Box sx={{display: "flex", gap: 1, flexWrap: "wrap", alignItems: "center"}}>
                    {isDisqualified ? (
                        <Chip
                            icon={<BlockOutlined sx={{fontSize: 14}} />}
                            label="BỊ HỦY QUYỀN THI"
                            color="error"
                            size="small"
                            sx={{fontWeight: 700, fontSize: "0.75rem", borderRadius: 1}}
                        />
                    ) : (
                        <Chip
                            label={statusCfg.label}
                            color={statusCfg.color}
                            size="small"
                            sx={{fontWeight: 700, fontSize: "0.75rem", borderRadius: 1}}
                        />
                    )}
                    <Chip
                        size="small"
                        variant="outlined"
                        color={isPrivate ? "warning" : "default"}
                        icon={isPrivate ? <LockOutlined sx={{fontSize: 14}} /> : <PublicOutlined sx={{fontSize: 14}} />}
                        label={isPrivate ? "Kín" : "Công khai"}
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
                    mb: 2,
                    flex: 1,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden"
                }}
            >
                {contest.description}
            </Typography>

            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2.5, p: 1.5, bgcolor: "action.hover", borderRadius: 1, gap: 1, flexWrap: "wrap"}}>
                <Box>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời lượng</Typography>
                    <Typography variant="body2" sx={{fontWeight: 700}}>{formatDuration(contest.durationMinutes)}</Typography>
                </Box>
                <Box>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Người tạo</Typography>
                    <Typography variant="body2" sx={{fontWeight: 700}}>{creatorName}</Typography>
                </Box>
                <Box sx={{textAlign: "right"}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thể thức</Typography>
                    <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                        {contest.mode === "IOI" ? "Cuối học phần" : "ICPC"}
                    </Typography>
                </Box>
            </Box>

            <Box sx={{display: "flex", flexDirection: {xs: "column", sm: "row"}, gap: 1, mt: "auto"}}>
                <Button
                    startIcon={<InfoOutlined sx={{fontSize: 16}} />}
                    onClick={() => onNavigateDetail(contest)}
                    sx={{
                        flex: 1,
                        whiteSpace: "nowrap",
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.8125rem",
                        color: "text.secondary",
                        bgcolor: "action.hover",
                        border: "none",
                        "&:hover": {
                            bgcolor: "action.selected",
                            color: "text.primary"
                        }
                    }}
                >
                    Xem chi tiết
                </Button>

                {isStudent && isDisqualified && (
                    <Button
                        variant="outlined"
                        color="error"
                        disabled
                        startIcon={<BlockOutlined sx={{fontSize: 16}} />}
                        sx={{
                            flex: 1,
                            whiteSpace: "nowrap",
                            borderRadius: 1.5,
                            textTransform: "none",
                            fontWeight: 700,
                            fontSize: "0.8125rem",
                            px: 1,
                            "&.Mui-disabled": {borderColor: "error.main", color: "error.main"}
                        }}
                    >
                        Bị hủy quyền thi
                    </Button>
                )}

                {isStudent && !isDisqualified && isUpcoming && (
                    contest.isRegistered ? (
                        <Button
                            variant="outlined"
                            color="success"
                            disabled
                            startIcon={<CheckCircleOutlined sx={{fontSize: 16}} />}
                            sx={{
                                flex: 1,
                                whiteSpace: "nowrap",
                                borderRadius: 1.5,
                                textTransform: "none",
                                fontWeight: 700,
                                fontSize: "0.8125rem",
                                px: 1,
                                "&.Mui-disabled": {borderColor: "success.main", color: "success.main"}
                            }}
                        >
                            Đã đăng ký
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<HowToRegOutlined sx={{fontSize: 16}} />}
                            onClick={() => onRegisterClick(contest)}
                            disabled={isPendingRegister}
                            sx={{flex: 1, whiteSpace: "nowrap", borderRadius: 1.5, textTransform: "none", fontWeight: 700, fontSize: "0.8125rem", px: 1}}
                        >
                            Đăng ký thi
                        </Button>
                    )
                )}

                {isStudent && !isDisqualified && isOngoing && (
                    contest.isRegistered ? (
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<PlayArrow sx={{fontSize: 16}} />}
                            onClick={() => onNavigateDetail(contest)}
                            sx={{flex: 1, whiteSpace: "nowrap", borderRadius: 1.5, textTransform: "none", fontWeight: 700, fontSize: "0.8125rem", px: 1}}
                        >
                            Vào thi ngay
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            color={isPrivate ? "warning" : "primary"}
                            startIcon={isPrivate ? <LockOutlined sx={{fontSize: 14}} /> : <PlayArrow sx={{fontSize: 16}} />}
                            onClick={() => onRegisterClick(contest, true)}
                            disabled={isPendingRegister}
                            sx={{flex: 1, whiteSpace: "nowrap", borderRadius: 1.5, textTransform: "none", fontWeight: 700, fontSize: "0.8125rem", px: 1}}
                        >
                            {isPrivate ? "Nhập mã vào thi" : "Đăng ký và vào thi"}
                        </Button>
                    )
                )}
            </Box>
        </Card>
    );
};
