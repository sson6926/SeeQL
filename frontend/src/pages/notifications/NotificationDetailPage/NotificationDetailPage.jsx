import {useEffect} from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {Box, Button, Card, CircularProgress, Divider, Typography} from "@mui/material";
import {ArrowBack, EmojiEventsOutlined, NotificationsOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {getNotifications, markNotificationRead} from "@services/notificationService.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";

const NOTIFICATION_TYPE_LABELS = {
    CONTEST_CREATED: "Kỳ thi mới",
    CONTEST_STARTED: "Kỳ thi bắt đầu",
    CONTEST_ENDED: "Kỳ thi kết thúc",
    CONTEST_REMINDER: "Nhắc nhở kỳ thi"
};

export const NotificationDetailPage = () => {
    useDocumentTitle("Chi tiết thông báo");
    const {id} = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const stateNotification = location.state?.notification;

    const {data, isLoading} = useQuery({
        queryKey: ["notifications", "detailLookup", id],
        queryFn: () => getNotifications({page: 0, size: 100}),
        enabled: !stateNotification
    });

    const notification = stateNotification ||
        (Array.isArray(data?.data?.content)
            ? data.data.content.find((item) => String(item.id) === String(id))
            : null);

    const {mutate: markAsRead} = useMutation({
        mutationFn: markNotificationRead,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        }
    });

    useEffect(() => {
        if (notification?.id && !notification.read) {
            markAsRead(notification.id);
        }
    }, [markAsRead, notification?.id, notification?.read]);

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

            {isLoading && !stateNotification ? (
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
                    <Box sx={{display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 1.5, mb: 2}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                            <NotificationsOutlined sx={{color: "primary.main", fontSize: 24}} />
                            <Typography variant="h6" sx={{fontWeight: 700}}>
                                {NOTIFICATION_TYPE_LABELS[notification.type] || "Thông báo hệ thống"}
                            </Typography>
                        </Box>
                        <TagBadge color="success" size="small">
                            Đã đọc
                        </TagBadge>
                    </Box>

                    <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 2}}>
                        Thời gian nhận: {formatDateTime(notification.createdAt)}
                    </Typography>

                    <Divider sx={{mb: 2.5}} />

                    <Typography variant="body1" sx={{lineHeight: 1.7, color: "text.primary", mb: 3}}>
                        {notification.message}
                    </Typography>

                    {notification.contestSlug && (
                        <Button
                            variant="contained"
                            startIcon={<EmojiEventsOutlined />}
                            onClick={() => navigate(`/contests/${notification.contestSlug}`)}
                            sx={{textTransform: "none", fontWeight: 700, borderRadius: 1.5}}
                        >
                            Xem kỳ thi liên quan
                        </Button>
                    )}
                </Card>
            )}
        </Box>
    );
};
