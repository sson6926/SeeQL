import {Box, Button, Card, Typography} from "@mui/material";
import {BlockOutlined, CheckCircleOutlined, HowToRegOutlined, InfoOutlined, LockOutlined, PlayArrow} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CONTEST_STATUS_META, getContestModeLabel} from "@constants/contestConstants.js";
import {getEffectiveContestStatus} from "@hooks/contest/useContestTimer.js";

export const ContestCardItem = ({
    contest,
    isStudent,
    isPendingRegister = false,
    onNavigateDetail,
    onRegisterClick
}) => {
    const effectiveStatus = getEffectiveContestStatus(contest);
    const statusCfg = CONTEST_STATUS_META[effectiveStatus] || CONTEST_STATUS_META.ONGOING;
    const isCancelled = effectiveStatus === "CANCELLED";
    const isUpcoming = effectiveStatus === "UPCOMING";
    const isOngoing = effectiveStatus === "ONGOING";
    const isPrivate = contest.visibility === "PRIVATE";
    const isDisqualified = Boolean(contest.isDisqualified);
    const creatorName = contest.creatorDisplayName || contest.createdBy?.name || contest.author?.name || contest.creatorName || "Ban tổ chức";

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
                        <TagBadge color="error" size="small">
                            MẤT QUYỀN THI
                        </TagBadge>
                    ) : (
                        <TagBadge color={statusCfg.color} size="small">
                            {statusCfg.label}
                        </TagBadge>
                    )}
                    <TagBadge color={isPrivate ? "warning" : "success"} size="small">
                        {isPrivate ? "Nội bộ" : "Công khai"}
                    </TagBadge>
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
                {!isStudent && (
                    <>
                        <Box>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Người tạo</Typography>
                            <Typography variant="body2" sx={{fontWeight: 700}}>{creatorName}</Typography>
                        </Box>
                        <Box sx={{textAlign: "center"}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thí sinh</Typography>
                            <Typography variant="body2" sx={{fontWeight: 700}}>{contest.totalParticipants} thí sinh</Typography>
                        </Box>
                    </>
                )}
                <Box sx={{textAlign: isStudent ? "left" : "right"}}>
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thể thức</Typography>
                    <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                        {getContestModeLabel(contest.mode)}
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
                        Mất quyền thi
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
