import {Box, Paper, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";

export const FeatureCard = ({icon, title, description, children}) => {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 4,
                borderRadius: 3,
                border: "1px solid",
                borderColor: "divider",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                overflow: "hidden",
                backgroundColor: "background.paper",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: (theme) =>
                        theme.palette.mode === "dark"
                            ? "0 12px 24px rgba(0,0,0,0.4)"
                            : "0 12px 24px rgba(0,0,0,0.05)",
                }
            }}
        >
            <Box
                sx={{
                    position: "absolute",
                    bottom: -15,
                    right: -15,
                    opacity: 0.05,
                    transform: "scale(10) rotate(-15deg)",
                    transformOrigin: "center center",
                    pointerEvents: "none",
                    zIndex: 0,
                    color: "primary.main"
                }}
            >
                {icon}
            </Box>

            <Box sx={{display: "flex", alignItems: "center", gap: 2, mb: 3, position: "relative", zIndex: 1}}>
                <Box
                    sx={(theme) => ({
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "start",
                        borderRadius: 2,
                        backgroundColor: alpha(theme.palette.primary.main, 0.1),
                        color: "primary.main",
                        p: 1,
                        flexShrink: 0
                    })}
                >
                    {icon}
                </Box>

                <Typography variant="h6" sx={{fontWeight: 600}}>
                    {title}
                </Typography>
            </Box>

            <Typography
                variant="body2"
                sx={{color: "text.secondary", lineHeight: 1.6, mb: 3, flexGrow: 1, position: "relative", zIndex: 1}}
            >
                {description}
            </Typography>

            <Box sx={{position: "relative", zIndex: 1}}>
                {children}
            </Box>
        </Paper>
    );
};
