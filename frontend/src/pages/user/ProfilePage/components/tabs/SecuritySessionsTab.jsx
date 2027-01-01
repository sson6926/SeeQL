import {useState} from "react";
import {
    Alert,
    Box,
    Button,
    Card,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    Skeleton,
    Stack,
    Typography
} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    ComputerOutlined,
    DevicesOtherOutlined,
    DevicesOutlined,
    LogoutOutlined,
    RefreshOutlined,
    SmartphoneOutlined,
    TabletMacOutlined,
    WarningAmberOutlined
} from "@mui/icons-material";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {ChangePasswordCard} from "../ChangePasswordCard.jsx";
import {useUserSessions} from "../../hooks/useUserSessions.js";

const formatRelativeActivity = (dateString) => {
    if (!dateString) return "—";
    const parsed = new Date(dateString);
    if (Number.isNaN(parsed.getTime())) return dateString;
    const diffSec = Math.floor((Date.now() - parsed.getTime()) / 1000);
    if (diffSec < 60) return "Hoạt động vừa xong";
    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `Hoạt động ${diffMin} phút trước`;
    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `Hoạt động ${diffHour} giờ trước`;
    const diffDay = Math.floor(diffHour / 24);
    if (diffDay < 7) return `Hoạt động ${diffDay} ngày trước`;
    return `Hoạt động lúc ${formatDateTime(dateString)}`;
};

const renderDeviceIcon = (deviceType) => {
    switch (deviceType) {
        case "DESKTOP":
            return <ComputerOutlined sx={{fontSize: 22}} />;
        case "MOBILE":
            return <SmartphoneOutlined sx={{fontSize: 22}} />;
        case "TABLET":
            return <TabletMacOutlined sx={{fontSize: 22}} />;
        default:
            return <DevicesOtherOutlined sx={{fontSize: 22}} />;
    }
};

