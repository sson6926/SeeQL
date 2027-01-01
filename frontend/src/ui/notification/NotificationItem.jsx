import {Box, Checkbox, IconButton, Tooltip, Typography} from "@mui/material";
import {DeleteOutlined, MarkEmailReadOutlined, MarkEmailUnreadOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {
    formatNotificationRelativeTime,
    getNotificationCategoryConfig,
    getNotificationTypeConfig
} from "@utils/notification/notificationRegistry.js";

export const NotificationItem = ({
    notification,
    variant = "list",
    selected = false,
    onToggleSelect,
    onClick,
    onToggleRead,
    onDelete
}) => {
    const isUnread = !notification.read;
    const typeConfig = getNotificationTypeConfig(notification.type);
    const categoryConfig = getNotificationCategoryConfig(notification.category || typeConfig.category);
    const displayTitle = notification.title || typeConfig.label;
    const relativeTime = formatNotificationRelativeTime(notification.createdAt);

    if (variant === "compact") {
        return (
            <Box
                onClick={() => onClick?.(notification)}
                sx={{
                    py: 1.25,
                    px: 2,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1.25,
                    backgroundColor: isUnread ? "action.hover" : "transparent",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    "&:hover": {backgroundColor: "action.selected"},
                    "&:last-child": {borderBottom: "none"}
                }}
            >
                <Box
                    sx={{
                        mt: 0.75,
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        flexShrink: 0,
                        backgroundColor: isUnread ? "primary.main" : "transparent"
                    }}
                />
                <Box sx={{minWidth: 0, flex: 1}}>
                    <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", gap: 1, mb: 0.25}}>
                        <Typography
                            variant="body2"
                            sx={{
                                fontWeight: isUnread ? 700 : 500,
                                color: "text.primary",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap"
                            }}
                        >
                            {displayTitle}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary", fontSize: "0.7rem", flexShrink: 0}}>
                            {relativeTime}
                        </Typography>
                    </Box>
                    <Typography
                        variant="caption"
                        sx={{
                            color: "text.secondary",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                            lineHeight: 1.4
                        }}
                    >
                        {notification.message}
                    </Typography>
                </Box>
            </Box>
        );
    }

    return (
        <Box
            onClick={() => onClick?.(notification)}
            sx={{
                p: 2,
                display: "flex",
                alignItems: "flex-start",
                gap: 1.5,
                cursor: "pointer",
                backgroundColor: isUnread ? "action.hover" : "transparent",
                "&:hover": {backgroundColor: "action.selected"}
            }}
        >
            {onToggleSelect && (
                <Checkbox
                    size="small"
                    checked={selected}
                    onClick={(e) => e.stopPropagation()}
                    onChange={() => onToggleSelect(notification.id)}
                    sx={{p: 0.25, mt: 0.25}}
                />
            )}

            <Box sx={{minWidth: 0, flex: 1}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 0.5, flexWrap: "wrap"}}>
                    {isUnread && (
                        <TagBadge color="info" size="small">
                            Mới
                        </TagBadge>
                    )}
                    <TagBadge color={typeConfig.badgeColor || categoryConfig.color} size="small">
                        {categoryConfig.label}
                    </TagBadge>
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        {relativeTime}
                    </Typography>
                </Box>

                <Typography variant="subtitle2" sx={{fontWeight: isUnread ? 700 : 600, color: "text.primary", mb: 0.25}}>
                    {displayTitle}
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        color: "text.secondary",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden"
                    }}
                >
                    {notification.message}
                </Typography>
            </Box>

            <Box
                onClick={(e) => e.stopPropagation()}
                sx={{display: "flex", alignItems: "center", gap: 0.5, flexShrink: 0}}
            >
                {onToggleRead && (
                    <Tooltip title={isUnread ? "Đánh dấu đã đọc" : "Đánh dấu chưa đọc"}>
                        <IconButton size="small" onClick={() => onToggleRead(notification)}>
                            {isUnread ? (
                                <MarkEmailReadOutlined fontSize="small" />
                            ) : (
                                <MarkEmailUnreadOutlined fontSize="small" />
                            )}
                        </IconButton>
                    </Tooltip>
                )}
                {onDelete && (
                    <Tooltip title="Xóa thông báo">
                        <IconButton size="small" color="error" onClick={() => onDelete(notification.id)}>
                            <DeleteOutlined fontSize="small" />
                        </IconButton>
                    </Tooltip>
                )}
            </Box>
        </Box>
    );
};
