import {Box, Grid, Paper, Stack, Typography} from "@mui/material";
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
            value: running.length,
            unit: `/ ${settings.capacity}`,
            color: "primary.main"
        },
        {
            icon: DnsOutlined,
            label: "Đang khởi tạo",
            value: provisioningCount,
            unit: "phiên",
            color: "warning.main"
        },
        {
            icon: SpeedOutlined,
            label: "CPU sử dụng",
            value: getTotalUsage("cpu"),
            unit: "%",
            color: "info.main"
        },
        {
            icon: MemoryOutlined,
            label: "RAM sử dụng",
            value: getTotalUsage("memory"),
            unit: "MiB",
            color: "success.main"
        }
    ];

    return (
        <Grid container spacing={2}>
            {stats.map(({icon: Icon, label, value, unit, color}) => (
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
                        <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                            <Icon sx={{color, fontSize: 20}} />
                            <Typography variant="body2" sx={{color: "text.secondary"}} noWrap>
                                {label}
                            </Typography>
                        </Stack>
                        <Box sx={{mt: 1, display: "flex", alignItems: "baseline", gap: 0.75}}>
                            <Typography variant="h5" sx={{fontWeight: 700, fontVariantNumeric: "tabular-nums"}}>
                                {value}
                            </Typography>
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                {unit}
                            </Typography>
                        </Box>
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
};
