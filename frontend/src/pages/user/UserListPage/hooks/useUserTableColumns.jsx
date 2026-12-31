import {Link as RouterLink} from "react-router-dom";
import {useMemo} from "react";
import {Avatar, Box, Link, Typography} from "@mui/material";
import {PersonOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getAdminStudentPath, getRoleTagProps} from "@utils/user/userHelpers.js";
import {useAuthStore} from "@stores/useAuthStore.js";

export const useUserTableColumns = () => {
    const currentUser = useAuthStore((state) => state.user);

    return useMemo(() => [
        {
            id: "name",
            label: "Người dùng",
            minWidth: 240,
            render: (user) => {
                const detailPath = getAdminStudentPath(user);
                const isSelf = Boolean(
                    currentUser &&
                    ((user.id && currentUser.id && user.id === currentUser.id) ||
                     (user.email && currentUser.email && user.email === currentUser.email))
                );

                return (
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                        <Avatar
                            src={user.avatarUrl || undefined}
                            alt={user.name || "Người dùng"}
                            sx={{
                                width: 36,
                                height: 36,
                                fontSize: "0.875rem",
                                fontWeight: 600,
                                bgcolor: (theme) => theme.palette.mode === "dark" ? "rgba(255, 255, 255, 0.12)" : "rgba(0, 0, 0, 0.08)",
                                color: "text.primary"
                            }}
                        >
                            {user.name ? user.name.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 18}} />}
                        </Avatar>
                        <Box sx={{minWidth: 0}}>
                            <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", lineHeight: 1.3}}>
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
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                                {user.email}
                            </Typography>
                        </Box>
                    </Box>
                );
            }
        },
        {
            id: "roles",
            label: "Vai trò",
            minWidth: 180,
            sortable: false,
            render: (user) => (
                <Box sx={{display: "flex", flexWrap: "wrap", rowGap: 1.25, columnGap: 0.75}}>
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
            )
        },
        {
            id: "createdAt",
            label: "Ngày tạo",
            minWidth: 150,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (user) => formatDateTime(user.createdAt)
        },
        {
            id: "updatedAt",
            label: "Cập nhật",
            minWidth: 150,
            whiteSpace: "nowrap",
            cellSx: {color: "text.secondary"},
            render: (user) => formatDateTime(user.updatedAt)
        }
    ], [currentUser]);
};
