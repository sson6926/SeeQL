export const CONTEST_SCORING_RULES = {
    IOI: {
        title: "Cách tính điểm theo thể thức IOI",
        items: [
            {
                label: "Điểm mỗi lần nộp",
                content: "Mỗi bài có số điểm riêng do người tạo kỳ thi thiết lập. Lần nộp được tính điểm theo tỉ lệ số test vượt qua trên tổng số test của bài, làm tròn xuống."
            },
            {
                label: "Điểm của bài",
                content: "Hệ thống lấy điểm cao nhất trong các lần nộp. Nộp lại có kết quả thấp hơn không làm giảm điểm và nộp sai không bị trừ điểm."
            },
            {
                label: "Thứ tự xếp hạng",
                content: "Tổng điểm cao hơn xếp trên. Nếu bằng điểm, thí sinh làm đúng hoàn toàn nhiều bài hơn xếp trên, sau đó xét thời điểm nộp bài cuối cùng sớm hơn."
            }
        ]
    },
    ICPC: {
        title: "Quy tắc xếp hạng theo thể thức ICPC",
        items: [
            {
                label: "Kết quả mỗi bài",
                content: "Bài chỉ được tính là giải được khi vượt qua toàn bộ test. Thể thức này không có điểm từng phần."
            },
            {
                label: "Thứ tự xếp hạng",
                content: "Ưu tiên số bài giải được. Nếu bằng số bài, thí sinh có tổng thời gian phạt ít hơn xếp trên, sau đó xét thời điểm giải được bài cuối cùng sớm hơn."
            },
            {
                label: "Thời gian phạt",
                content: "Mỗi bài giải được cộng số phút tính từ lúc bắt đầu kỳ thi đến lần nộp đúng, cộng thêm hai mươi phút cho mỗi lần nộp sai trước đó."
            },
            {
                label: "Miễn trừ phạt",
                content: "Những lần nộp sai của bài chưa giải được không bị tính vào tổng thời gian phạt."
            }
        ]
    }
};

export const CONTEST_GENERAL_RULES = {
    title: "Môi trường và quy định làm bài",
    items: [
        {
            label: "Giới hạn thời gian thực thi",
            content: "Mỗi bài có giới hạn thời gian chạy riêng. Câu truy vấn vượt quá giới hạn sẽ bị dừng và tính là chưa đạt."
        },
        {
            label: "Giám sát làm bài",
            content: "Hệ thống ghi nhận các hành vi như rời màn hình làm bài, thoát chế độ toàn màn hình hoặc dán nội dung từ ngoài trang thi. Giám thị có thể hủy quyền thi khi phát hiện bất thường."
        },
        {
            label: "Đóng băng bảng xếp hạng",
            content: "Nếu kỳ thi có thời điểm đóng băng, bảng xếp hạng ngừng cập nhật từ thời điểm đó và hiển thị đầy đủ sau khi kỳ thi kết thúc."
        }
    ]
};