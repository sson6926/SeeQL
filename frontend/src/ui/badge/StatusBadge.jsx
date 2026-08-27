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


export const StatusBadge = ({children, status = "inactive", sx, ...props}) => {
    return (
        <IndicatorBadge
            {...props}
            sx={{...sx}}
            indicator={
                <Box sx={{width: 8, height: 8, backgroundColor: STATUS_COLORS[status], borderRadius: "50%"}}/>
            }
        >
            {children}
        </IndicatorBadge>
    )
}