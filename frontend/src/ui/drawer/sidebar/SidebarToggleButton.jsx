import {IconButton} from "@mui/material";
import {Menu} from "@mui/icons-material";

export const SidebarToggleButton = ({onClick}) => (
    <IconButton aria-label="toggle sidebar" onClick={onClick} edge="start" size="small" sx={{color: "text.secondary"}}>
        <Menu sx={{fontSize: 20}} />
    </IconButton>
);
