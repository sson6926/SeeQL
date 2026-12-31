import {useEffect, useState} from "react";
import {Link as RouterLink} from "react-router-dom";
import {Box, Button, Stack, Tooltip, Typography} from "@mui/material";
import {ArrowBack, FileDownloadOutlined, ScheduleOutlined} from "@mui/icons-material";
import {PLAYGROUND_PATHS} from "@constants/routePaths.js";
import {StatusBadge} from "@ui/badge/StatusBadge.jsx";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {IconThemeToggle} from "@ui/navbar/sub-components/ThemeToggle.jsx";

const SessionTimer = ({until}) => {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const interval = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(interval);
    }, []);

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
            <Button
                component={RouterLink}
                to={PLAYGROUND_PATHS.ROOT}
                size="small"
                startIcon={<ArrowBack sx={{fontSize: 18}} />}
                sx={{fontWeight: 700, px: 1}}
            >
                DB Playground
            </Button>

            <Stack
                direction="row"
                spacing={0.75}
                sx={{
                    alignItems: "center",
                    minWidth: 0,
                    maxWidth: {xs: 150, md: "26vw"},
                    display: {xs: "none", sm: "flex"}
                }}
            >
                <Typography variant="subtitle2" sx={{color: "text.secondary"}}>
                    /
                </Typography>
                <DatabaseEngineIcon
                    engine={session.engine || session.engineInfo?.id}
                    label={session.engineInfo?.displayName}
                    size={17}
                />
                <Typography variant="subtitle2" noWrap sx={{fontWeight: 600}}>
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
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<FileDownloadOutlined sx={{fontSize: 17}} />}
                        onClick={onExport}
                    >
                        <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>
                            Xuất .{exportExt}
                        </Box>
                    </Button>
                </Tooltip>
            )}

            <IconThemeToggle />
        </Box>
    );
};
