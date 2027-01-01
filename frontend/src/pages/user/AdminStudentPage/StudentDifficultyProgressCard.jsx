import {Box, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AssignmentOutlined} from "@mui/icons-material";
import {DIFFICULTY_LEVELS} from "@constants/dashboardConstants.js";
import {DashboardCard} from "@ui/card/DashboardCard.jsx";
import {summarizeDifficulty} from "@utils/dashboard/dashboardHelpers.js";

const SEGMENT_DEGREES = 86;
const GAP_DEGREES = 6;

export const StudentDifficultyProgressCard = ({difficultyStats}) => {
    const {solved, total} = summarizeDifficulty(difficultyStats, DIFFICULTY_LEVELS);

    return (
        <DashboardCard icon={<AssignmentOutlined color="primary" />} title="Tiến độ theo độ khó">
            <Box sx={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
                alignItems: "center",
                gap: {xs: 1.5, sm: 2},
                flex: 1
            }}>
                <Box sx={{
                    width: "100%",
                    maxWidth: 168,
                    aspectRatio: "1",
                    justifySelf: "center",
                    position: "relative",
                    display: "grid",
                    placeItems: "center"
                }}>
                    <Box aria-hidden="true" sx={(theme) => {
                        const arcs = DIFFICULTY_LEVELS.map(({key, color}, index) => {
                            const {solved, total} = difficultyStats[key];
                            const start = index * (SEGMENT_DEGREES + GAP_DEGREES);
                            const end = start + SEGMENT_DEGREES;
                            const progress = total > 0 ? solved / total : 0;
                            const filled = start + SEGMENT_DEGREES * progress;
                            const tint = theme.palette[color].main;
                            return `${tint} ${start}deg ${filled}deg, ${alpha(tint, 0.2)} ${filled}deg ${end}deg, transparent ${end}deg ${end + GAP_DEGREES}deg`;
                        });
                        return {
                            position: "absolute",
                            inset: 0,
                            borderRadius: "50%",
                            background: `conic-gradient(from 225deg, ${arcs.join(", ")}, transparent 360deg)`,
                            maskImage: "radial-gradient(farthest-side, transparent calc(100% - 9px), black calc(100% - 8px))"
                        };
                    }} />
                    <Box sx={{position: "relative", textAlign: "center", fontVariantNumeric: "tabular-nums"}}>
                        <Typography component="p" sx={{fontSize: {xs: "1.5rem", sm: "1.875rem"}, fontWeight: 800, lineHeight: 1.2}}>
                            {solved}<Typography component="span" variant="body2" color="text.secondary"> / {total}</Typography>
                        </Typography>
                        <Typography variant="caption" color="text.secondary">Bài công khai đã giải</Typography>
                    </Box>
                </Box>

                <Box component="ul" sx={{listStyle: "none", p: 0, m: 0}}>
                    {DIFFICULTY_LEVELS.map(({key, label, color}) => {
                        const {solved, total} = difficultyStats[key];
                        return (
                            <Box component="li" key={key} sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flexWrap: "wrap",
                                columnGap: 1,
                                py: 1,
                                "& + &": {borderTop: 1, borderColor: "divider"}
                            }}>
                                <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                                    <Box sx={{width: 8, height: 8, borderRadius: "50%", bgcolor: `${color}.main`, flexShrink: 0}} />
                                    <Typography variant="body2">{label}</Typography>
                                </Box>
                                <Typography variant="body2" fontWeight={700} sx={{fontVariantNumeric: "tabular-nums"}}>
                                    {solved}/{total}
                                </Typography>
                            </Box>
                        );
                    })}
                </Box>
            </Box>
        </DashboardCard>
    );
};
