import {Box, Typography} from "@mui/material";

export const IndicatorBadge = ({children, indicator, sx, ...props}) => {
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
                borderRadius: "16px",
                px: 2,
                py: 0.5,
                ...sx,
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", mr: 1}}>
                {indicator}
            </Box>

            <Typography
                variant="body2"
                sx={{
                    fontSize: {md: 14, xs: 12},
                    fontWeight: 600,
                    color: "text.secondary",
                    letterSpacing: 0.5,
                    textTransform: "uppercase"
                }}
            >
                {children}
            </Typography>
        </Box>
    );
};
