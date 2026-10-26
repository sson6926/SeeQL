import {Box, Card, Chip, LinearProgress, Typography} from "@mui/material";
import {ArrowBack, BlockOutlined, EmojiEvents, LockOutlined, PeopleOutlined, PublicOutlined, SchoolOutlined, TimerOutlined} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {getEffectiveContestStatus} from "@hooks/contest/useContestTimer.js";

const STATUS_CHIPS = {
    ONGOING: {label: "Đang diễn ra", color: "success", timerLabel: "Thời gian còn lại"},
    UPCOMING: {label: "Sắp diễn ra", color: "info", timerLabel: "Bắt đầu sau"},
    FINISHED: {label: "Đã kết thúc", color: "default", timerLabel: "Kết quả chung cuộc"},
    CANCELLED: {label: "Đã hủy", color: "error", timerLabel: "Trạng thái"}
};

export const ContestHeader = ({contest, formattedTime, progressPercent, isDisqualified = false, onBackClick}) => {
    const effectiveStatus = getEffectiveContestStatus(contest);
    const statusCfg = STATUS_CHIPS[effectiveStatus] || STATUS_CHIPS.ONGOING;
    const isCancelled = effectiveStatus === "CANCELLED";
    const isOngoing = effectiveStatus === "ONGOING";
    const isAssigned = contest.participationType === "ASSIGNED" || contest.visibility === "PRIVATE";
    const participantCount = contest.totalParticipants ?? 0;

    return (
        <Card
            elevation={0}
            sx={{
                p: {xs: 2.5, sm: 3},
                mb: 3,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: isCancelled || isDisqualified ? "error.main" : "divider",
                backgroundColor: "background.paper"
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", lg: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "stretch", lg: "center"},
                    gap: 2.5,
                    mb: 2.5
                }}
            >
                <Box sx={{display: "flex", alignItems: "flex-start", gap: 2, minWidth: 0, flex: 1}}>
                    {onBackClick && (
                        <TooltipButton
                            title="Quay lại danh sách kỳ thi"
                            variant="outlined"
                            size="small"
                            onClick={onBackClick}
                            sx={{
                                minWidth: 40,
                                width: 40,
                                height: 40,
                                borderRadius: 1.5,
                                borderColor: "divider",
                                color: "text.primary",
                                flexShrink: 0,
                                mt: 0.5
                            }}
                        >
                            <ArrowBack sx={{fontSize: 20}} />
                        </TooltipButton>
                    )}

                    <Box sx={{minWidth: 0, flex: 1}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap", mb: 1}}>
                            {isDisqualified ? (
                                <Chip
                                    icon={<BlockOutlined sx={{fontSize: 14}} />}
                                    label="Bị hủy quyền thi"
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
                                icon={<EmojiEvents sx={{fontSize: 16}} />}
                                label={`Thể thức: ${contest.scoringType === "FINAL_EXAM" ? "Cuối học phần" : "ICPC"}`}
                                variant="outlined"
                                size="small"
                                sx={{borderRadius: 1, fontSize: "0.75rem"}}
                            />
                            <Chip
                                icon={isAssigned ? <LockOutlined sx={{fontSize: 16}} /> : <PublicOutlined sx={{fontSize: 16}} />}
                                label={isAssigned ? "Kỳ thi kín" : "Tham gia tự do"}
                                variant="outlined"
                                color={isAssigned ? "warning" : "default"}
                                size="small"
                                sx={{borderRadius: 1, fontSize: "0.75rem", fontWeight: 600}}
                            />
                            {contest.assignedBy && (
                                <Chip
                                    icon={<SchoolOutlined sx={{fontSize: 14}} />}
                                    label={`GV: ${contest.assignedBy}`}
                                    variant="outlined"
                                    size="small"
                                    sx={{borderRadius: 1, fontSize: "0.75rem"}}
                                />
                            )}
                            <Chip
                                icon={<PeopleOutlined sx={{fontSize: 16}} />}
                                label={`${participantCount} thí sinh`}
                                variant="outlined"
                                size="small"
                                sx={{borderRadius: 1, fontSize: "0.75rem"}}
                            />
                        </Box>

                        <Typography variant="h5" sx={{fontWeight: 800, fontSize: {xs: "1.25rem", sm: "1.625rem"}, wordBreak: "break-word"}}>
                            {contest.title}
                        </Typography>
                        {contest.description && (
                            <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                                {contest.description}
                            </Typography>
                        )}
                    </Box>
                </Box>
            </Box>

            <Box
                sx={{
                    width: "100%",
                    p: 2,
                    mb: 2.5,
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: isCancelled ? "error.main" : "divider",
                    backgroundColor: isCancelled ? "rgba(239, 68, 68, 0.04)" : "action.hover",
                    display: "flex",
                    alignItems: "center",
                    gap: 2
                }}
            >
                {isCancelled ? (
                    <BlockOutlined sx={{fontSize: 32, color: "error.main"}} />
                ) : (
                    <TimerOutlined sx={{fontSize: 32, color: isOngoing ? "warning.main" : "text.secondary"}} />
                )}
                <Box sx={{minWidth: 0, flex: 1}}>
                    <Typography variant="caption" sx={{color: isCancelled ? "error.main" : "text.secondary", fontWeight: 600, display: "block"}}>
                        {statusCfg.timerLabel}
                    </Typography>
                    <Typography variant="h6" sx={{fontWeight: 800, fontSize: {xs: "0.95rem", sm: "1.125rem"}, color: isCancelled ? "error.main" : "inherit", whiteSpace: "nowrap"}}>
                        {formattedTime}
                    </Typography>
                </Box>
            </Box>

            {isOngoing ? (
                <Box>
                    <Box sx={{display: "flex", justifyContent: "space-between", mb: 0.75}}>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            {`Tiến độ kỳ thi (${progressPercent}%)`}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Thời lượng: {contest.formattedDuration || `${contest.durationMinutes} phút`}
                        </Typography>
                    </Box>
                    <LinearProgress
                        variant="determinate"
                        value={progressPercent}
                        sx={{height: 6, borderRadius: 3, backgroundColor: "divider"}}
                    />
                </Box>
            ) : (
                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", pt: 1, borderTop: "1px solid", borderColor: "divider"}}>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        {contest.status === "FINISHED" ? "Kỳ thi đã kết thúc" : "Kỳ thi chưa bắt đầu"}
                    </Typography>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Thời lượng làm bài: {contest.formattedDuration || `${contest.durationMinutes} phút`}
                    </Typography>
                </Box>
            )}
        </Card>
    );
};
