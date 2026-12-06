import {Box, Button, Card, Chip, LinearProgress, Typography} from "@mui/material";
import {ArrowBack, BlockOutlined, EditOutlined, EmojiEvents, PeopleOutlined, SchoolOutlined, TimerOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {CONTEST_STATUS_META, getContestModeLabel} from "@constants/contestConstants.js";
import {getEffectiveContestStatus} from "@hooks/contest/useContestTimer.js";

export const ContestHeader = ({contest, formattedTime, progressPercent, isDisqualified = false, canEdit = false, onEditClick, onBackClick}) => {
    const effectiveStatus = getEffectiveContestStatus(contest);
    const statusCfg = CONTEST_STATUS_META[effectiveStatus] || CONTEST_STATUS_META.ONGOING;
    const isCancelled = effectiveStatus === "CANCELLED";
    const isUpcoming = effectiveStatus === "UPCOMING";
    const isOngoing = effectiveStatus === "ONGOING";
    const isErrorAlert = isCancelled || isDisqualified;
    const isAssigned = contest.visibility === "PRIVATE" || contest.participationType === "ASSIGNED";
    const creatorName = contest.createdBy?.name || contest.assignedBy;
    const participantCount = contest.totalParticipants ?? 0;

    return (
        <Card
            elevation={0}
            sx={{
                p: {xs: 2, sm: 2.5},
                mb: 2.5,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: isCancelled || isDisqualified ? "error.main" : "divider",
                backgroundColor: "background.paper",
                display: "flex",
                flexDirection: {xs: "column", lg: "row"},
                justifyContent: "space-between",
                alignItems: {xs: "stretch", lg: "center"},
                gap: {xs: 2, lg: 3}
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
                            minWidth: 38,
                            width: 38,
                            height: 38,
                            borderRadius: 1.5,
                            borderColor: "divider",
                            color: "text.primary",
                            flexShrink: 0,
                            mt: 0.25
                        }}
                    >
                        <ArrowBack sx={{fontSize: 18}} />
                    </TooltipButton>
                )}

                <Box sx={{minWidth: 0, flex: 1}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 0.75}}>
                        <Chip
                            icon={<EmojiEvents sx={{fontSize: 16}} />}
                            label={getContestModeLabel(contest.mode || contest.scoringType)}
                            variant="outlined"
                            size="small"
                            sx={{borderRadius: 1, fontSize: "0.75rem", textTransform: "uppercase"}}
                        />
                        <TagBadge color={isAssigned ? "warning" : "success"} size="small">
                            {isAssigned ? "Nội bộ" : "Công khai"}
                        </TagBadge>
                        {creatorName && (
                            <Chip
                                icon={<SchoolOutlined sx={{fontSize: 14}} />}
                                label={`GV: ${creatorName}`}
                                variant="outlined"
                                size="small"
                                sx={{borderRadius: 1, fontSize: "0.75rem", textTransform: "uppercase"}}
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

                    <Typography variant="h5" sx={{fontWeight: 800, fontSize: {xs: "1.25rem", sm: "1.5rem"}, wordBreak: "break-word"}}>
                        {contest.title}
                    </Typography>
                    {contest.description && (
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                            {contest.description}
                        </Typography>
                    )}
                </Box>
            </Box>

            <Box sx={{width: {xs: "100%", lg: 360}, flexShrink: 0, display: "flex", flexDirection: "column", gap: 1.25}}>
                {canEdit && onEditClick && (
                    <Box sx={{display: "flex", justifyContent: "flex-end"}}>
                        <Button
                            variant="outlined"
                            color="inherit"
                            size="small"
                            startIcon={<EditOutlined sx={{fontSize: 16}} />}
                            onClick={onEditClick}
                            sx={{
                                textTransform: "none",
                                fontWeight: 700,
                                borderRadius: 1.5,
                                borderColor: "divider",
                                whiteSpace: "nowrap"
                            }}
                        >
                            Chỉnh sửa
                        </Button>
                    </Box>
                )}
                <Box
                    sx={(theme) => {
                        const upcomingAlert = isUpcoming ? theme.palette.alert?.info : null;
                        return {
                            width: "100%",
                            px: 2,
                            py: 1.5,
                            borderRadius: 1.5,
                            border: "1px solid",
                            borderColor: isErrorAlert
                                ? "error.main"
                                : isUpcoming
                                ? (upcomingAlert?.borderColor || "info.main")
                                : "divider",
                            backgroundColor: isErrorAlert
                                ? "rgba(239, 68, 68, 0.04)"
                                : isUpcoming
                                ? (upcomingAlert?.backgroundColor || "action.hover")
                                : "action.hover",
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5
                        };
                    }}
                >
                    {isErrorAlert ? (
                        <BlockOutlined sx={{fontSize: 28, color: "error.main"}} />
                    ) : (
                        <TimerOutlined
                            sx={(theme) => ({
                                fontSize: 28,
                                color: isUpcoming
                                    ? (theme.palette.alert?.info?.color || "info.main")
                                    : isOngoing
                                    ? "warning.main"
                                    : "text.secondary"
                            })}
                        />
                    )}
                    <Box sx={{minWidth: 0, flex: 1}}>
                        <Typography
                            variant="caption"
                            sx={(theme) => ({
                                color: isErrorAlert
                                    ? "error.main"
                                    : isUpcoming
                                    ? (theme.palette.alert?.info?.color || "info.main")
                                    : "text.secondary",
                                fontWeight: 600,
                                display: "block"
                            })}
                        >
                            {statusCfg.timerLabel}
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={(theme) => ({
                                fontWeight: 800,
                                fontSize: {xs: "0.95rem", sm: "1.05rem"},
                                color: isErrorAlert
                                    ? "error.main"
                                    : isUpcoming
                                    ? (theme.palette.alert?.info?.color || "info.main")
                                    : "inherit",
                                whiteSpace: "nowrap"
                            })}
                        >
                            {formattedTime}
                        </Typography>
                    </Box>
                </Box>

                {isOngoing ? (
                    <Box>
                        <Box sx={{display: "flex", justifyContent: "space-between", mb: 0.5}}>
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
                    <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            {effectiveStatus === "FINISHED" ? "Kỳ thi đã kết thúc" : isCancelled ? "Kỳ thi đã hủy" : "Kỳ thi chưa bắt đầu"}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Thời lượng: {contest.formattedDuration || `${contest.durationMinutes} phút`}
                        </Typography>
                    </Box>
                )}
            </Box>
        </Card>
    );
};