export const SecuritySessionsTab = ({
    isActive = true,
    isChangingPassword = false,
    onChangePassword
}) => {
    const [confirmLogoutOthersOpen, setConfirmLogoutOthersOpen] = useState(false);

    const {
        sessions,
        otherSessionsCount,
        isLoading,
        isFetching,
        isError,
        refetch,
        revokingFamilyId,
        isLoggingOutOthers,
        handleRevokeSession,
        handleLogoutOthers
    } = useUserSessions({enabled: isActive});

    const handleConfirmLogoutOthers = async () => {
        try {
            await handleLogoutOthers();
            setConfirmLogoutOthersOpen(false);
        } catch {
            // Error snackbar handled in hook
        }
    };

    return (
        <Stack spacing={2.5}>
            <ChangePasswordCard
                onConfirm={onChangePassword}
                loading={isChangingPassword}
            />

            <Card
                elevation={0}
                sx={{
                    p: {xs: 2.5, sm: 3},
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper"
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: {xs: "column", sm: "row"},
                        justifyContent: "space-between",
                        alignItems: {xs: "flex-start", sm: "center"},
                        gap: 2,
                        mb: 2.5
                    }}
                >
                    <Box>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                            <DevicesOutlined sx={{color: "primary.main", fontSize: 22}} />
                            <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                                Thiết bị & Phiên đăng nhập
                            </Typography>
                            {!isLoading && sessions.length > 0 && (
                                <Chip
                                    size="small"
                                    label={`${sessions.length} phiên`}
                                    sx={{
                                        height: 22,
                                        fontSize: "0.75rem",
                                        fontWeight: 600,
                                        backgroundColor: "action.hover"
                                    }}
                                />
                            )}
                        </Box>
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                            Quản lý các trình duyệt và thiết bị đang đăng nhập vào tài khoản của bạn.
                        </Typography>
                    </Box>

                    <Box sx={{display: "flex", alignItems: "center", gap: 1, flexShrink: 0}}>
                        <Button
                            size="small"
                            variant="text"
                            startIcon={<RefreshOutlined sx={{fontSize: 17}} />}
                            onClick={() => refetch()}
                            disabled={isFetching}
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                fontWeight: 600,
                                color: "text.secondary"
                            }}
                        >
                            Làm mới
                        </Button>
                        <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            startIcon={<LogoutOutlined sx={{fontSize: 17}} />}
                            disabled={otherSessionsCount === 0 || isLoggingOutOthers}
                            onClick={() => setConfirmLogoutOthersOpen(true)}
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                fontWeight: 600
                            }}
                        >
                            Đăng xuất thiết bị khác
                        </Button>
                    </Box>
                </Box>

                {isLoading ? (
                    <Stack spacing={1.5}>
                        {[1, 2].map((idx) => (
                            <Skeleton
                                key={idx}
                                variant="rounded"
                                height={74}
                                sx={{borderRadius: 1.5}}
                            />
                        ))}
                    </Stack>
                ) : isError ? (
                    <Alert
                        severity="error"
                        action={
                            <Button color="inherit" size="small" onClick={() => refetch()}>
                                Thử lại
                            </Button>
                        }
                        sx={{borderRadius: 1.5}}
                    >
                        Không thể tải danh sách phiên đăng nhập.
                    </Alert>
                ) : sessions.length === 0 ? (
                    <Box sx={{py: 4, textAlign: "center"}}>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            Chưa ghi nhận phiên đăng nhập nào đang hoạt động.
                        </Typography>
                    </Box>
                ) : (
                    <Stack divider={<Divider flexItem />} spacing={0}>
                        {sessions.map((session) => {
                            const isRevoking = revokingFamilyId === session.familyId;
                            const deviceTitle = session.os && session.os !== "Không xác định"
                                ? `${session.browser} trên ${session.os}`
                                : (session.browser || "Trình duyệt không xác định");

                            return (
                                <Box
                                    key={session.familyId}
                                    sx={{
                                        py: 2,
                                        "&:first-of-type": {pt: 0.5},
                                        "&:last-of-type": {pb: 0.5},
                                        display: "flex",
                                        flexDirection: {xs: "column", sm: "row"},
                                        alignItems: {xs: "flex-start", sm: "center"},
                                        justifyContent: "space-between",
                                        gap: 2
                                    }}
                                >
                                    <Box sx={{display: "flex", alignItems: "flex-start", gap: 1.75, minWidth: 0}}>
                                        <Box
                                            sx={(theme) => ({
                                                width: 42,
                                                height: 42,
                                                borderRadius: 1.5,
                                                flexShrink: 0,
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                color: session.current ? "success.main" : "text.secondary",
                                                backgroundColor: session.current
                                                    ? alpha(theme.palette.success.main, 0.12)
                                                    : theme.palette.action.hover
                                            })}
                                        >
                                            {renderDeviceIcon(session.deviceType)}
                                        </Box>

                                        <Box sx={{minWidth: 0}}>
                                            <Box sx={{display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                                                <Typography variant="body2" sx={{fontWeight: 700, color: "text.primary"}}>
                                                    {deviceTitle}
                                                </Typography>
                                                {session.current && (
                                                    <Chip
                                                        size="small"
                                                        label="Thiết bị này"
                                                        color="success"
                                                        variant="outlined"
                                                        sx={{
                                                            height: 22,
                                                            fontSize: "0.7rem",
                                                            fontWeight: 700
                                                        }}
                                                    />
                                                )}
                                            </Box>

                                            <Typography variant="caption" sx={{color: "text.secondary", display: "block", mt: 0.4}}>
                                                {session.ipAddress ? `IP: ${session.ipAddress}` : "IP: Không xác định"}
                                                {" • "}
                                                {formatRelativeActivity(session.lastActiveAt)}
                                            </Typography>

                                            <Typography variant="caption" sx={{color: "text.disabled", display: "block", mt: 0.15}}>
                                                Đăng nhập lúc {formatDateTime(session.createdAt)}
                                            </Typography>
                                        </Box>
                                    </Box>

                                    {!session.current && (
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            color="error"
                                            disabled={isRevoking || isLoggingOutOthers}
                                            onClick={() => handleRevokeSession(session.familyId)}
                                            startIcon={isRevoking ? <CircularProgress size={14} color="inherit" /> : null}
                                            sx={{
                                                borderRadius: 1.25,
                                                textTransform: "none",
                                                fontWeight: 600,
                                                flexShrink: 0
                                            }}
                                        >
                                            {isRevoking ? "Đang đăng xuất..." : "Đăng xuất"}
                                        </Button>
                                    )}
                                </Box>
                            );
                        })}
                    </Stack>
                )}
            </Card>

            <Dialog
                open={confirmLogoutOthersOpen}
                onClose={() => !isLoggingOutOthers && setConfirmLogoutOthersOpen(false)}
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: 2.5,
                            maxWidth: 460,
                            width: "100%",
                            p: 2.5,
                            backgroundColor: "background.paper",
                            backgroundImage: "none",
                            border: "1px solid",
                            borderColor: "divider"
                        }
                    }
                }}
            >
                <DialogTitle sx={{display: "flex", alignItems: "center", gap: 1.25, p: 0, mb: 1.5, fontWeight: 700, fontSize: "1.05rem"}}>
                    <WarningAmberOutlined sx={{color: "error.main"}} />
                    Đăng xuất tất cả thiết bị khác?
                </DialogTitle>
                <DialogContent sx={{p: 0, mb: 2.5}}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Tất cả {otherSessionsCount} phiên đăng nhập trên các thiết bị khác sẽ bị thu hồi ngay lập tức. Phiên hiện tại trên thiết bị này vẫn được giữ nguyên.
                    </Typography>
                </DialogContent>
                <DialogActions sx={{p: 0, gap: 1}}>
                    <Button
                        variant="text"
                        disabled={isLoggingOutOthers}
                        onClick={() => setConfirmLogoutOthersOpen(false)}
                        sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 600, color: "text.secondary"}}
                    >
                        Hủy
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        disabled={isLoggingOutOthers}
                        onClick={handleConfirmLogoutOthers}
                        sx={{borderRadius: 1.5, textTransform: "none", fontWeight: 600, boxShadow: "none"}}
                    >
                        {isLoggingOutOthers ? "Đang xử lý..." : "Đăng xuất thiết bị khác"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Stack>
    );
};
