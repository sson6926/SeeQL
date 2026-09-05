import {Badge, IconButton} from "@mui/material";
import {Notifications as NotificationsIcon} from "@mui/icons-material";

export const NotificationsButton = ({
                                        badgeContent = 0,
                                        color = "error",
                                        onClick,
                                        ...props
                                    }) => {
    return (
        <IconButton
            aria-label={`notifications, ${badgeContent} unread`}
            size="small"
            onClick={onClick}
            {...props}
        >
            <Badge
                badgeContent={badgeContent}
                color={color}
                sx={{"& .MuiBadge-badge": {fontSize: "0.75rem", height: 16, minWidth: 16, px: 0.5}}}
            >
                <NotificationsIcon sx={{fontSize: 20}}/>
            </Badge>
        </IconButton>
    );
};
