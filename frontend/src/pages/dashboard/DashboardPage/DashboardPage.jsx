import {Box, Typography} from "@mui/material";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";

export const DashboardPage = () => {
    useDocumentTitle("Bảng điều khiển");

    return (
        <Box sx={{p: 2}}>
            <Typography variant="h5" sx={{fontWeight: 700, mb: 1}}>
                Tổng quan
            </Typography>
            <Typography variant="body2" sx={{color: "text.secondary"}}>
                Tính năng đang phát triển
            </Typography>
        </Box>
    );
};
