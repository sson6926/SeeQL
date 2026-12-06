import {Box, Tooltip, Typography} from "@mui/material";
import {AssignmentOutlined} from "@mui/icons-material";
import {DASHBOARD_PROBLEM_PATHS, DASHBOARD_ROLES, DIFFICULTY_LEVELS} from "@constants/dashboardConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {CardEmptyState} from "@ui/card/CardEmptyState.jsx";
import {ProgressRow} from "@ui/progress/ProgressRow.jsx";
import {summarizeDifficulty, toPercent} from "@utils/dashboard/dashboardHelpers.js";

export const DashboardDifficultyCard = ({difficultyStats, role}) => {
    const isStudent = role === DASHBOARD_ROLES.STUDENT;
    const doneLabel = isStudent ? "đã giải" : "đã xuất bản";
    const summary = difficultyStats && summarizeDifficulty(difficultyStats, DIFFICULTY_LEVELS);

    return (
        <DashboardCard
            icon={<AssignmentOutlined sx={{color: "primary.main", fontSize: 22}} />}
            title={isStudent ? "Tiến độ theo độ khó" : "Phân bổ độ khó ngân hàng"}
            viewAllPath={DASHBOARD_PROBLEM_PATHS[role]}
        >
            {!difficultyStats && <CardEmptyState isError />}
            {summary && (
                <>
                    <Box sx={{display: "flex", alignItems: "baseline", gap: 1, flexWrap: "wrap"}}>
                        <Typography sx={{fontSize: "2rem", fontWeight: 900, lineHeight: 1}}>
                            {summary.solved}
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", fontWeight: 600}}>
                            trên {summary.total} bài {doneLabel} ({summary.percentage}%)
                        </Typography>
                    </Box>

                    <Box>
                        <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 700, display: "block", mb: 1}}>
                            Cơ cấu ngân hàng bài tập
                        </Typography>
                        <Box sx={{display: "flex", height: 10, borderRadius: 5, overflow: "hidden", gap: "2px", backgroundColor: "action.hover"}}>
                            {DIFFICULTY_LEVELS.map((level) => {
                                const {total} = difficultyStats[level.key];
                                return (
                                    <Tooltip key={level.key} title={`${level.label}: ${total} bài (${toPercent(total, summary.total)}%)`} arrow>
                                        <Box sx={{flexGrow: total, flexBasis: 0, backgroundColor: `${level.color}.main`}} />
                                    </Tooltip>
                                );
                            })}
                        </Box>
                        <Box sx={{display: "flex", gap: 2, mt: 1, flexWrap: "wrap"}}>
                            {DIFFICULTY_LEVELS.map((level) => (
                                <Typography key={level.key} variant="caption" sx={{color: "text.secondary"}}>
                                    {level.label} {toPercent(difficultyStats[level.key].total, summary.total)}%
                                </Typography>
                            ))}
                        </Box>
                    </Box>

                    <Box sx={{display: "flex", flexDirection: "column", justifyContent: "space-around", gap: 2, flex: 1}}>
                        {DIFFICULTY_LEVELS.map((level) => {
                            const {solved, total, percentage} = difficultyStats[level.key];
                            return (
                                <ProgressRow
                                    key={level.key}
                                    label={level.label}
                                    caption={doneLabel}
                                    valueText={`${solved}/${total} bài (${percentage}%)`}
                                    percent={percentage}
                                    color={level.color}
                                />
                            );
                        })}
                    </Box>
                </>
            )}
        </DashboardCard>
    );
};