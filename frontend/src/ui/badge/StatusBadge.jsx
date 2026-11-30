import {IndicatorBadge} from "@ui/badge/IndicatorBadge.jsx";
import {Box} from "@mui/material";

const STATUS_COLORS = {
    success: "success.main",
    warning: "warning.main",
    error: "error.main",
    pending: "warning.main",
    info: "info.main",
    inactive: "text.disabled",
};


export const StatusBadge = ({children, status = "inactive", size = "medium", sx, ...props}) => {
    const dotSize = size === "small" ? 6 : 8;

    return (
        <IndicatorBadge
            {...props}
            size={size}
            sx={{...sx}}
            indicator={
                <Box sx={{width: dotSize, height: dotSize, backgroundColor: STATUS_COLORS[status], borderRadius: "50%"}}/>
            }
        >
            {children}
        </IndicatorBadge>
    );
};