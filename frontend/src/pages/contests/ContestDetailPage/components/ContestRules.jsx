import {Box, Card, Grid, Typography} from "@mui/material";
import {CheckCircleOutlined, WarningAmberOutlined} from "@mui/icons-material";

import {CONTEST_MODE} from "@constants/contestConstants.js";

export const ContestRules = ({contest = {}}) => {
    const isStandardMode = contest?.mode === CONTEST_MODE.IOI || contest?.scoringType === "FINAL_EXAM";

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
                {isStandardMode ? "Thể lệ kỳ thi tính điểm" : "Thể lệ kỳ thi và quy định tính điểm"}
            </Typography>
            <Typography variant="body2" sx={{color: "text.secondary", mb: 3, lineHeight: 1.7}}>
                Vui lòng đọc kỹ các quy định dưới đây trước và trong suốt quá trình làm bài thi.
            </Typography>

            <Grid container spacing={3}>
                <Grid size={{xs: 12, md: 6}}>
                    <Box sx={{p: 2.5, borderRadius: 1.5, border: "1px solid", borderColor: "divider", height: "100%", display: "flex", flexDirection: "column", gap: 2}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 0.5}}>
                            <CheckCircleOutlined sx={{color: "success.main", fontSize: 20}} />
                            <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                                {isStandardMode ? "Quy định kỳ thi nội bộ" : "Quy tắc xếp hạng cuộc thi"}
                            </Typography>
                        </Box>

                        {isStandardMode ? (
                            <>
                                <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                                    <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Hình thức kỳ thi: </Box>
                                    Kỳ thi áp dụng cho thí sinh tham gia theo danh sách hoặc tự do tùy cấu hình phòng thi. Thí sinh ngoài danh sách nội bộ không thể truy cập đề bài hoặc nộp bài.
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                                    <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Thang điểm đánh giá: </Box>
                                    Điểm bài thi được tính theo thang điểm mười tiêu chuẩn. Mỗi câu truy vấn có trọng số điểm tương ứng với độ khó của đề thi.
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                                    <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Giám sát thời gian: </Box>
                                    Thí sinh phải hoàn thành và nộp bài đúng hạn định mức. Hệ thống sẽ tự động khóa đề khi hết giờ làm bài của ca thi.
                                </Typography>
                            </>
                        ) : (
                            <>
                                <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                                    <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Thứ tự xếp hạng: </Box>
                                    Ưu tiên số lượng bài thi giải quyết thành công. Nếu bằng số bài đạt, thí sinh có tổng thời gian phạt ít hơn sẽ xếp trên.
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                                    <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Thời gian phạt: </Box>
                                    Thời gian phạt tính bằng thời điểm nộp bài thành công cộng thêm hai mươi phút cho mỗi lần nộp chưa chính xác trước đó.
                                </Typography>
                                <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                                    <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Miễn trừ phạt: </Box>
                                    Những lần nộp chưa chính xác của bài thi không giải được sẽ không bị tính vào tổng thời gian phạt.
                                </Typography>
                            </>
                        )}
                    </Box>
                </Grid>

                <Grid size={{xs: 12, md: 6}}>
                    <Box sx={{p: 2.5, borderRadius: 1.5, border: "1px solid", borderColor: "divider", height: "100%", display: "flex", flexDirection: "column", gap: 2}}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1, mb: 0.5}}>
                            <WarningAmberOutlined sx={{color: "warning.main", fontSize: 20}} />
                            <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                                Môi trường và quy định làm bài
                            </Typography>
                        </Box>

                        <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                            <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Giới hạn thời gian thực thi: </Box>
                            Mỗi câu truy vấn có thời gian thực thi tối đa là hai giây. Những câu vượt quá thời hạn quy định sẽ bị ngắt để bảo toàn tài nguyên hệ thống.
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                            <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Chống gian lận: </Box>
                            Nghiêm cấm chia sẻ tài khoản hoặc sử dụng công cụ can thiệp trái phép. Mọi hành vi vi phạm quy chế đều bị hủy kết quả bài thi.
                        </Typography>
                        <Typography variant="body2" sx={{color: "text.secondary", lineHeight: 1.8}}>
                            <Box component="span" sx={{fontWeight: 700, color: "text.primary"}}>Lưu trữ kết quả: </Box>
                            Hệ thống tự động ghi nhận và đồng bộ lịch sử nộp bài của từng thí sinh để làm cơ sở đánh giá chính xác nhất.
                        </Typography>
                    </Box>
                </Grid>
            </Grid>
        </Card>
    );
};
