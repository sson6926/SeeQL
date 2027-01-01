import {useEffect, useRef} from "react";
import {Box} from "@mui/material";
import {DatabaseIcon} from "@animateicons/react/lucide/database-icon";

export const AnimatedDatabaseIcon = ({
    size = 44,
    duration = 1,
    pauseMs = 250,
    color = "currentColor",
    sx,
    ...props
}) => {
    const iconRef = useRef(null);

    useEffect(() => {
        let cancelled = false;
        let timer = null;
        const handle = iconRef.current;

        const play = async () => {
            while (!cancelled) {
                const current = iconRef.current;
                if (!current) break;
                await current.startAnimation();
                if (cancelled) break;
                await new Promise((resolve) => {
                    timer = setTimeout(resolve, pauseMs);
                });
                if (cancelled) break;
                await current.stopAnimation();
            }
        };

        play();

        return () => {
            cancelled = true;
            clearTimeout(timer);
            handle?.stopAnimation();
        };
    }, [duration, pauseMs]);

    return (
        <Box
            component="span"
            role="img"
            aria-label="Đang tải cơ sở dữ liệu"
            sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                lineHeight: 0,
                color,
                flexShrink: 0,
                "& svg": {display: "block", overflow: "visible"},
                ...sx
            }}
            {...props}
        >
            <DatabaseIcon
                ref={iconRef}
                size={size}
                duration={duration}
                style={{display: "inline-flex", alignItems: "center", justifyContent: "center", lineHeight: 0}}
            />
        </Box>
    );
};
