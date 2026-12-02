import {Card, Typography} from "@mui/material";
import {HourglassEmptyOutlined} from "@mui/icons-material";

export const ContestLeaderboardUpcoming = () => {
    return (
        <Card
            elevation={0}
            sx={{
                p: 6,
                textAlign: "center",
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper"
            }}
        >
            <HourglassEmptyOutlined sx={{fontSize: 48, color: "text.secondary", mb: 1.5}} />
            <Typography variant="h6" sx={{fontWeight: 800, mb: 0.5}}>
                Kỳ thi chưa bắt đầu
            </Typography>
            <Typography variant="body2" sx={{color: "text.secondary", maxWidth: 450, mx: "auto"}}>
                Bảng xếp hạng sẽ tự động hiển thị và cập nhật kết quả điểm số ngay sau khi kỳ thi chính thức bắt đầu.
            </Typography>
        </Card>
    );
};
