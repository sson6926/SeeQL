import {Box, Typography} from "@mui/material";

export const IndicatorBadge = ({children, indicator, size = "medium", sx, ...props}) => {
    const isSmall = size === "small";

    return (
        <Box
            {...props}
            sx={{
                display: "inline-flex",
                alignItems: "center",
                verticalAlign: "middle",
                backgroundColor: "background.paper",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: isSmall ? 1 : "16px",
                px: isSmall ? 1 : 2,
                py: isSmall ? 0.25 : 0.5,
                ...sx,
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", mr: isSmall ? 0.75 : 1}}>
                {indicator}
            </Box>

            <Typography
                variant="body2"
                sx={{
                    fontSize: isSmall ? "0.75rem" : {md: 14, xs: 12},
                    fontWeight: 600,
                    lineHeight: isSmall ? 1.2 : undefined,
                    color: "text.secondary",
                    letterSpacing: isSmall ? 0.3 : 0.5,
                    textTransform: "uppercase",
                    whiteSpace: isSmall ? "nowrap" : undefined
                }}
            >
                {children}
            </Typography>
        </Box>
    );
};
