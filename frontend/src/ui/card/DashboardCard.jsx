import {useNavigate} from "react-router-dom";
import {Box, Button, Typography} from "@mui/material";
import {ChevronRight} from "@mui/icons-material";

export const DashboardCard = ({icon, title, viewAllPath, headerAction, children, sx}) => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                p: {xs: 2, sm: 2.5},
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                backgroundImage: "none",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 2,
                ...sx
            }}
        >
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1, minWidth: 0}}>
                    {icon}
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        {title}
                    </Typography>
                </Box>
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5, flexWrap: "wrap"}}>
                    {headerAction}
                    {viewAllPath && (
                        <Button
                            size="small"
                            onClick={() => navigate(viewAllPath)}
                            endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                            sx={{
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: "0.8125rem",
                                color: "primary.main",
                                p: 0,
                                minWidth: "auto",
                                whiteSpace: "nowrap",
                                "&:hover": {backgroundColor: "transparent", color: "primary.light"}
                            }}
                        >
                            Xem tất cả
                        </Button>
                    )}
                </Box>
            </Box>
            {children}
        </Box>
    );
};