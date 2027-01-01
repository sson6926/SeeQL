import {useEffect, useState} from "react";
import {Link as RouterLink} from "react-router-dom";
import {Box, Stack, Tooltip, Typography} from "@mui/material";
import {ScheduleOutlined} from "@mui/icons-material";
import {ArrowLeftIcon} from "@animateicons/react/lucide/arrow-left-icon";
import {DownloadIcon} from "@animateicons/react/lucide/download-icon";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";
import {StatusBadge} from "@ui/badge/StatusBadge.jsx";
import {IconThemeToggle} from "@ui/navbar/sub-components/ThemeToggle.jsx";
import {HoverAnimatedButton} from "./HoverAnimatedButton.jsx";

const SessionTimer = ({until}) => {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const interval = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(interval);
    }, []);

    if (!until) {
        return null;
    }

    const left = Math.max(0, Math.ceil((until - now) / 1000));
    const isLow = left <= 300;

    return (
        <Stack
            direction="row"
            spacing={0.5}
            sx={{
                alignItems: "center",
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
                color: isLow ? "warning.main" : "text.primary"
            }}
        >
            <ScheduleOutlined sx={{fontSize: 16}} />
            <Typography variant="body2" sx={{fontWeight: 700, color: "inherit"}}>
                {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
            </Typography>
        </Stack>
    );
};

export const WorkspaceHeader = ({
    session,
    exportExt,
    canExport,
    onExport
}) => {
    return (
        <Box
            component="header"
            sx={{
                minHeight: 56,
                px: {xs: 1.5, md: 2.5},
                borderBottom: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                display: "flex",
                alignItems: "center",
                gap: {xs: 1, md: 2},
                flexShrink: 0
            }}
        >
            <Stack direction="row" spacing={1} sx={{alignItems: "center", minWidth: 0}}>
                <HoverAnimatedButton
                    component={RouterLink}
                    to={PLAYGROUND_PATHS.ROOT}
                    size="small"
                    icon={ArrowLeftIcon}
                    iconSize={16}
                    sx={{fontWeight: 700, fontSize: "0.875rem", px: 0.75}}
                >
                    DB Playground
                </HoverAnimatedButton>

                <Typography
                    component="span"
                    aria-hidden="true"
                    sx={{
                        color: "text.disabled",
                        fontSize: "0.875rem",
                        fontWeight: 500,
                        userSelect: "none",
                        display: {xs: "none", sm: "inline"}
                    }}
                >
                    /
                </Typography>

                <Typography
                    variant="subtitle2"
                    noWrap
                    sx={{
                        fontWeight: 600,
                        maxWidth: {xs: 120, md: "26vw"},
                        display: {xs: "none", sm: "block"}
                    }}
                >
                    {session.name}
                </Typography>
            </Stack>

            <Box sx={{display: {xs: "none", md: "inline-flex"}}}>
                <StatusBadge size="small" status="success">
                    Online
                </StatusBadge>
            </Box>

            <Box sx={{flex: 1}} />

            <SessionTimer until={session.until} />

            {canExport && (
                <Tooltip title={`Xuất file .${exportExt}`}>
                    <HoverAnimatedButton
                        size="small"
                        variant="outlined"
                        icon={DownloadIcon}
                        iconSize={16}
                        onClick={onExport}
                    >
                        <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>
                            Xuất .{exportExt}
                        </Box>
                    </HoverAnimatedButton>
                </Tooltip>
            )}

            <IconThemeToggle />
        </Box>
    );
};
