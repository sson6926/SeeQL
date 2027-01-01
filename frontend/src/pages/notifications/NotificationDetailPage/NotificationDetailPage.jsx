import {useEffect} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {Box, Button, Card, CircularProgress, Divider, Stack, Typography} from "@mui/material";
import {
    ArrowBack,
    DeleteOutlined,
    MarkEmailUnreadOutlined,
    NotificationsOutlined,
    OpenInNewOutlined
} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {
    deleteNotification,
    getNotificationById,
    markNotificationRead,
    markNotificationUnread
} from "@services/notificationService.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {
    getNotificationCategoryConfig,
    getNotificationTypeConfig,
    resolveNotificationTarget
} from "@utils/notification/notificationRegistry.js";

export const NotificationDetailPage = () => {
    useDocumentTitle("Chi tiết thông báo");
    const {id} = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {user} = useAuth();
    const {showSuccess, showError} = useAppSnackbar();

    const stateNotification = location.state?.notification;

    const {data, isLoading} = useQuery({
        queryKey: ["notifications", "detail", id],
        queryFn: () => getNotificationById(id),
        enabled: Boolean(id),
        initialData: stateNotification ? {data: stateNotification} : undefined
    });

    const notification = data?.data || stateNotification || null;

    const {mutate: markAsRead} = useMutation({
        mutationFn: markNotificationRead,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        }
    });

    const markUnreadMutation = useMutation({
        mutationFn: markNotificationUnread,
        onSuccess: () => {
            showSuccess("Đã đánh dấu thông báo là chưa đọc.");
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        },
        onError: () => showError("Không thể cập nhật trạng thái thông báo.")
    });

    const deleteMutation = useMutation({
        mutationFn: deleteNotification,
        onSuccess: () => {
            showSuccess("Đã xóa thông báo.");
            queryClient.invalidateQueries({queryKey: ["notifications"]});
            navigate("/notifications");
        },
        onError: () => showError("Không thể xóa thông báo.")
    });

    useEffect(() => {
        if (notification?.id && !notification.read) {
            markAsRead(notification.id);
        }
    }, [markAsRead, notification?.id, notification?.read]);

    const typeConfig = getNotificationTypeConfig(notification?.type);
    const categoryConfig = getNotificationCategoryConfig(notification?.category || typeConfig.category);
    const targetAction = resolveNotificationTarget(notification, user);

    return (
        <Box sx={{pb: 6, maxWidth: 800, mx: "auto"}}>
            <Button
                variant="text"
                color="inherit"
                startIcon={<ArrowBack sx={{fontSize: 18}} />}
                onClick={() => navigate("/notifications")}
                sx={{mb: 2, px: 0.5, textTransform: "none", fontWeight: 600, color: "text.secondary"}}
            >
                Quay lại danh sách thông báo
            </Button>

            {isLoading && !notification ? (
                <Box sx={{py: 8, display: "flex", justifyContent: "center"}}>
                    <CircularProgress size={30} />
                </Box>
            ) : !notification ? (
                <Card elevation={0} sx={{p: 5, textAlign: "center", borderRadius: 1.5, border: "1px solid", borderColor: "divider"}}>
                    <Typography variant="h6" sx={{fontWeight: 700, mb: 1}}>
                        Không tìm thấy thông báo
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary", mb: 2.5}}>
                        Thông báo này có thể đã bị xóa hoặc không thuộc tài khoản của bạn.
                    </Typography>
                    <Button variant="contained" onClick={() => navigate("/notifications")} sx={{textTransform: "none", fontWeight: 700}}>
                        Về danh sách thông báo
                    </Button>
                </Card>
            ) : (
                <Card
                    elevation={0}
                    sx={{
                        p: 3,
                        borderRadius: 1.5,
                        border: "1px solid",
                        borderColor: "divider",
                        backgroundColor: "background.paper"
                    }}
                >
                    <Box sx={{display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5, mb: 1.5}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                            <NotificationsOutlined sx={{color: "primary.main", fontSize: 24}} />
                            <Typography variant="h6" sx={{fontWeight: 700}}>
                                {notification.title || typeConfig.label}
                            </Typography>
                        </Box>
                        <Stack direction="row" spacing={1}>
                            <TagBadge color={typeConfig.badgeColor || categoryConfig.color} size="small">
                                {categoryConfig.label}
                            </TagBadge>
                            <TagBadge color={notification.read ? "success" : "info"} size="small">
                                {notification.read ? "Đã đọc" : "Chưa đọc"}
                            </TagBadge>
                        </Stack>
                    </Box>

                    <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 2}}>
                        Thời gian nhận: {formatDateTime(notification.createdAt)}
                        {notification.readAt ? ` • Đã đọc lúc: ${formatDateTime(notification.readAt)}` : ""}
                    </Typography>

                    <Divider sx={{mb: 2.5}} />

                    <Typography variant="body2" sx={{lineHeight: 1.7, color: "text.primary", whiteSpace: "pre-line"}}>
                        {notification.message}
                    </Typography>

                    <Stack direction="row" spacing={1.25} flexWrap="wrap" useFlexGap sx={{mt: 3}}>
                        {targetAction && (
                            <Button
                                variant="contained"
                                size="small"
                                endIcon={<OpenInNewOutlined sx={{fontSize: 16}} />}
                                onClick={() => navigate(targetAction.path)}
                                sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5, boxShadow: "none"}}
                            >
                                {targetAction.label}
                            </Button>
                        )}
                        {notification.read && (
                            <Button
                                variant="outlined"
                                size="small"
                                startIcon={<MarkEmailUnreadOutlined sx={{fontSize: 16}} />}
                                disabled={markUnreadMutation.isPending}
                                onClick={() => markUnreadMutation.mutate(notification.id)}
                                sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5}}
                            >
                                Đánh dấu chưa đọc
                            </Button>
                        )}
                        <Button
                            variant="outlined"
                            color="error"
                            size="small"
                            startIcon={<DeleteOutlined sx={{fontSize: 16}} />}
                            disabled={deleteMutation.isPending}
                            onClick={() => deleteMutation.mutate(notification.id)}
                            sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5}}
                        >
                            Xóa thông báo
                        </Button>
                    </Stack>
                </Card>
            )}
        </Box>
    );
};
