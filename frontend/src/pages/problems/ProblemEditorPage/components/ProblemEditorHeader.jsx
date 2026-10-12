import {Box, Button, Chip, Typography} from "@mui/material";
import {ArrowBack, CloudUploadOutlined} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {PROBLEM_CREATION_STEPS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";

export const ProblemEditorHeader = ({
    isEditMode,
    title,
    problemStatus,
    activeStep,
    onBackClick,
    onUploadClick,
    onSaveDraft,
    onNextStep,
    onPublish,
    isLastStep
}) => {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: {xs: "column", lg: "row"},
                justifyContent: "space-between",
                alignItems: {xs: "stretch", lg: "center"},
                gap: 2,
                mb: 3
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    alignItems: {xs: "flex-start", sm: "center"},
                    gap: 2,
                    minWidth: 0,
                    flex: 1
                }}
            >
                <TooltipButton
                    title="Quay lại danh sách bài tập"
                    variant="outlined"
                    size="small"
                    onClick={onBackClick}
                    sx={{
                        minWidth: 40,
                        width: 40,
                        height: 40,
                        borderRadius: 1.5,
                        borderColor: "divider",
                        color: "text.primary",
                        flexShrink: 0
                    }}
                >
                    <ArrowBack sx={{fontSize: 20}} />
                </TooltipButton>
                <Box sx={{minWidth: 0, flex: 1}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}, wordBreak: "break-word"}}>
                            {isEditMode ? (title?.trim() || "Chỉnh sửa bài tập") : (title?.trim() ? title : "Thêm bài tập mới")}
                        </Typography>
                        <Chip
                            label={
                                problemStatus === PROBLEM_STATUS.PUBLISHED
                                    ? "ĐÃ XUẤT BẢN"
                                    : (problemStatus === PROBLEM_STATUS.ARCHIVED ? "ĐÃ LƯU TRỮ" : "BẢN NHÁP")
                            }
                            size="small"
                            variant="outlined"
                            sx={{borderRadius: 1, fontWeight: 600, height: 20, fontSize: 10}}
                        />
                    </Box>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        {isEditMode ? "Chỉnh sửa bài tập • " : "Tạo bài tập SQL mới cho nền tảng học tập • "}Bước {activeStep}/4: {PROBLEM_CREATION_STEPS[activeStep - 1]?.label}
                    </Typography>
                </Box>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    flexWrap: "wrap",
                    justifyContent: {xs: "flex-start", sm: "flex-end"}
                }}
            >
                {activeStep === 1 && (
                    <Button
                        variant="outlined"
                        startIcon={<CloudUploadOutlined />}
                        onClick={onUploadClick}
                        sx={{
                            width: {xs: "100%", sm: "auto"},
                            borderRadius: 1.5,
                            textTransform: "none",
                            borderColor: "divider",
                            color: "text.primary",
                            whiteSpace: "nowrap",
                            px: 2
                        }}
                    >
                        Nhập từ file .md
                    </Button>
                )}
                <Button
                    variant="outlined"
                    onClick={onSaveDraft}
                    sx={{
                        width: {xs: "100%", sm: "auto"},
                        borderRadius: 1.5,
                        textTransform: "none",
                        borderColor: "divider",
                        color: "text.primary",
                        whiteSpace: "nowrap",
                        px: 2.5
                    }}
                >
                    Lưu bản nháp
                </Button>
                <Button
                    variant="contained"
                    onClick={isLastStep ? onPublish : onNextStep}
                    sx={{
                        width: {xs: "100%", sm: "auto"},
                        borderRadius: 1.5,
                        textTransform: "none",
                        boxShadow: "none",
                        whiteSpace: "nowrap",
                        px: 2.5
                    }}
                >
                    {isLastStep ? (isEditMode ? "Lưu thay đổi" : "Xuất bản bài tập") : "Tiếp theo"}
                </Button>
            </Box>
        </Box>
    );
};
