import {useEffect, useMemo, useState} from "react";
import {useNavigate} from "react-router-dom";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {
    Alert,
    Box,
    Button,
    Card,
    Checkbox,
    CircularProgress,
    Divider,
    FormControl,
    InputAdornment,
    MenuItem,
    Pagination,
    Select,
    Stack,
    Tab,
    Tabs,
    TextField,
    Typography
} from "@mui/material";
import {
    CampaignOutlined,
    DeleteOutlined,
    DoneAllOutlined,
    MarkEmailReadOutlined,
    NotificationsNoneOutlined,
    NotificationsOutlined,
    SearchOutlined
} from "@mui/icons-material";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {
    bulkDeleteNotifications,
    bulkMarkNotificationsRead,
    deleteNotification,
    getNotifications,
    getUnreadNotificationCount,
    markAllNotificationsRead,
    markNotificationRead,
    markNotificationUnread
} from "@services/notificationService.js";
import {NOTIFICATION_CATEGORY_OPTIONS} from "@utils/notification/notificationRegistry.js";
import {NotificationItem} from "@ui/notification/NotificationItem.jsx";
import {AdminSendNotificationDialog} from "@pages/notifications/components/AdminSendNotificationDialog.jsx";

const PAGE_SIZE = 15;

export const NotificationListPage = () => {
    useDocumentTitle("Thông báo");
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const {hasRole} = useAuth();
    const {showSuccess, showError} = useAppSnackbar();
    const isAdmin = hasRole(USER_ROLES.ADMIN);

    const [page, setPage] = useState(1);
    const [filterTab, setFilterTab] = useState("all");
    const [category, setCategory] = useState("");
    const [searchInput, setSearchInput] = useState("");
    const [debouncedKeyword, setDebouncedKeyword] = useState("");
    const [selectedIds, setSelectedIds] = useState([]);
    const [sendDialogOpen, setSendDialogOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedKeyword(searchInput.trim());
            setPage(1);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchInput]);

    const queryParams = useMemo(() => ({
        page: page - 1,
        size: PAGE_SIZE,
        category: category || undefined,
        read: filterTab === "unread" ? false : undefined,
        keyword: debouncedKeyword || undefined
    }), [category, debouncedKeyword, filterTab, page]);

    const {data, isLoading, isError, refetch} = useQuery({
        queryKey: ["notifications", "list", queryParams],
        queryFn: () => getNotifications(queryParams)
    });

    const {data: unreadData} = useQuery({
        queryKey: ["notifications", "unread-count"],
        queryFn: getUnreadNotificationCount
    });

    const invalidateAll = () => {
        queryClient.invalidateQueries({queryKey: ["notifications"]});
    };

    const markReadMutation = useMutation({
        mutationFn: markNotificationRead,
        onSuccess: invalidateAll
    });

    const markUnreadMutation = useMutation({
        mutationFn: markNotificationUnread,
        onSuccess: invalidateAll
    });

    const markAllReadMutation = useMutation({
        mutationFn: markAllNotificationsRead,
        onSuccess: () => {
            showSuccess("Đã đánh dấu tất cả thông báo là đã đọc.");
            setSelectedIds([]);
            invalidateAll();
        },
        onError: () => showError("Không thể đánh dấu tất cả đã đọc.")
    });

    const bulkReadMutation = useMutation({
        mutationFn: bulkMarkNotificationsRead,
        onSuccess: () => {
            showSuccess("Đã đánh dấu đã đọc các thông báo đã chọn.");
            setSelectedIds([]);
            invalidateAll();
        },
        onError: () => showError("Không thể đánh dấu đã đọc hàng loạt.")
    });

    const deleteSingleMutation = useMutation({
        mutationFn: deleteNotification,
        onSuccess: (_res, id) => {
            showSuccess("Đã xóa thông báo.");
            setSelectedIds((prev) => prev.filter((itemId) => itemId !== id));
            invalidateAll();
        },
        onError: () => showError("Không thể xóa thông báo.")
    });

    const bulkDeleteMutation = useMutation({
        mutationFn: bulkDeleteNotifications,
        onSuccess: () => {
            showSuccess("Đã xóa các thông báo đã chọn.");
            setSelectedIds([]);
            invalidateAll();
        },
        onError: () => showError("Không thể xóa hàng loạt thông báo.")
    });

    const notifications = useMemo(() => {
        return Array.isArray(data?.data?.content) ? data.data.content : [];
    }, [data]);

    const totalPages = data?.data?.totalPages || 1;
    const totalElements = data?.data?.totalElements ?? notifications.length;
    const unreadCount = Number(unreadData?.data?.unreadCount ?? 0);

    const pageIds = useMemo(() => notifications.map((item) => item.id), [notifications]);
    const selectedOnPageCount = useMemo(
        () => pageIds.filter((id) => selectedIds.includes(id)).length,
        [pageIds, selectedIds]
    );
    const allOnPageSelected = pageIds.length > 0 && selectedOnPageCount === pageIds.length;
    const someOnPageSelected = selectedOnPageCount > 0 && selectedOnPageCount < pageIds.length;

    const handleToggleSelectAll = () => {
        if (allOnPageSelected) {
            setSelectedIds((prev) => prev.filter((id) => !pageIds.includes(id)));
        } else {
            setSelectedIds((prev) => Array.from(new Set([...prev, ...pageIds])));
        }
    };

    const handleToggleSelect = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
        );
    };

    const handleOpenDetail = (item) => {
        if (!item.read) {
            markReadMutation.mutate(item.id);
        }
        navigate(`/notifications/${item.id}`, {state: {notification: item}});
    };

    const handleToggleRead = (item) => {
        if (item.read) {
            markUnreadMutation.mutate(item.id);
        } else {
            markReadMutation.mutate(item.id);
        }
    };

    return (
        <Box sx={{pb: 6, maxWidth: 980, mx: "auto"}}>
            <Box
                sx={{
                    mb: 3,
                    display: "flex",
                    alignItems: {xs: "flex-start", sm: "center"},
                    justifyContent: "space-between",
                    flexDirection: {xs: "column", sm: "row"},
                    gap: 2
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <NotificationsOutlined sx={{fontSize: 28, color: "primary.main"}} />
                    <Box>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                            Trung tâm thông báo
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            Theo dõi cập nhật về kỳ thi, bài tập, bài nộp và hệ thống
                        </Typography>
                    </Box>
                </Box>

                <Stack direction="row" spacing={1}>
                    {unreadCount > 0 && (
                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={<DoneAllOutlined sx={{fontSize: 16}} />}
                            disabled={markAllReadMutation.isPending}
                            onClick={() => markAllReadMutation.mutate()}
                            sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5}}
                        >
                            Đọc tất cả ({unreadCount})
                        </Button>
                    )}
                    {isAdmin && (
                        <Button
                            size="small"
                            variant="contained"
                            startIcon={<CampaignOutlined sx={{fontSize: 18}} />}
                            onClick={() => setSendDialogOpen(true)}
                            sx={{textTransform: "none", fontWeight: 700, borderRadius: 1.5, boxShadow: "none"}}
                        >
                            Gửi thông báo
                        </Button>
                    )}
                </Stack>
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
                <Box
                    sx={{
                        px: 2,
                        py: 1.5,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        flexDirection: {xs: "column", md: "row"},
                        gap: 1.5,
                        alignItems: {xs: "stretch", md: "center"},
                        justifyContent: "space-between"
                    }}
                >
                    <Tabs
                        value={filterTab}
                        onChange={(_e, val) => {
                            setFilterTab(val);
                            setPage(1);
                            setSelectedIds([]);
                        }}
                        sx={{
                            minHeight: 40,
                            "& .MuiTab-root": {textTransform: "none", fontWeight: 700, fontSize: "0.875rem", minHeight: 40}
                        }}
                    >
                        <Tab value="all" label={`Tất cả${filterTab === "all" ? ` (${totalElements})` : ""}`} />
                        <Tab value="unread" label={`Chưa đọc (${unreadCount})`} />
                    </Tabs>

                    <Stack direction={{xs: "column", sm: "row"}} spacing={1.25} sx={{minWidth: {md: 420}}}>
                        <TextField
                            size="small"
                            fullWidth
                            placeholder="Tìm kiếm thông báo..."
                            value={searchInput}
                            onChange={(e) => setSearchInput(e.target.value)}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                                        </InputAdornment>
                                    )
                                }
                            }}
                        />
                        <FormControl size="small" sx={{minWidth: 168}}>
                            <Select
                                displayEmpty
                                value={category}
                                onChange={(e) => {
                                    setCategory(e.target.value);
                                    setPage(1);
                                    setSelectedIds([]);
                                }}
                            >
                                {NOTIFICATION_CATEGORY_OPTIONS.map((opt) => (
                                    <MenuItem key={opt.value || "ALL"} value={opt.value}>
                                        {opt.label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Stack>
                </Box>

                {notifications.length > 0 && (
                    <Box
                        sx={{
                            px: 2,
                            py: 1,
                            borderBottom: "1px solid",
                            borderColor: "divider",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            flexWrap: "wrap",
                            gap: 1,
                            backgroundColor: selectedIds.length > 0 ? "action.selected" : "transparent"
                        }}
                    >
                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                            <Checkbox
                                size="small"
                                checked={allOnPageSelected}
                                indeterminate={someOnPageSelected}
                                onChange={handleToggleSelectAll}
                                sx={{p: 0.25}}
                            />
                            <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                                {selectedIds.length > 0
                                    ? `Đã chọn ${selectedIds.length} thông báo`
                                    : "Chọn tất cả trên trang"}
                            </Typography>
                        </Box>

                        {selectedIds.length > 0 && (
                            <Stack direction="row" spacing={1}>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    startIcon={<MarkEmailReadOutlined sx={{fontSize: 16}} />}
                                    disabled={bulkReadMutation.isPending}
                                    onClick={() => bulkReadMutation.mutate(selectedIds)}
                                    sx={{textTransform: "none", fontWeight: 600}}
                                >
                                    Đánh dấu đã đọc
                                </Button>
                                <Button
                                    size="small"
                                    color="error"
                                    variant="outlined"
                                    startIcon={<DeleteOutlined sx={{fontSize: 16}} />}
                                    disabled={bulkDeleteMutation.isPending}
                                    onClick={() => bulkDeleteMutation.mutate(selectedIds)}
                                    sx={{textTransform: "none", fontWeight: 600}}
                                >
                                    Xóa đã chọn
                                </Button>
                            </Stack>
                        )}
                    </Box>
                )}

                {isLoading ? (
                    <Box sx={{py: 8, display: "flex", justifyContent: "center"}}>
                        <CircularProgress size={30} />
                    </Box>
                ) : isError ? (
                    <Box sx={{p: 3}}>
                        <Alert
                            severity="error"
                            action={
                                <Button color="inherit" size="small" onClick={() => refetch()}>
                                    Thử lại
                                </Button>
                            }
                        >
                            Không thể tải danh sách thông báo. Vui lòng thử lại.
                        </Alert>
                    </Box>
                ) : notifications.length === 0 ? (
                    <Box sx={{py: 8, px: 2, textAlign: "center"}}>
                        <NotificationsNoneOutlined sx={{fontSize: 48, color: "text.disabled", mb: 1.5}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 0.5}}>
                            Không có thông báo nào
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            {debouncedKeyword || category
                                ? "Không tìm thấy thông báo khớp với bộ lọc hiện tại."
                                : filterTab === "unread"
                                    ? "Bạn đã đọc tất cả thông báo hiện có."
                                    : "Chưa có thông báo nào được gửi tới tài khoản của bạn."}
                        </Typography>
                    </Box>
                ) : (
                    notifications.map((item, idx) => (
                        <Box key={item.id}>
                            <NotificationItem
                                notification={item}
                                variant="list"
                                selected={selectedIds.includes(item.id)}
                                onToggleSelect={handleToggleSelect}
                                onClick={handleOpenDetail}
                                onToggleRead={handleToggleRead}
                                onDelete={(id) => deleteSingleMutation.mutate(id)}
                            />
                            {idx < notifications.length - 1 && <Divider />}
                        </Box>
                    ))
                )}

                {totalPages > 1 && (
                    <Box sx={{p: 2, borderTop: "1px solid", borderColor: "divider", display: "flex", justifyContent: "center"}}>
                        <Pagination
                            color="primary"
                            page={page}
                            count={totalPages}
                            onChange={(_e, val) => {
                                setPage(val);
                                setSelectedIds([]);
                            }}
                        />
                    </Box>
                )}
            </Card>

            {isAdmin && (
                <AdminSendNotificationDialog
                    open={sendDialogOpen}
                    onClose={() => setSendDialogOpen(false)}
                />
            )}
        </Box>
    );
};
