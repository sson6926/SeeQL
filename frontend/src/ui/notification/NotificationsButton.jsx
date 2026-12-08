import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {Badge, Box, Button, Divider, IconButton, Menu, MenuItem, Typography} from "@mui/material";
import {NotificationsOutlined} from "@mui/icons-material";
import dayjs from "dayjs";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useSocket} from "@hooks/notification/useSocket.js";
import {getNotifications, markNotificationRead} from "@services/notificationService.js";

export const NotificationsButton = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {isAuthenticated} = useAuth();
    const [anchorEl, setAnchorEl] = useState(null);

    useSocket();

    const {data} = useQuery({
        queryKey: ["notifications"],
        queryFn: () => getNotifications({page: 0, size: 20}),
        enabled: isAuthenticated,
        refetchInterval: 60000
    });

    const markReadMutation = useMutation({
        mutationFn: markNotificationRead,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        }
    });

    const notifications = Array.isArray(data?.data?.content) ? data.data.content : [];
    const unreadCount = notifications.filter((n) => !n.read).length;

    const handleOpen = (e) => setAnchorEl(e.currentTarget);
    const handleClose = () => setAnchorEl(null);

    const handleClickItem = (item) => {
        if (!item.read) {
            markReadMutation.mutate(item.id);
        }
        handleClose();
        navigate(`/notifications/${item.id}`, {state: {notification: item}});
    };

    return (
        <Box sx={{display: "flex", alignItems: "center"}}>
            <IconButton
                aria-label={`notifications, ${unreadCount} unread`}
                size="small"
                onClick={handleOpen}
                sx={{
                    width: 30,
                    height: 30,
                    p: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "text.secondary",
                    "&:hover": {color: "text.primary"}
                }}
            >
                <Badge
                    badgeContent={unreadCount}
                    color="error"
                    sx={{"& .MuiBadge-badge": {fontSize: "0.75rem", height: 16, minWidth: 16, px: 0.5}}}
                >
                    <NotificationsOutlined sx={{fontSize: 20}} />
                </Badge>
            </IconButton>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                transformOrigin={{horizontal: "right", vertical: "top"}}
                anchorOrigin={{horizontal: "right", vertical: "bottom"}}
                slotProps={{
                    paper: {
                        sx: {
                            width: {xs: 300, sm: 360},
                            maxHeight: 420,
                            display: "flex",
                            flexDirection: "column",
                            overflow: "hidden",
                            borderRadius: 1.5,
                            border: "1px solid",
                            borderColor: "divider",
                            backgroundColor: "background.paper",
                            backgroundImage: "none",
                            boxShadow: (theme) =>
                                theme.palette.mode === "dark"
                                    ? "0 10px 30px rgba(0, 0, 0, 0.5)"
                                    : "0 10px 30px rgba(0, 0, 0, 0.08)",
                            mt: 1
                        }
                    },
                    list: {
                        sx: {
                            p: 0,
                            display: "flex",
                            flexDirection: "column",
                            maxHeight: 420
                        }
                    }
                }}
            >
                <Box sx={{px: 2, py: 1.5, display: "flex", justifyContent: "space-between", alignItems: "center", flexShrink: 0}}>
                    <Typography variant="subtitle2" sx={{fontWeight: 600, lineHeight: 1.2}}>
                        Thông báo
                    </Typography>
                    {unreadCount > 0 && (
                        <Typography variant="caption" sx={{color: "primary.main", fontWeight: 600}}>
                            {unreadCount} chưa đọc
                        </Typography>
                    )}
                </Box>
                <Divider />

                <Box sx={{flex: 1, minHeight: 0, overflowY: "auto"}}>
                    {notifications.length === 0 ? (
                        <Box sx={{p: 3, textAlign: "center"}}>
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                Bạn chưa có thông báo nào.
                            </Typography>
                        </Box>
                    ) : (
                        notifications.map((n) => (
                            <MenuItem
                                key={n.id}
                                onClick={() => handleClickItem(n)}
                                sx={{
                                    py: 1.25,
                                    px: 2,
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-start",
                                    backgroundColor: n.read ? "transparent" : "action.hover",
                                    borderBottom: "1px solid",
                                    borderColor: "divider",
                                    whiteSpace: "normal",
                                    "&:last-child": {borderBottom: "none"}
                                }}
                            >
                                <Typography variant="body2" sx={{fontWeight: n.read ? 400 : 600, mb: 0.35}}>
                                    {n.message}
                                </Typography>
                                <Typography variant="caption" sx={{color: "text.secondary", fontSize: "0.75rem"}}>
                                    {dayjs(n.createdAt).format("DD/MM/YYYY HH:mm")}
                                </Typography>
                            </MenuItem>
                        ))
                    )}
                </Box>

                <Divider />
                <Box sx={{p: 1, textAlign: "center", flexShrink: 0}}>
                    <Button
                        fullWidth
                        size="small"
                        onClick={() => {
                            handleClose();
                            navigate("/notifications");
                        }}
                        sx={{textTransform: "none", fontWeight: 700, fontSize: "0.8125rem"}}
                    >
                        Xem tất cả thông báo
                    </Button>
                </Box>
            </Menu>
        </Box>
    );
};