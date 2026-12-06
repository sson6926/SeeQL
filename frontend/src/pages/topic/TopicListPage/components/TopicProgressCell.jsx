import {Box, LinearProgress, Typography} from "@mui/material";
import {DASHBOARD_MESSAGES} from "@constants/dashboardConstants.js";
import {toPercent} from "@utils/dashboard/dashboardHelpers.js";

export const TopicProgressCell = ({progress}) => {
    if (!progress) {
        return (
            <Typography variant="caption" sx={{color: "text.disabled"}}>
                {DASHBOARD_MESSAGES.TOPIC_WITHOUT_PROBLEMS}
            </Typography>
        );
    }

    const percent = toPercent(progress.solved, progress.total);
    const isCompleted = progress.solved === progress.total;

    return (
        <Box sx={{display: "flex", alignItems: "center", gap: 1.5, minWidth: 0}}>
            <LinearProgress
                variant="determinate"
                value={percent}
                color={isCompleted ? "success" : "primary"}
                sx={{width: 120, flexShrink: 0, height: 6, borderRadius: 3, "& .MuiLinearProgress-bar": {borderRadius: 3}}}
            />
            <Typography variant="caption" sx={{minWidth: 104, color: "text.secondary", fontWeight: 600, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums"}}>
                {`${progress.solved}/${progress.total} bài (${percent}%)`}
            </Typography>
        </Box>
    );
};