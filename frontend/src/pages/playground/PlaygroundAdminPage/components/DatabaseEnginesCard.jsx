import {Box, Paper, Stack, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";

export const DatabaseEnginesCard = ({
    engines,
    sessions,
    defaultEngine,
    defaultSettings,
    isOffline
}) => {
    const countByEngine = sessions.reduce((acc, row) => {
        const key = row.engine || defaultEngine;
        acc[key] = (acc[key] || 0) + 1;
        return acc;
    }, {});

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
            <Typography variant="subtitle2" sx={{fontWeight: 700, mb: 1.5}}>
                Hệ quản trị CSDL
            </Typography>

            <Stack spacing={1.25} sx={{flex: 1, justifyContent: "center"}}>
                {engines.map((engine) => {
                    const activeCount = countByEngine[engine.id] || 0;
                    const limits = engine.limits || defaultSettings;
                    const isDefault = engine.id === defaultEngine;

                    return (
                        <Stack
                            key={engine.id}
                            direction="row"
                            spacing={1.25}
                            sx={{
                                alignItems: "center",
                                px: 1.25,
                                py: 1,
                                borderRadius: 1.25,
                                border: "1px solid",
                                borderColor: "divider",
                                backgroundColor: "action.hover"
                            }}
                        >
                            <DatabaseEngineIcon engine={engine.id} label={engine.displayName} size={20} />

                            <Box sx={{minWidth: 0, flex: 1}}>
                                <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                                    <Typography variant="body2" sx={{fontWeight: 600}} noWrap>
                                        {engine.displayName}
                                    </Typography>
                                    {isDefault && (
                                        <Box
                                            component="span"
                                            sx={(theme) => ({
                                                px: 0.75,
                                                py: 0.1,
                                                borderRadius: 0.75,
                                                fontSize: "0.68rem",
                                                fontWeight: 600,
                                                color: "primary.main",
                                                backgroundColor: alpha(
                                                    theme.palette.primary.main,
                                                    theme.palette.mode === "dark" ? 0.18 : 0.1
                                                )
                                            })}
                                        >
                                            Mặc định
                                        </Box>
                                    )}
                                </Stack>
                                <Typography variant="caption" sx={{color: "text.secondary", display: "block"}} noWrap>
                                    {activeCount} phiên · {limits.ttl}p · {limits.cpu}% CPU · {limits.memory} MiB
                                </Typography>
                            </Box>

                            <Stack direction="row" spacing={0.625} sx={{alignItems: "center", flexShrink: 0}}>
                                <Box
                                    sx={{
                                        width: 7,
                                        height: 7,
                                        borderRadius: "50%",
                                        backgroundColor: isOffline || engine.acceptingSessions === false
                                            ? "warning.main"
                                            : "success.main"
                                    }}
                                />
                                <Typography
                                    variant="caption"
                                    sx={{
                                        fontWeight: 600,
                                        color: isOffline || engine.acceptingSessions === false
                                            ? "warning.main"
                                            : "success.main"
                                    }}
                                >
                                    {isOffline
                                        ? "Mất kết nối"
                                        : engine.acceptingSessions === false
                                            ? "Tạm ngưng"
                                            : "Sẵn sàng"}
                                </Typography>
                            </Stack>
                        </Stack>
                    );
                })}
            </Stack>
        </Paper>
    );
};
