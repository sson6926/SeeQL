import {Avatar, Box, Typography} from "@mui/material";
import {PersonOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {getRoleTagProps} from "@utils/user/userHelpers.js";

export const ProfileHeader = ({user}) => {
    const userName = user?.name || "Chưa đặt tên";
    const userEmail = user?.email || "—";
    const roles = user?.roles || [];

    return (
        <Box
            sx={{
                p: {xs: 2.5, sm: 3.5},
                display: "flex",
                flexDirection: {xs: "column", sm: "row"},
                alignItems: {xs: "center", sm: "flex-start"},
                gap: 2.5
            }}
        >
            <Avatar
                sx={{
                    width: 72,
                    height: 72,
                    fontSize: "1.75rem",
                    fontWeight: 700,
                    backgroundColor: "primary.main",
                    color: "primary.contrastText"
                }}
            >
                {userName ? userName.charAt(0).toUpperCase() : <PersonOutlined sx={{fontSize: 36}} />}
            </Avatar>

            <Box sx={{textAlign: {xs: "center", sm: "left"}, minWidth: 0, flex: 1}}>
                <Typography variant="h6" sx={{fontWeight: 700, color: "text.primary"}}>
                    {userName}
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary", mt: 0.25}}>
                    {userEmail}
                </Typography>

                <Box sx={{display: "flex", flexWrap: "wrap", justifyContent: {xs: "center", sm: "flex-start"}, rowGap: 1.25, columnGap: 0.75, mt: 1.5}}>
                    {roles.length > 0 ? (
                        roles.map((role) => {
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
        </Box>
    );
};
