import {Avatar, Box, Card, IconButton, Typography} from "@mui/material";
import {MoreVert, PersonOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {getRoleTagProps} from "@utils/user/userHelpers.js";

export const UserCardItem = ({user, onAction}) => {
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
                            sx={{
                                width: 40,
                                height: 40,
                                fontSize: "1rem",
                                fontWeight: 600,
                                backgroundColor: "primary.main",
                                color: "primary.contrastText"
                            }}
                        >
                            {user.name ? user.name.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 20}} />}
                        </Avatar>
                        <Box sx={{minWidth: 0}}>
                            <Typography variant="subtitle2" sx={{fontWeight: 600, color: "text.primary"}}>
                                {user.name || "Chưa đặt tên"}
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
