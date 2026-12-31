import {useState} from "react";
import {Box, Paper, Stack, Typography} from "@mui/material";
import {alpha, useTheme} from "@mui/material/styles";
import {formatUnixTime} from "@utils/date/dateHelpers.js";

const VIEW_W = 600;
const VIEW_H = 148;
const PAD_X = 8;
const PAD_TOP = 14;
const PAD_BOTTOM = 16;

const buildPoints = (series, maxVal) => {
    const plotW = VIEW_W - PAD_X * 2;
    const plotH = VIEW_H - PAD_TOP - PAD_BOTTOM;
    const count = series.length;
    return series.map((val, idx) => {
        const x = count === 1 ? PAD_X + plotW / 2 : PAD_X + (idx / (count - 1)) * plotW;
        const ratio = Math.min(1, Math.max(0, val / maxVal));
        const y = PAD_TOP + (1 - ratio) * plotH;
        return {x, y};
    });
};

const toPolyline = (points) => points.map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(" ");

const toAreaPath = (points) => {
    if (points.length < 2) return "";
    const baseline = VIEW_H - PAD_BOTTOM;
    const line = points.map((pt) => `L ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(" ");
    return `M ${points[0].x.toFixed(1)} ${baseline} ${line} L ${points[points.length - 1].x.toFixed(1)} ${baseline} Z`;
};

export const ResourceUtilizationCard = ({samples}) => {
    const theme = useTheme();
    const [hoverIdx, setHoverIdx] = useState(null);

    const list = samples.length >= 2
        ? samples
        : samples.length === 1
            ? [samples[0], samples[0]]
            : [];

    const cpuMax = Math.max(5, ...list.map((s) => s.cpu)) * 1.2;
    const memMax = Math.max(64, ...list.map((s) => s.memory)) * 1.2;

    const cpuPoints = buildPoints(list.map((s) => s.cpu), cpuMax);
    const memPoints = buildPoints(list.map((s) => s.memory), memMax);

    const activeIdx = hoverIdx != null && hoverIdx < list.length ? hoverIdx : list.length - 1;
    const activeSample = list[activeIdx];
    const cpuColor = theme.palette.primary.main;
    const memColor = theme.palette.success.main;
    const gridLines = [0, 0.33, 0.66, 1].map((t) => PAD_TOP + t * (VIEW_H - PAD_TOP - PAD_BOTTOM));

    const handlePointerMove = (event) => {
        if (!list.length) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        setHoverIdx(Math.round(ratio * (list.length - 1)));
    };

    return (
        <Paper
            variant="outlined"
            sx={{
                p: 2,
                borderRadius: 1.5,
                backgroundColor: "background.paper",
                backgroundImage: "none",
                height: "100%",
                display: "flex",
                flexDirection: "column"
            }}
        >
            <Stack
                direction="row"
                sx={{
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1,
                    mb: 1.25
                }}
            >
                <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                    Tài nguyên theo thời gian
                </Typography>

                <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                    <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                        <Box sx={{width: 8, height: 8, borderRadius: "50%", backgroundColor: "primary.main"}} />
                        <Typography variant="caption" sx={{color: "text.secondary", fontVariantNumeric: "tabular-nums"}}>
                            CPU {activeSample ? `${activeSample.cpu.toFixed(2)}%` : "—"}
                        </Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                        <Box sx={{width: 8, height: 8, borderRadius: "50%", backgroundColor: "success.main"}} />
                        <Typography variant="caption" sx={{color: "text.secondary", fontVariantNumeric: "tabular-nums"}}>
                            RAM {activeSample ? `${activeSample.memory.toFixed(1)} MiB` : "—"}
                        </Typography>
                    </Stack>
                    {hoverIdx != null && activeSample && (
                        <Typography
                            variant="caption"
                            sx={{
                                color: "text.disabled",
                                fontFamily: '"JetBrains Mono", monospace',
                                fontSize: "0.7rem"
                            }}
                        >
                            {formatUnixTime(activeSample.at)}
                        </Typography>
                    )}
                </Stack>
            </Stack>

            <Box
                sx={{flex: 1, minHeight: 136, position: "relative"}}
                onMouseMove={handlePointerMove}
                onMouseLeave={() => setHoverIdx(null)}
            >
                {list.length > 0 ? (
                    <svg
                        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                        preserveAspectRatio="none"
                        style={{width: "100%", height: "100%", display: "block"}}
                        aria-label="Biểu đồ CPU và RAM theo thời gian"
                    >
                        {gridLines.map((y, idx) => (
                            <line
                                key={idx}
                                x1={PAD_X}
                                y1={y}
                                x2={VIEW_W - PAD_X}
                                y2={y}
                                stroke={theme.palette.divider}
                                strokeWidth="1"
                                vectorEffect="non-scaling-stroke"
                            />
                        ))}

                        <path d={toAreaPath(memPoints)} fill={alpha(memColor, 0.08)} />
                        <path d={toAreaPath(cpuPoints)} fill={alpha(cpuColor, 0.1)} />

                        <polyline
                            fill="none"
                            stroke={memColor}
                            strokeWidth="2"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            points={toPolyline(memPoints)}
                        />
                        <polyline
                            fill="none"
                            stroke={cpuColor}
                            strokeWidth="2"
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            vectorEffect="non-scaling-stroke"
                            points={toPolyline(cpuPoints)}
                        />

                        {hoverIdx != null && cpuPoints[activeIdx] && memPoints[activeIdx] && (
                            <>
                                <line
                                    x1={cpuPoints[activeIdx].x}
                                    y1={PAD_TOP}
                                    x2={cpuPoints[activeIdx].x}
                                    y2={VIEW_H - PAD_BOTTOM}
                                    stroke={alpha(theme.palette.text.secondary, 0.35)}
                                    strokeDasharray="3 3"
                                    strokeWidth="1"
                                    vectorEffect="non-scaling-stroke"
                                />
                                <circle cx={memPoints[activeIdx].x} cy={memPoints[activeIdx].y} r="3.5" fill={memColor} />
                                <circle cx={cpuPoints[activeIdx].x} cy={cpuPoints[activeIdx].y} r="3.5" fill={cpuColor} />
                            </>
                        )}
                    </svg>
                ) : (
                    <Stack sx={{height: "100%", alignItems: "center", justifyContent: "center"}}>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Đang thu thập số liệu thời gian thực…
                        </Typography>
                    </Stack>
                )}
            </Box>
        </Paper>
    );
};
