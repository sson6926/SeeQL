import {Box, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {Close} from "@mui/icons-material";

export const TagBadge = ({
    children,
    color = "default",
    size = "medium",
    onDelete,
    sx,
    ...props
}) => {
    const isSmall = size === "small";

    return (
        <Box
            {...props}
            sx={(theme) => {
                const alertStyle = theme.palette.alert?.[color] || theme.palette.alert?.default;
                const textColor = alertStyle?.color || "inherit";

                return {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.5,
                    borderRadius: 1,
                    px: isSmall ? 1 : 1.25,
                    py: isSmall ? 0.25 : 0.35,
                    backgroundColor: alertStyle?.backgroundColor,
                    color: textColor,
                    border: "1px solid",
                    borderColor: alertStyle?.borderColor || (textColor !== "inherit" ? alpha(textColor, 0.3) : "divider"),
                    ...sx
                };
            }}
        >
            <Typography
                variant="caption"
                sx={{
                    fontSize: isSmall ? "0.75rem" : "0.8125rem",
                    fontWeight: 600,
                    lineHeight: 1.2,
                    color: "inherit",
                    letterSpacing: 0.3,
                    textTransform: "uppercase",
                    whiteSpace: "nowrap"
                }}
            >
                {children}
            </Typography>

            {onDelete && (
                <Close
                    onClick={(e) => {
                        e.stopPropagation();
                        onDelete(e);
                    }}
                    sx={{
                        fontSize: isSmall ? 14 : 16,
                        cursor: "pointer",
                        opacity: 0.7,
                        borderRadius: 1,
                        ml: 0.25,
                        "&:hover": {
                            opacity: 1,
                            backgroundColor: "action.hover"
                        }
                    }}
                />
            )}
        </Box>
    );
};
