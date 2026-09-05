import {IconButton} from "@mui/material";
import {Menu as MenuIcon} from "@mui/icons-material";

export const SidebarToggleButton = ({onClick}) => (
    <IconButton aria-label="toggle sidebar" onClick={onClick} edge="start" size="small" sx={{color: "text.secondary"}}>
        <MenuIcon sx={{fontSize: 20}}/>
    </IconButton>
);
