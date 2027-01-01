import {Box, Grid, Paper, Stack, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    AutorenewOutlined,
    HourglassEmptyOutlined,
    PowerSettingsNewOutlined
} from "@mui/icons-material";
import {formatDateTime} from "@utils/date/dateHelpers.js";

export const UsagePolicyCard = ({quota}) => {
    if (!quota || !quota.enabled) return null;

    const idleMin = quota.idleTimeoutSec > 0 ? `${Math.round(quota.idleTimeoutSec / 60)} phút` : "Tắt";
    const disconnectMin = quota.disconnectGraceSec > 0 ? `${Math.round(quota.disconnectGraceSec / 60)} phút` : "Tắt";

    const rules = [
        {
            icon: HourglassEmptyOutlined,
            title: "Tự dừng khi nhàn rỗi",
            value: idleMin,
            desc: quota.idleTimeoutSec > 0
                ? "Tự dừng phiên khi không chạy truy vấn để tiết kiệm hạn mức."
                : "Không tự dừng theo thời gian nhàn rỗi.",
            paletteKey: "warning"
        },
        {
            icon: PowerSettingsNewOutlined,
            title: "Sau khi đóng tab",
            value: disconnectMin,
            desc: quota.disconnectGraceSec > 0
                ? "Phiên giữ lại trong thời gian chờ trước khi tự động thu hồi."
                : "Phiên chỉ kết thúc khi hết TTL hoặc bạn tự xóa.",
            paletteKey: "info"
        },
        {
            icon: AutorenewOutlined,
            title: "Làm mới chu kỳ tháng",
            value: formatDateTime(quota.resetAt),
            desc: "Thời lượng chỉ tính từ lúc phiên sẵn sàng đến khi kết thúc.",
            paletteKey: "success"
        }
    ];

    return (
        <Paper
            variant="outlined"
            sx={{
                p: {xs: 2, sm: 2.5},
                borderRadius: 1.5,
                backgroundColor: "background.paper",
                backgroundImage: "none"
            }}
        >
            <Grid container spacing={2}>
                {rules.map(({icon: Icon, title, value, desc, paletteKey}) => (
                    <Grid key={title} size={{xs: 12, md: 4}}>
                        <Stack direction="row" spacing={1.5} sx={{alignItems: "flex-start"}}>
                            <Box
                                sx={(theme) => {
                                    const tone = theme.palette[paletteKey]?.main || theme.palette.primary.main;
                                    return {
                                        width: 34,
                                        height: 34,
                                        borderRadius: 1.25,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                        mt: 0.25,
                                        color: tone,
                                        backgroundColor: alpha(tone, theme.palette.mode === "dark" ? 0.16 : 0.1)
                                    };
                                }}
                            >
                                <Icon sx={{fontSize: 18}} />
                            </Box>
                            <Box sx={{minWidth: 0}}>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                    {title}
                                </Typography>
                                <Typography variant="body2" sx={{fontWeight: 700, fontVariantNumeric: "tabular-nums"}}>
                                    {value}
                                </Typography>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.25}}>
                                    {desc}
                                </Typography>
                            </Box>
                        </Stack>
                    </Grid>
                ))}
            </Grid>
        </Paper>
    );
};
