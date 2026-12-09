import {Box, Button, Typography} from "@mui/material";

export const DashboardProblemItem = ({badges, title, meta, description, actionLabel, actionIcon, onAction}) => (
    <Box
        sx={{
            p: 1.5,
            borderRadius: 1,
            border: "1px solid",
            borderColor: "divider",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2
        }}
    >
        <Box sx={{minWidth: 0}}>
            {badges && (
                <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 0.75}}>
                    {badges}
                </Box>
            )}
            <Typography variant="body2" sx={{fontWeight: 700, mb: 0.5}} noWrap>
                {title}
            </Typography>
            <Box sx={{display: "flex", alignItems: "center", gap: 1.25, flexWrap: "wrap"}}>
                {meta}
            </Box>
            {description && (
                <Typography variant="caption" component="p" sx={{color: "text.secondary", mt: 0.5}}>
                    {description}
                </Typography>
            )}
        </Box>
        <Button
            size="small"
            variant="outlined"
            onClick={onAction}
            startIcon={actionIcon}
            sx={{
                borderRadius: 1,
                textTransform: "none",
                fontWeight: 600,
                borderColor: "divider",
                color: "text.primary",
                px: 1.5,
                py: 0.5,
                flexShrink: 0,
                "&:hover": {borderColor: "text.secondary", backgroundColor: "action.hover"}
            }}
        >
            {actionLabel}
        </Button>
    </Box>
);