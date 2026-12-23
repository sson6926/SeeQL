import {Box, Typography} from "@mui/material";
import {ErrorOutlineOutlined, InboxOutlined} from "@mui/icons-material";
import {DASHBOARD_MESSAGES} from "@constants/dashboardConstants.js";

export const CardEmptyState = ({message, isError = false}) => {
    const Icon = isError ? ErrorOutlineOutlined : InboxOutlined;

    return (
        <Box
            sx={{
                flex: 1,
                minHeight: 120,
                py: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
                textAlign: "center"
            }}
        >
            <Icon sx={{fontSize: 32, color: isError ? "error.main" : "text.disabled"}} />
            <Typography variant="body2" sx={{color: "text.secondary"}}>
                {isError ? DASHBOARD_MESSAGES.LOAD_ERROR : message}
            </Typography>
        </Box>
    );
};