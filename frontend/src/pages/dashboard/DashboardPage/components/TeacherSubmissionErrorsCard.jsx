import {useNavigate} from "react-router-dom";
import {Box, Button, LinearProgress, Typography} from "@mui/material";
import {ChevronRight, FlakyOutlined} from "@mui/icons-material";
import {TEACHER_PATHS} from "@constants/routePaths.js";

export const TeacherSubmissionErrorsCard = ({submissionErrors = []}) => {
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                p: 2.5,
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                backgroundImage: "none",
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                gap: 2
            }}
        >
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <FlakyOutlined sx={{color: "error.main", fontSize: 22}} />
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Phân loại lỗi nộp bài của học viên
                    </Typography>
                </Box>
                <Button
                    size="small"
                    onClick={() => navigate(TEACHER_PATHS.SUBMISSIONS)}
                    endIcon={<ChevronRight sx={{fontSize: "1rem"}} />}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        fontSize: "0.8125rem",
                        color: "primary.main",
                        p: 0,
                        minWidth: "auto",
                        "&:hover": {backgroundColor: "transparent", color: "primary.light"}
                    }}
                >
                    Xem tất cả
                </Button>
            </Box>

            <Box sx={{display: "flex", flexDirection: "column", gap: 1.75, flex: 1, justifyContent: "center"}}>
                {submissionErrors.map((errorItem) => {
                    const colorMap = {
                        error: "error.main",
                        warning: "warning.main",
                        info: "info.main",
                        default: "text.secondary"
                    };

                    const dotColor = colorMap[errorItem.tagColor] || "primary.main";

                    return (
                        <Box key={errorItem.key}>
                            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 0.5, gap: 1}}>
                                <Box sx={{display: "flex", alignItems: "center", gap: 1, minWidth: 0, flexWrap: "wrap"}}>
                                    <Box
                                        sx={{
                                            width: 8,
                                            height: 8,
                                            borderRadius: "50%",
                                            backgroundColor: dotColor,
                                            flexShrink: 0
                                        }}
                                    />
                                    <Typography variant="body2" sx={{fontWeight: 600}}>
                                        {errorItem.label}
                                    </Typography>
                                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                                        {errorItem.sublabel}
                                    </Typography>
                                </Box>
                                <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600, flexShrink: 0}}>
                                    {errorItem.count} lượt ({errorItem.percentage}%)
                                </Typography>
                            </Box>
                            <LinearProgress
                                variant="determinate"
                                value={errorItem.percentage}
                                sx={{
                                    height: 6,
                                    borderRadius: 3,
                                    backgroundColor: "action.hover",
                                    "& .MuiLinearProgress-bar": {
                                        borderRadius: 3,
                                        backgroundColor: dotColor
                                    }
                                }}
                            />
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};
