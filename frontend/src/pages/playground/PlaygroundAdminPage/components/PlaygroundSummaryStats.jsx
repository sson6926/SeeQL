import {Box, Grid, Paper, Stack, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {DnsOutlined, MemoryOutlined, SpeedOutlined, StorageOutlined} from "@mui/icons-material";

export const PlaygroundSummaryStats = ({sessions, settings}) => {
    const running = sessions.filter((row) => row.status === "READY");
    const provisioningCount = sessions.filter((row) => row.status === "PROVISIONING").length;

    const getTotalUsage = (key) => {
        if (running.some((row) => !row.usage)) return "—";
        const sum = running.reduce((acc, row) => acc + row.usage[key], 0);
        return sum.toFixed(key === "cpu" ? 2 : 1);
    };

    const stats = [
        {
            icon: StorageOutlined,
            label: "Đang chạy",
            value: String(running.length),
            unit: `/${settings.capacity}`,
            tightUnit: true,
            paletteKey: "primary"
        },
        {
            icon: DnsOutlined,
            label: "Đang khởi tạo",
            value: String(provisioningCount),
            unit: "phiên",
            tightUnit: false,
            paletteKey: "warning"
        },
        {
            icon: SpeedOutlined,
            label: "CPU sử dụng",
            value: getTotalUsage("cpu"),
            unit: "%",
            tightUnit: true,
            paletteKey: "info"
        },
        {
            icon: MemoryOutlined,
            label: "RAM sử dụng",
            value: getTotalUsage("memory"),
            unit: "MiB",
            tightUnit: false,
            paletteKey: "success"
        }
    ];

    return (
        <Grid container spacing={2}>
            {stats.map(({icon: Icon, label, value, unit, tightUnit, paletteKey}) => (
                <Grid key={label} size={{xs: 6, md: 3}}>
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 2,
                            borderRadius: 1.5,
                            backgroundColor: "background.paper",
                            backgroundImage: "none",
                            height: "100%"
                        }}
                    >
                        <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                            <Box
                                sx={(theme) => {
                                    const tone = theme.palette[paletteKey]?.main || theme.palette.primary.main;
                                    return {
                                        width: 40,
                                        height: 40,
                                        borderRadius: 1.5,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        color: tone,
                                        backgroundColor: alpha(tone, theme.palette.mode === "dark" ? 0.16 : 0.1)
                                    };
                                }}
                            >
                                <Icon sx={{fontSize: 20}} />
                            </Box>

                            <Box sx={{minWidth: 0, flex: 1}}>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}} noWrap>
                                    {label}
                                </Typography>
                                <Box
                                    sx={{
                                        mt: 0.25,
                                        display: "flex",
                                        alignItems: "baseline",
                                        gap: tightUnit ? 0.25 : 0.5
                                    }}
                                >
                                    <Typography
                                        variant="h5"
                                        sx={{
                                            fontWeight: 700,
                                            lineHeight: 1.2,
                                            fontVariantNumeric: "tabular-nums"
                                        }}
                                    >
                                        {value}
                                    </Typography>
                                    {value !== "—" && (
                                        <Typography variant="body2" sx={{color: "text.secondary", fontWeight: 500}}>
                                            {unit}
                                        </Typography>
                                    )}
                                </Box>
                            </Box>
                        </Stack>
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};
