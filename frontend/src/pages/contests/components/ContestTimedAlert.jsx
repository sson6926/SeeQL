import {useEffect, useState} from "react";
import {Alert} from "@mui/material";
import {CONTEST_NOTICE_DISPLAY_MS} from "@constants/contestConstants.js";

export const ContestTimedAlert = ({triggerKey = 0, severity = "info", sx, children}) => {
    const [dismissedKey, setDismissedKey] = useState(0);
    const isVisible = triggerKey > 0 && dismissedKey !== triggerKey;

    useEffect(() => {
        if (!isVisible) return undefined;
        const timer = setTimeout(() => setDismissedKey(triggerKey), CONTEST_NOTICE_DISPLAY_MS);
        return () => clearTimeout(timer);
    }, [isVisible, triggerKey]);

    if (!isVisible) return null;

    return (
        <Alert severity={severity} sx={{borderRadius: 1.5, ...sx}}>
            {children}
        </Alert>
    );
};