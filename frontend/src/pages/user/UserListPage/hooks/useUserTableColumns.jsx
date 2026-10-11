import {useMemo} from "react";
import {Avatar, Box, Typography} from "@mui/material";
import {PersonOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getRoleTagProps} from "@utils/user/userHelpers.js";

export const useUserTableColumns = () => {
    return useMemo(() => [
        {
            id: "name",
            label: "Người dùng",
            minWidth: 240,
            render: (user) => (
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            fontSize: "0.875rem",
                            fontWeight: 600,
                            backgroundColor: "primary.main",
                            color: "primary.contrastText"
                        }}
                    >
                        {user.name ? user.name.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 18}} />}
                    </Avatar>
                    <Box sx={{minWidth: 0}}>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", lineHeight: 1.3}}>
                            {user.name || "Chưa đặt tên"}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            {user.email}
                        </Typography>
                    </Box>
                </Box>
            )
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
    ], []);
};
