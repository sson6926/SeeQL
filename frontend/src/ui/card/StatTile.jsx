import {Box, ButtonBase, Typography} from "@mui/material";
import {ChevronRight} from "@mui/icons-material";

export const StatTile = ({icon, label, value, valueColor = "text.primary", onClick}) => (
    <Box
        component={onClick ? ButtonBase : "div"}
        onClick={onClick}
        sx={{
            flex: 1,
            width: "100%",
            minWidth: 0,
            p: 1.25,
            borderRadius: 1,
            backgroundColor: "action.hover",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 1.5,
            textAlign: "left",
            "&:hover": onClick ? {backgroundColor: "action.selected"} : {}
        }}
    >
        {icon}
        <Box sx={{minWidth: 0, flex: 1}}>
            <Typography variant="caption" sx={{color: "text.secondary", display: "block"}} noWrap>
                {label}
            </Typography>
            <Typography variant="body2" sx={{fontWeight: 800, color: valueColor}} noWrap>
                {value}
            </Typography>
        </Box>
        {onClick && <ChevronRight sx={{color: "text.secondary", fontSize: 18}} />}
    </Box>
);