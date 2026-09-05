import {IconButton} from "@mui/material";
import {Menu} from "@mui/icons-material";

export const MobileDrawerToggleButton = ({onClick}) => (
    <IconButton aria-label="open menu" onClick={onClick} sx={{fontSize: 16, padding: 0}}>
        <Menu/>
    </IconButton>
);