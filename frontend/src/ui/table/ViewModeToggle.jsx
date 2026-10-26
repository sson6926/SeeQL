import {Box, Button} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {GridView, ViewList} from "@mui/icons-material";

export const ViewModeToggle = ({viewMode = "table", onChange, sx = {}}) => {
    return (
        <Box
            sx={{
                display: {xs: "none", md: "inline-flex"},
                alignItems: "stretch",
                backgroundColor: "background.paper",
                p: 0.5,
                height: 38,
                boxSizing: "border-box",
                borderRadius: 1.5,
                gap: 0.5,
                border: "1px solid",
                borderColor: "divider",
                ...sx
            }}
        >
            <Button
                onClick={() => onChange?.("table")}
                size="small"
                startIcon={<ViewList sx={{fontSize: 16}} />}
                sx={(theme) => {
                    const isSelected = viewMode === "table";
                    const activeColor = theme.palette.mode === "dark"
                        ? theme.palette.primary.light
                        : theme.palette.primary.main;
                    const activeBgColor = theme.palette.mode === "dark"
                        ? alpha(theme.palette.primary.main, 0.16)
                        : alpha(theme.palette.primary.main, 0.1);
                    const activeHoverBgColor = theme.palette.mode === "dark"
                        ? alpha(theme.palette.primary.main, 0.22)
                        : alpha(theme.palette.primary.main, 0.14);

                    return {
                        height: "100%",
                        minHeight: 0,
                        py: 0,
                        textTransform: "none",
                        borderRadius: 1,
                        fontWeight: isSelected ? 600 : 500,
                        fontSize: "0.8125rem",
                        px: 1.5,
                        backgroundColor: isSelected ? activeBgColor : "transparent",
                        backgroundImage: "none",
                        color: isSelected ? activeColor : "text.secondary",
                        boxShadow: "none",
                        whiteSpace: "nowrap",
                        "&:hover": {
                            backgroundColor: isSelected ? activeHoverBgColor : "action.hover"
                        }
                    };
                }}
            >
                Bảng
            </Button>
            <Button
                onClick={() => onChange?.("card")}
                size="small"
                startIcon={<GridView sx={{fontSize: 16}} />}
                sx={(theme) => {
                    const isSelected = viewMode === "card";
                    const activeColor = theme.palette.mode === "dark"
                        ? theme.palette.primary.light
                        : theme.palette.primary.main;
                    const activeBgColor = theme.palette.mode === "dark"
                        ? alpha(theme.palette.primary.main, 0.16)
                        : alpha(theme.palette.primary.main, 0.1);
                    const activeHoverBgColor = theme.palette.mode === "dark"
                        ? alpha(theme.palette.primary.main, 0.22)
                        : alpha(theme.palette.primary.main, 0.14);

                    return {
                        height: "100%",
                        minHeight: 0,
                        py: 0,
                        textTransform: "none",
                        borderRadius: 1,
                        fontWeight: isSelected ? 600 : 500,
                        fontSize: "0.8125rem",
                        px: 1.5,
                        backgroundColor: isSelected ? activeBgColor : "transparent",
                        backgroundImage: "none",
                        color: isSelected ? activeColor : "text.secondary",
                        boxShadow: "none",
                        whiteSpace: "nowrap",
                        "&:hover": {
                            backgroundColor: isSelected ? activeHoverBgColor : "action.hover"
                        }
                    };
                }}
            >
                Thẻ
            </Button>
        </Box>
    );
};
