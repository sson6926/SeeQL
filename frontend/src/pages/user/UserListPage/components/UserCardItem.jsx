import {Link as RouterLink} from "react-router-dom";
import {Avatar, Box, Card, IconButton, Link, Typography} from "@mui/material";
import {MoreVert, PersonOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getAdminStudentPath, getRoleTagProps} from "@utils/user/userHelpers.js";
import {useAuthStore} from "@stores/useAuthStore.js";

export const UserCardItem = ({user, onAction}) => {
    const detailPath = getAdminStudentPath(user);
    const currentUser = useAuthStore((state) => state.user);
    const isSelf = Boolean(
        currentUser &&
        ((user.id && currentUser.id && user.id === currentUser.id) ||
         (user.email && currentUser.email && user.email === currentUser.email))
    );

    return (
        <Card
            elevation={0}
            sx={{
                p: 2,
                height: "100%",
                borderRadius: 1,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
            }}
        >
            <Box>
                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 1, mb: 1.5}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                        <Avatar
                            src={user.avatarUrl || undefined}
                            alt={user.name || "Người dùng"}
                            sx={{
                                width: 40,
                                height: 40,
                                fontSize: "1rem",
                                fontWeight: 600,
                                bgcolor: (theme) => theme.palette.mode === "dark" ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.08)",
                                color: "text.primary"
                            }}
                        >
                            {user.name ? user.name.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 20}} />}
                        </Avatar>
                        <Box sx={{minWidth: 0}}>
                            <Typography variant="subtitle2" sx={{fontWeight: 600, color: "text.primary"}}>
                                {detailPath ? (
                                    <Link component={RouterLink} to={detailPath} underline="hover">
                                        {user.name || "Chưa đặt tên"}
                                    </Link>
                                ) : (user.name || "Chưa đặt tên")}
                                {isSelf && (
                                    <Box component="span" sx={{ml: 0.75, color: "primary.main", fontWeight: 600, fontSize: "0.8125rem"}}>
                                        (Bạn)
                                    </Box>
                                )}
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary", wordBreak: "break-all"}}>
                                {user.email}
                            </Typography>
                        </Box>
                    </Box>

                    {onAction && (
                        <IconButton
                            size="small"
                            onClick={(e) => onAction(e, user)}
                            aria-label="Thao tác người dùng"
                            sx={{color: "text.secondary", mt: -0.5, mr: -0.5}}
                        >
                            <MoreVert fontSize="small" />
                        </IconButton>
                    )}
                </Box>

                <Box sx={{display: "flex", flexWrap: "wrap", alignItems: "center", rowGap: 1.25, columnGap: 0.75, mb: 1.5}}>
                    {user.roles && user.roles.length > 0 ? (
                        user.roles.map((role) => {
                            const tagProps = getRoleTagProps(role);
                            return (
                                <TagBadge key={role} color={tagProps.color} size="small">
                                    {tagProps.label}
                                </TagBadge>
                            );
                        })
                    ) : (
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            Chưa phân vai trò
                        </Typography>
                    )}
                </Box>
            </Box>

            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1}}>
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    Tạo: {formatDateTime(user.createdAt)}
                </Typography>
                <Typography variant="caption" sx={{color: "text.secondary"}}>
                    Cập nhật: {formatDateTime(user.updatedAt)}
                </Typography>
            </Box>
        </Card>
    );
};
