import {Box, Tooltip, Typography} from "@mui/material";

const SEGMENT_GAP = 2;

export const DonutChart = ({segments, size = 168, thickness = 22, centerValue, centerLabel}) => {
    const radius = (size - thickness) / 2;
    const circumference = 2 * Math.PI * radius;
    const total = segments.reduce((sum, segment) => sum + segment.value, 0);
    const gap = segments.length > 1 ? SEGMENT_GAP : 0;
    const offsets = segments.map((_, index) => segments.slice(0, index).reduce((sum, item) => sum + item.value, 0));

    return (
        <Box sx={{position: "relative", width: size, height: size, flexShrink: 0}}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{transform: "rotate(-90deg)"}}>
                {segments.map((segment, index) => (
                    <Tooltip key={segment.key} title={segment.tooltip} arrow>
                        <circle
                            cx={size / 2}
                            cy={size / 2}
                            r={radius}
                            fill="none"
                            stroke={segment.color}
                            strokeWidth={thickness}
                            strokeDasharray={`${Math.max((segment.value / total) * circumference - gap, 0)} ${circumference}`}
                            strokeDashoffset={-(offsets[index] / total) * circumference}
                            style={{cursor: "pointer"}}
                        />
                    </Tooltip>
                ))}
            </svg>
            <Box
                sx={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    pointerEvents: "none"
                }}
            >
                <Typography sx={{fontSize: "1.75rem", fontWeight: 900, lineHeight: 1}}>
                    {centerValue}
                </Typography>
                <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                    {centerLabel}
                </Typography>
            </Box>
        </Box>
    );
};