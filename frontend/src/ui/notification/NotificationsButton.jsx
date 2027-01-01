import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {Badge, Box, Button, Divider, IconButton, Menu, Typography} from "@mui/material";
import {DoneAllOutlined, NotificationsOutlined} from "@mui/icons-material";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useSocket} from "@hooks/notification/useSocket.js";
import {
    getNotifications,
    getUnreadNotificationCount,
    markAllNotificationsRead,
    markNotificationRead
} from "@services/notificationService.js";
import {NotificationItem} from "@ui/notification/NotificationItem.jsx";

export const NotificationsButton = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {isAuthenticated} = useAuth();
    const [anchorEl, setAnchorEl] = useState(null);

    useSocket();

    const {data: unreadData} = useQuery({
        queryKey: ["notifications", "unread-count"],
        queryFn: getUnreadNotificationCount,
        enabled: isAuthenticated,
        refetchInterval: 15000
    });

    const {data: listData} = useQuery({
        queryKey: ["notifications", "bell"],
        queryFn: () => getNotifications({page: 0, size: 10}),
        enabled: isAuthenticated,
        refetchInterval: 15000
    });

    const markReadMutation = useMutation({
        mutationFn: markNotificationRead,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        }
    });

    const markAllReadMutation = useMutation({
        mutationFn: markAllNotificationsRead,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        }
    });

    const notifications = Array.isArray(listData?.data?.content) ? listData.data.content : [];
    const unreadCount = Number(unreadData?.data?.unreadCount ?? 0);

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
                    max={99}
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
                            width: {xs: 310, sm: 380},
                            maxHeight: 460,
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
                            maxHeight: 460
                        }
                    }
                }}
            >
                <Box
                    sx={{
                        px: 2,
                        py: 1.5,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 1,
                        flexShrink: 0
                    }}
                >
                    <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                        <Typography variant="subtitle2" sx={{fontWeight: 700, lineHeight: 1.2}}>
                            Thông báo
                        </Typography>
                        {unreadCount > 0 && (
                            <Typography variant="caption" sx={{color: "primary.main", fontWeight: 700}}>
                                {unreadCount} mới
                            </Typography>
                        )}
                    </Box>
                    {unreadCount > 0 && (
                        <Button
                            size="small"
                            startIcon={<DoneAllOutlined sx={{fontSize: 15}} />}
                            disabled={markAllReadMutation.isPending}
                            onClick={() => markAllReadMutation.mutate()}
                            sx={{textTransform: "none", fontWeight: 600, fontSize: "0.75rem", py: 0.25, px: 0.75}}
                        >
                            Đọc tất cả
                        </Button>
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
                        notifications.map((item) => (
                            <NotificationItem
                                key={item.id}
                                notification={item}
                                variant="compact"
                                onClick={handleClickItem}
                            />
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
