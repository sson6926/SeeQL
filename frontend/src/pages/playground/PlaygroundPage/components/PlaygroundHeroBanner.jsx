import {Box, Button, Stack, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {Add, ArrowForward, DnsOutlined, ScheduleOutlined} from "@mui/icons-material";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";

export const PlaygroundHeroBanner = ({
    engines,
    defaultEngine,
    ttl,
    session,
    disabled,
    onAction
}) => {
    return (
        <Box
            sx={(theme) => {
                const isDark = theme.palette.mode === "dark";
                return {
                    position: "relative",
                    isolation: "isolate",
                    overflow: "hidden",
                    borderRadius: 2,
                    mb: 3,
                    p: {xs: 3, sm: 4, md: 5},
                    color: "#ffffff",
                    border: "1px solid",
                    borderColor: isDark ? alpha("#93c5fd", 0.2) : alpha("#0558f5", 0.2),
                    background: isDark
                        ? "linear-gradient(112deg, #0d1b3e, #0a3588 64%, #1558d6)"
                        : "linear-gradient(112deg, #102152, #093ea7 68%, #0558f5)"
                };
            }}
        >
            <Box
                aria-hidden="true"
                sx={{
                    position: "absolute",
                    inset: "-50%",
                    backgroundImage: "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
                    backgroundSize: "52px 52px",
                    transform: "rotate(-30deg) skew(25deg)",
                    maskImage: "linear-gradient(90deg, transparent 43%, black 75%)",
                    zIndex: -2
                }}
            />

            <Box
                aria-hidden="true"
                sx={{
                    position: "absolute",
                    right: {xs: "5%", md: "10%"},
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: 155,
                    height: 166,
                    opacity: {xs: 0.24, md: 1},
                    filter: "drop-shadow(0 28px 24px rgba(5, 25, 69, 0.53))",
                    zIndex: -1,
                    pointerEvents: "none"
                }}
            >
                {[0, 1, 2].map((index) => (
                    <Box
                        key={index}
                        component="span"
                        sx={{
                            display: "block",
                            position: "relative",
                            width: "100%",
                            height: 86,
                            mb: "-40px",
                            zIndex: 2 - index,
                            background: "linear-gradient(90deg, #6ca2ff, #3678ff 26%, #0c45bf 80%, #6eaaff)",
                            border: "1px solid #aed7ff",
                            borderRadius: "50% / 36%",
                            boxShadow: "0 10px 8px #062c89",
                            "&::before": {
                                content: '""',
                                display: "block",
                                height: 62,
                                borderRadius: "50%",
                                background: "linear-gradient(155deg, #ffffff, #8bcbff)",
                                border: "2px solid #dff8ff"
                            },
                            "&::after": {
                                content: '""',
                                position: "absolute",
                                right: 32,
                                bottom: 15,
                                height: 6,
                                width: 6,
                                borderRadius: "50%",
                                background: "#9fffea",
                                boxShadow: "0 0 9px cyan"
                            }
                        }}
                    />
                ))}
            </Box>

            <Stack
                direction="row"
                spacing={1}
                sx={{
                    alignItems: "center",
                    flexWrap: "wrap",
                    rowGap: 0.75,
                    color: "#dbeafe",
                    fontSize: "0.875rem",
                    fontWeight: 500
                }}
            >
                {engines.map((item) => (
                    <Stack
                        key={item.id}
                        direction="row"
                        spacing={0.75}
                        sx={{
                            alignItems: "center",
                            px: 1,
                            py: 0.35,
                            borderRadius: 1,
                            backgroundColor: "rgba(255, 255, 255, 0.14)",
                            border: "1px solid rgba(255, 255, 255, 0.2)"
                        }}
                    >
                        <Box
                            sx={{
                                width: 20,
                                height: 20,
                                borderRadius: 0.75,
                                backgroundColor: "rgba(255, 255, 255, 0.92)",
                                display: "grid",
                                placeItems: "center",
                                flexShrink: 0
                            }}
                        >
                            <DatabaseEngineIcon engine={item.id} label={item.displayName} size={15} />
                        </Box>
                        <span>{item.displayName}</span>
                    </Stack>
                ))}
                <span>·</span>
                <Stack direction="row" spacing={0.5} sx={{alignItems: "center"}}>
                    <ScheduleOutlined sx={{fontSize: 16}} />
                    <span>{ttl} phút</span>
                </Stack>
                <span>·</span>
                <Stack direction="row" spacing={0.5} sx={{alignItems: "center"}}>
                    <DnsOutlined sx={{fontSize: 16}} />
                    <span>{defaultEngine.diskMb ?? 50} MB</span>
                </Stack>
            </Stack>

            <Typography
                variant="h4"
                sx={{
                    fontWeight: 800,
                    fontSize: {xs: "1.875rem", sm: "2.5rem"},
                    lineHeight: 1.15,
                    letterSpacing: "-0.03em",
                    mt: 2.25,
                    mb: 1
                }}
            >
                DB Playground
            </Typography>

            <Typography
                variant="body1"
                sx={{
                    color: "#d5e3ff",
                    maxWidth: 520,
                    mb: 3
                }}
            >
                Tạo database riêng và chạy SQL trực tiếp ngay trên trình duyệt.
            </Typography>

            <Button
                variant="contained"
                disabled={disabled}
                onClick={onAction}
                startIcon={session ? <ArrowForward /> : <Add />}
                sx={{
                    backgroundColor: "#ffffff",
                    color: "#0b3fa8",
                    fontWeight: 700,
                    px: 2.5,
                    py: 1,
                    "&:hover": {
                        backgroundColor: "#e8f1ff"
                    },
                    "&.Mui-disabled": {
                        backgroundColor: "rgba(255,255,255,0.65)",
                        color: "rgba(11,63,168,0.6)"
                    }
                }}
            >
                {session ? "Mở phiên hiện tại" : "Tạo Playground"}
            </Button>
        </Box>
    );
};
