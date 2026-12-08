import {Box, Button} from "@mui/material";
import {CodeOutlined} from "@mui/icons-material";

export const EditorModeToggle = ({
    mode = "code",
    onChange,
    visualLabel = "Trực quan",
    visualShortLabel,
    visualIcon,
    codeLabel = "Trình soạn mã",
    codeShortLabel,
    compact = false
}) => {
    const buttonSx = (isActive) => ({
        borderRadius: 1,
        textTransform: "none",
        fontWeight: 600,
        boxShadow: "none",
        whiteSpace: "nowrap",
        ...(compact ? {py: 0.25} : {}),
        ...(!isActive ? {borderColor: "divider", color: "text.primary"} : {})
    });

    return (
        <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
            <Button
                size="small"
                variant={mode === "visual" ? "contained" : "outlined"}
                color={mode === "visual" ? "primary" : "inherit"}
                startIcon={visualIcon}
                onClick={() => onChange?.("visual")}
                sx={buttonSx(mode === "visual")}
            >
                {visualShortLabel ? (
                    <>
                        <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>{visualLabel}</Box>
                        <Box component="span" sx={{display: {xs: "inline", sm: "none"}}}>{visualShortLabel}</Box>
                    </>
                ) : visualLabel}
            </Button>
            <Button
                size="small"
                variant={mode === "code" ? "contained" : "outlined"}
                color={mode === "code" ? "primary" : "inherit"}
                startIcon={<CodeOutlined />}
                onClick={() => onChange?.("code")}
                sx={buttonSx(mode === "code")}
            >
                {codeShortLabel ? (
                    <>
                        <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>{codeLabel}</Box>
                        <Box component="span" sx={{display: {xs: "inline", sm: "none"}}}>{codeShortLabel}</Box>
                    </>
                ) : codeLabel}
            </Button>
        </Box>
    );
};
