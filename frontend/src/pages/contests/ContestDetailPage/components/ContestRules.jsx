import {Box, Card, Grid, Typography} from "@mui/material";
import {CheckCircleOutlined, WarningAmberOutlined} from "@mui/icons-material";

export const ContestRules = ({contest = {}}) => {
    const isFinalExam = contest?.scoringType === "FINAL_EXAM";

    return (
        <Card
            elevation={0}
            sx={{
                p: {xs: 2.5, sm: 3},
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper"
            }}
        >
            <Typography variant="h6" sx={{fontWeight: 800, mb: 1}}>
                {isFinalExam ? "Thể lệ kỳ thi Kết thúc học phần" : "Thể lệ kỳ thi & Quy định tính điểm"}
            </Typography>
            <Typography variant="body2" sx={{color: "text.secondary", mb: 3}}>
                Vui lòng đọc kỹ các quy định dưới đây trước và trong suốt quá trình làm bài thi.
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{xs: 12, md: 6}}>
                    <Box sx={{p: 2, borderRadius: 1.5, border: "1px solid", borderColor: "divider", height: "100%"}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 1.5}}>
                            <CheckCircleOutlined sx={{color: "success.main", fontSize: 20}} />
                            <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                                {isFinalExam ? "Quy định kỳ thi kín (Chỉ định danh sách)" : "Cách thức xếp hạng (Quy tắc ICPC)"}
                            </Typography>
                        </Box>
                        {isFinalExam ? (
                            <>
                                <Typography variant="body2" sx={{color: "text.secondary", mb: 1}}>
                                    • <b>Hình thức kỳ thi kín:</b> Đây là kỳ thi kín (Private Contest), danh sách thí sinh do giảng viên hoặc ban tổ chức trực tiếp chỉ định và thêm vào phòng thi. Thí sinh ngoài danh sách không thể truy cập đề bài hoặc nộp bài.
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", mb: 1}}>
                                    • <b>Thang điểm học phần:</b> Điểm bài thi tính theo thang điểm 10 học vụ, mỗi câu truy vấn SQL có trọng số điểm tương ứng độ khó.
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary"}}>
                                    • <b>Giám sát học vụ:</b> Thí sinh phải nộp bài đúng hạn định mức; hệ thống tự động khóa đề khi hết giờ làm bài của ca thi.
                                </Typography>
                            </>
                        ) : (
                            <>
                                <Typography variant="body2" sx={{color: "text.secondary", mb: 1}}>
                                    • <b>Thứ hạng:</b> Ưu tiên số lượng bài thi giải quyết thành công (Accepted). Nếu bằng số bài, thí sinh có tổng thời gian phạt (penalty) ít hơn sẽ xếp trên.
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", mb: 1}}>
                                    • <b>Thời gian phạt:</b> Tính bằng thời gian nộp bài thành công (phút) cộng thêm 20 phút phạt cho mỗi lần nộp sai trước đó.
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary"}}>
                                    • <b>Không tính phạt:</b> Các lần nộp sai của bài không giải được sẽ không bị tính vào tổng thời gian phạt.
                                </Typography>
                            </>
                        )}
                    </Box>
                </Grid>

                <Grid size={{xs: 12, md: 6}}>
                    <Box sx={{p: 2, borderRadius: 1.5, border: "1px solid", borderColor: "divider", height: "100%"}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 1.5}}>
                            <WarningAmberOutlined sx={{color: "warning.main", fontSize: 20}} />
                            <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                                Môi trường & Hệ cơ sở dữ liệu
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{color: "text.secondary", mb: 1}}>
                            • <b>Dialect hỗ trợ:</b> MySQL 8.0+ và PostgreSQL 16+. Câu truy vấn cần tương thích chính xác theo dialect được chỉ định ở từng đề bài.
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", mb: 1}}>
                            • <b>Giới hạn tài nguyên:</b> Mỗi câu truy vấn có thời gian thực thi tối đa (Time Limit) là 2000ms.
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            • <b>Chống gian lận:</b> Nghiêm cấm chia sẻ tài khoản hoặc sử dụng công cụ can thiệp trái phép. Mọi vi phạm sẽ bị hủy kết quả.
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </Card>
    );
};
