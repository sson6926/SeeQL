import {Box, Tooltip, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";

const AXIS_STEPS = [1, 0.5, 0];
const AXIS_HEADROOM = 1.1;
const NICE_STEPS = [1, 1.2, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

const getNiceMax = (value) => {
    const target = Math.max(value, 1) * AXIS_HEADROOM;
    const magnitude = 10 ** Math.floor(Math.log10(target));
    const step = NICE_STEPS.find((item) => item * magnitude >= target);
    return step * magnitude;
};

const getBarBackground = (theme, item, partColor, restColor) => {
    if (item.part === undefined) return theme.palette[restColor].main;
    const partPercent = item.total > 0 ? (item.part / item.total) * 100 : 0;
    const partMain = theme.palette[partColor].main;
    const restMain = alpha(theme.palette[restColor].main, 0.35);
    return `linear-gradient(to top, ${partMain} ${partPercent}%, ${restMain} ${partPercent}%)`;
};

export const StackedBarChart = ({items, height, partColor = "success", restColor = "error"}) => {
    const maxValue = getNiceMax(Math.max(...items.map((item) => item.total)));
    const columns = `repeat(${items.length}, minmax(0, 1fr))`;

    return (
        <Box sx={{display: "grid", gridTemplateColumns: "auto minmax(0, 1fr)", columnGap: 1}}>
            <Box sx={{height, display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end"}}>
                {AXIS_STEPS.map((step) => (
                    <Typography key={step} variant="caption" sx={{color: "text.secondary", fontSize: "0.6875rem", lineHeight: 1}}>
                        {Math.round(maxValue * step)}
                    </Typography>
                ))}
            </Box>
            <Box
                sx={(theme) => ({
                    height,
                    display: "grid",
                    gridTemplateColumns: columns,
                    gridTemplateRows: `${height}px`,
                    alignItems: "end",
                    columnGap: {xs: 0.5, sm: 1},
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    backgroundImage: `linear-gradient(${theme.palette.divider} 1px, transparent 1px)`,
                    backgroundSize: `100% ${height / 2}px`
                })}
            >
                {items.map((item) => (
                    <Tooltip key={item.key} title={item.tooltip} arrow>
                        <Box
                            sx={(theme) => ({
                                justifySelf: "center",
                                width: "70%",
                                maxWidth: 40,
                                height: `${(item.total / maxValue) * 100}%`,
                                minHeight: item.total > 0 ? 3 : 0,
                                borderRadius: "4px 4px 0 0",
                                background: getBarBackground(theme, item, partColor, restColor),
                                cursor: "pointer",
                                "&:hover": {opacity: 0.85}
                            })}
                        />
                    </Tooltip>
                ))}
            </Box>
            <Box sx={{gridColumn: 2, display: "grid", gridTemplateColumns: columns, columnGap: {xs: 0.5, sm: 1}, pt: 1}}>
                {items.map((item) => (
                    <Box key={item.key} sx={{textAlign: "center", minWidth: 0}}>
                        <Typography variant="caption" sx={{fontWeight: 700, display: "block", whiteSpace: "nowrap"}}>
                            {item.label}
                        </Typography>
                        {item.sublabel && (
                            <Typography variant="caption" sx={{color: "text.secondary", fontSize: "0.6875rem", display: {xs: "none", sm: "block"}}}>
                                {item.sublabel}
                            </Typography>
                        )}
                    </Box>
                ))}
            </Box>
        </Box>
    );
};