import {useMemo, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    Box,
    Button,
    Card,
    CircularProgress,
    Divider,
    Pagination,
    Tab,
    Tabs,
    Typography
} from "@mui/material";
import {NotificationsNoneOutlined, NotificationsOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {getNotifications, markNotificationRead} from "@services/notificationService.js";
import {formatDateTime} from "@utils/date/dateHelpers.js";

const PAGE_SIZE = 15;

export const NotificationListPage = () => {
    useDocumentTitle("Thông báo");
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const [page, setPage] = useState(1);
    const [filterTab, setFilterTab] = useState("all");

    const {data, isLoading} = useQuery({
        queryKey: ["notifications", "list", page],
        queryFn: () => getNotifications({page: page - 1, size: PAGE_SIZE})
    });

    const markReadMutation = useMutation({
        mutationFn: markNotificationRead,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["notifications"]});
        }
    });

    const notifications = useMemo(() => {
        return Array.isArray(data?.data?.content) ? data.data.content : [];
    }, [data]);

    const filteredNotifications = useMemo(() => {
        if (filterTab === "unread") {
            return notifications.filter((n) => !n.read);
        }
        return notifications;
    }, [filterTab, notifications]);

    const totalPages = data?.data?.totalPages || 1;
    const totalElements = data?.data?.totalElements ?? notifications.length;

    const handleOpenDetail = (item) => {
        if (!item.read) {
            markReadMutation.mutate(item.id);
        }
        navigate(`/notifications/${item.id}`, {state: {notification: item}});
    };

    return (
        <Box sx={{pb: 6, maxWidth: 960, mx: "auto"}}>
            <Box sx={{mb: 3, display: "flex", alignItems: "center", gap: 1.5}}>
                <NotificationsOutlined sx={{fontSize: 28, color: "primary.main"}} />
                <Box>
                    <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                        Thông báo
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Theo dõi cập nhật mới nhất về kỳ thi và hoạt động của bạn
                    </Typography>
                </Box>
            </Box>

            <Card
                elevation={0}
                sx={{
                    borderRadius: 1.5,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    overflow: "hidden"
                }}
            >
                <Box sx={{px: 2, borderBottom: "1px solid", borderColor: "divider", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap"}}>
                    <Tabs
                        value={filterTab}
                        onChange={(_e, val) => setFilterTab(val)}
                        sx={{
                            "& .MuiTab-root": {textTransform: "none", fontWeight: 700, fontSize: "0.875rem", minHeight: 48}
                        }}
                    >
                        <Tab value="all" label={`Tất cả (${totalElements})`} />
                        <Tab value="unread" label="Chưa đọc" />
                    </Tabs>
                </Box>

                {isLoading ? (
                    <Box sx={{py: 8, display: "flex", justifyContent: "center"}}>
                        <CircularProgress size={30} />
                    </Box>
                ) : filteredNotifications.length === 0 ? (
                    <Box sx={{py: 8, px: 2, textAlign: "center"}}>
                        <NotificationsNoneOutlined sx={{fontSize: 48, color: "text.disabled", mb: 1.5}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                            Không có thông báo nào
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            {filterTab === "unread" ? "Bạn đã đọc tất cả thông báo hiện có." : "Chưa có thông báo nào được gửi tới tài khoản của bạn."}
                        </Typography>
                    </Box>
                ) : (
                    filteredNotifications.map((item, idx) => (
                        <Box key={item.id}>
                            <Box
                                onClick={() => handleOpenDetail(item)}
                                sx={{
                                    p: 2,
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: {xs: "flex-start", sm: "center"},
                                    flexDirection: {xs: "column", sm: "row"},
                                    gap: 1.5,
                                    cursor: "pointer",
                                    backgroundColor: item.read ? "transparent" : "action.hover",
                                    "&:hover": {backgroundColor: "action.selected"}
                                }}
                            >
                                <Box sx={{minWidth: 0, flex: 1}}>
                                    <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 0.5, flexWrap: "wrap"}}>
                                        <TagBadge color={item.read ? "default" : "info"} size="small">
                                            {item.read ? "Đã đọc" : "Mới"}
                                        </TagBadge>
                                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                                            {formatDateTime(item.createdAt)}
                                        </Typography>
                                    </Box>
                                    <Typography variant="body2" sx={{fontWeight: item.read ? 500 : 700, color: "text.primary"}}>
                                        {item.message}
                                    </Typography>
                                </Box>

                                <Button
                                    size="small"
                                    variant="outlined"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleOpenDetail(item);
                                    }}
                                    sx={{textTransform: "none", fontWeight: 600, borderRadius: 1, whiteSpace: "nowrap"}}
                                >
                                    Xem chi tiết
                                </Button>
                            </Box>
                            {idx < filteredNotifications.length - 1 && <Divider />}
                        </Box>
                    ))
                )}

                {totalPages > 1 && (
                    <Box sx={{p: 2, borderTop: "1px solid", borderColor: "divider", display: "flex", justifyContent: "center"}}>
                        <Pagination
                            color="primary"
                            page={page}
                            count={totalPages}
                            onChange={(_e, val) => setPage(val)}
                        />
                    </Box>
                )}
            </Card>
        </Box>
    );
};
