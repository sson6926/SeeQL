import {Box, Card, Grid, Typography} from "@mui/material";
import {AccessTimeOutlined} from "@mui/icons-material";
import {formatDateTime} from "@utils/date/dateHelpers.js";

export const ProfileActivityCard = ({user}) => {
    return (
        <Card
            elevation={0}
            sx={{
                p: {xs: 2.5, sm: 3},
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper"
            }}
        >
            <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 2}}>
                <AccessTimeOutlined sx={{color: "primary.main", fontSize: 22}}/>
                <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                    Hoạt động tài khoản
                </Typography>
            </Box>

            <Grid container spacing={2.5}>
                <Grid size={{xs: 12, sm: 6}} sx={{display: "flex", alignItems: "flex-start", gap: 1.25}}>
                    <Box>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            Thời gian tạo tài khoản
                        </Typography>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", mt: 0.25}}>
                            {formatDateTime(user?.createdAt)}
                        </Typography>
                    </Box>
                </Grid>

                <Grid size={{xs: 12, sm: 6}} sx={{display: "flex", alignItems: "flex-start", gap: 1.25}}>
                    <Box>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>
                            Cập nhật lần cuối
                        </Typography>
                        <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary", mt: 0.25}}>
                            {formatDateTime(user?.updatedAt)}
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </Card>
    );
};
