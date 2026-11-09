import {useNavigate} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {ChevronRight, SecurityOutlined} from "@mui/icons-material";
import {ADMIN_PATHS} from "@constants/routePaths.js";

const EVENT_DOT_COLORS = {
    warning: "warning.main",
    success: "success.main",
    primary: "primary.main",
    error: "error.main",
    default: "text.secondary"
};

export const AdminAuditLogsCard = ({recentAuditLogs = []}) => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                p: {xs: 2, sm: 2.5},
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                backgroundImage: "none",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 2
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: 0.5
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <SecurityOutlined sx={{color: "primary.main", fontSize: 22, flexShrink: 0}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Nhật ký hoạt động hệ thống
                    </Typography>
                </Box>
                <Button
                    size="small"
                    onClick={() => navigate(ADMIN_PATHS.AUDIT_LOGS)}
                    endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.8125rem",
                        color: "primary.main",
                        p: 0,
                        minWidth: "auto",
                        whiteSpace: "nowrap",
                        "&:hover": {backgroundColor: "transparent", color: "primary.light"}
                    }}
                >
                    Xem tất cả nhật ký
                </Button>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.25,
                    maxHeight: 250,
                    overflowY: "auto",
                    pr: 0.5,
                    "&::-webkit-scrollbar": {width: 4},
                    "&::-webkit-scrollbar-track": {backgroundColor: "transparent"},
                    "&::-webkit-scrollbar-thumb": {
                        backgroundColor: "rgba(148, 163, 184, 0.3)",
                        borderRadius: 99,
                        "&:hover": {backgroundColor: "rgba(148, 163, 184, 0.6)"}
                    }
                }}
            >
                {recentAuditLogs.map((log) => {
                    const dotColor = EVENT_DOT_COLORS[log.badgeColor] || EVENT_DOT_COLORS.default;

                    return (
                        <Box
                            key={log.id}
                            sx={{
                                p: 1.5,
                                borderRadius: 1,
                                border: "1px solid",
                                borderColor: "divider",
                                display: "flex",
                                flexDirection: {xs: "column", sm: "row"},
                                justifyContent: "space-between",
                                alignItems: {xs: "flex-start", sm: "center"},
                                gap: 1
                            }}
                        >
                            <Box sx={{display: "flex", alignItems: "center", gap: 1.25, minWidth: 0, flex: 1}}>
                                <Box
                                    sx={{
                                        width: 8,
                                        height: 8,
                                        borderRadius: "50%",
                                        backgroundColor: dotColor,
                                        flexShrink: 0
                                    }}
                                />
                                <Box sx={{minWidth: 0}}>
                                    <Typography variant="body2" sx={{fontWeight: 600}} noWrap>
                                        {log.action}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary", display: "block"}} noWrap>
                                        bởi {log.performedBy}
                                    </Typography>
                                </Box>
                            </Box>

                            <Typography
                                variant="caption"
                                sx={{
                                    color: "text.secondary",
                                    fontSize: "0.75rem",
                                    whiteSpace: "nowrap",
                                    flexShrink: 0,
                                    alignSelf: {xs: "flex-end", sm: "center"}
                                }}
                            >
                                {log.timeAgo}
                            </Typography>
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};