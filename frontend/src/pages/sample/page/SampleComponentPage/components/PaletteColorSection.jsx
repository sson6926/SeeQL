import {useMemo} from "react";
import {Box, Card, Chip, Grid, Typography, useTheme} from "@mui/material";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";

export const PaletteColorSection = () => {
    const theme = useTheme();
    const {showSuccess} = useAppSnackbar();

    const handleCopy = (value, name) => {
        if (!value) return;
        navigator.clipboard.writeText(value);
        showSuccess(`Đã sao chép mã màu ${name}: ${value}`);
    };

    const colorGroups = useMemo(() => {
        return [
            {
                title: "Màu xanh lá thành công",
                items: [
                    {name: "success.main", value: theme.palette.success.main},
                    {name: "success.contrastText", value: theme.palette.success.contrastText},
                    {name: "alert.success.backgroundColor", value: theme.palette.alert?.success?.backgroundColor},
                    {name: "alert.success.color", value: theme.palette.alert?.success?.color},
                    {name: "alert.success.iconColor", value: theme.palette.alert?.success?.iconColor}
                ]
            },
            {
                title: "Màu vàng cảnh báo",
                items: [
                    {name: "warning.main", value: theme.palette.warning.main},
                    {name: "warning.contrastText", value: theme.palette.warning.contrastText},
                    {name: "alert.warning.backgroundColor", value: theme.palette.alert?.warning?.backgroundColor},
                    {name: "alert.warning.color", value: theme.palette.alert?.warning?.color},
                    {name: "alert.warning.iconColor", value: theme.palette.alert?.warning?.iconColor}
                ]
            },
            {
                title: "Màu đỏ lỗi",
                items: [
                    {name: "error.main", value: theme.palette.error.main},
                    {name: "error.contrastText", value: theme.palette.error.contrastText},
                    {name: "alert.error.backgroundColor", value: theme.palette.alert?.error?.backgroundColor},
                    {name: "alert.error.color", value: theme.palette.alert?.error?.color},
                    {name: "alert.error.iconColor", value: theme.palette.alert?.error?.iconColor}
                ]
            },
            {
                title: "Màu xanh dương thông tin và chính",
                items: [
                    {name: "primary.main", value: theme.palette.primary.main},
                    {name: "primary.contrastText", value: theme.palette.primary.contrastText},
                    {name: "info.main", value: theme.palette.info.main},
                    {name: "info.contrastText", value: theme.palette.info.contrastText},
                    {name: "alert.info.backgroundColor", value: theme.palette.alert?.info?.backgroundColor},
                    {name: "alert.info.color", value: theme.palette.alert?.info?.color},
                    {name: "alert.primary.backgroundColor", value: theme.palette.alert?.primary?.backgroundColor},
                    {name: "alert.primary.color", value: theme.palette.alert?.primary?.color}
                ]
            },
            {
                title: "Màu nền chữ và viền",
                items: [
                    {name: "background.default", value: theme.palette.background.default},
                    {name: "background.paper", value: theme.palette.background.paper},
                    {name: "background.paper2", value: theme.palette.background.paper2 || "transparent"},
                    {name: "background.grey", value: theme.palette.background.grey || "transparent"},
                    {name: "alert.default.backgroundColor", value: theme.palette.alert?.default?.backgroundColor},
                    {name: "alert.default.color", value: theme.palette.alert?.default?.color},
                    {name: "text.primary", value: theme.palette.text.primary},
                    {name: "text.secondary", value: theme.palette.text.secondary},
                    {name: "divider", value: theme.palette.divider},
                    {name: "action.hover", value: theme.palette.action.hover}
                ]
            }
        ];
    }, [theme]);

    return (
        <Box sx={{mb: 5}}>
            <Box sx={{display: "flex", alignItems: "center", gap: 1.5, mb: 2}}>
                <Typography variant="h6" sx={{fontWeight: 700}}>
                    Bảng mã màu hệ thống
                </Typography>
                <Chip
                    label={`Chế độ: ${theme.palette.mode === "dark" ? "Tối" : "Sáng"}`}
                    size="small"
                    color="primary"
                    variant="outlined"
                    sx={{fontWeight: 700, borderRadius: 1}}
                />
            </Box>

            <Box sx={{display: "flex", flexDirection: "column", gap: 3}}>
                {colorGroups.map((group) => (
                    <Card
                        key={group.title}
                        elevation={0}
                        sx={{
                            p: 2.5,
                            borderRadius: 1.5,
                            border: "1px solid",
                            borderColor: "divider",
                            backgroundColor: "background.paper"
                        }}
                    >
                        <Typography variant="subtitle2" sx={{fontWeight: 700, mb: 2, color: "text.secondary"}}>
                            {group.title}
                        </Typography>

                        <Grid container spacing={1.5}>
                            {group.items.map((item) => (
                                <Grid size={{xs: 6, sm: 4, md: 3, lg: 2.4}} key={item.name}>
                                    <Box
                                        onClick={() => handleCopy(item.value, item.name)}
                                        sx={{
                                            p: 1,
                                            borderRadius: 1.5,
                                            border: "1px solid",
                                            borderColor: "divider",
                                            backgroundColor: "action.hover",
                                            cursor: "pointer",
                                            transition: "all 0.15s ease",
                                            "&:hover": {
                                                borderColor: "primary.main",
                                                transform: "translateY(-2px)"
                                            }
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                height: 44,
                                                borderRadius: 1,
                                                backgroundColor: item.value,
                                                border: "1px solid",
                                                borderColor: "divider",
                                                mb: 1
                                            }}
                                        />
                                        <Typography
                                            variant="caption"
                                            noWrap
                                            title={item.name}
                                            sx={{fontWeight: 700, display: "block", color: "text.primary", fontSize: "0.75rem"}}
                                        >
                                            {item.name}
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            noWrap
                                            title={String(item.value)}
                                            sx={{fontFamily: "monospace", color: "text.secondary", fontSize: "0.7rem"}}
                                        >
                                            {item.value || "-"}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Card>
                ))}
            </Box>
        </Box>
    );
};
