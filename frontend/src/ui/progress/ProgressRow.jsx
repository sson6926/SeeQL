import {Box, LinearProgress, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";

const getMainColor = (theme, color) => theme.palette[color]?.main || theme.palette.text.secondary;

export const ProgressRow = ({label, caption, valueText, percent, color = "primary"}) => (
    <Box>
        <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1.5, mb: 0.75}}>
            <Box sx={{display: "flex", alignItems: "center", gap: 1, minWidth: 0}}>
                <Box
                    sx={(theme) => ({
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: getMainColor(theme, color),
                        flexShrink: 0
                    })}
                />
                <Typography variant="body2" sx={{fontWeight: 600}} noWrap>
                    {label}
                </Typography>
                {caption && (
                    <Typography variant="caption" sx={{color: "text.secondary"}} noWrap>
                        {caption}
                    </Typography>
                )}
            </Box>
            <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600, whiteSpace: "nowrap", flexShrink: 0}}>
                {valueText}
            </Typography>
        </Box>
        <LinearProgress
            variant="determinate"
            value={percent}
            sx={(theme) => ({
                height: 6,
                borderRadius: 3,
                backgroundColor: alpha(getMainColor(theme, color), 0.15),
                "& .MuiLinearProgress-bar": {borderRadius: 3, backgroundColor: getMainColor(theme, color)}
            })}
        />
    </Box>
);