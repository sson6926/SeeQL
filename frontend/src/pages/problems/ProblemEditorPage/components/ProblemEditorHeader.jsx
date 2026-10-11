import {Box, Button, Typography} from "@mui/material";
import {ArrowBack, CloudUploadOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {PROBLEM_STATUS} from "@constants/problemConstants.js";
import {PROBLEM_CREATION_STEPS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";

export const ProblemEditorHeader = ({
    isEditMode,
    title,
    problemStatus,
    activeStep,
    onBackClick,
    onUploadClick
}) => {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: {xs: "column", md: "row"},
                justifyContent: "space-between",
                alignItems: {xs: "stretch", md: "center"},
                gap: 2,
                mb: 3
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    alignItems: {xs: "flex-start", sm: "center"},
                    gap: 2,
                    minWidth: 0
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
                <Box sx={{minWidth: 0}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}}}>
                            {isEditMode ? (title?.trim() || "Chỉnh sửa bài tập") : (title?.trim() ? title : "Thêm bài tập mới")}
                        </Typography>
                        <TagBadge
                            color={problemStatus === PROBLEM_STATUS.PUBLISHED ? "success" : "default"}
                            size="small"
                        >
                            {problemStatus === PROBLEM_STATUS.PUBLISHED ? "ĐÃ XUẤT BẢN" : "BẢN NHÁP"}
                        </TagBadge>
                    </Box>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        {isEditMode ? "Chỉnh sửa bài tập • " : ""}Bước {activeStep}/4: {PROBLEM_CREATION_STEPS[activeStep - 1]?.label}
                    </Typography>
                </Box>
            </Box>

            {activeStep === 1 && (
                <Box sx={{display: "flex", gap: 1.5, flexShrink: 0}}>
                    <Button
                        variant="outlined"
                        startIcon={<CloudUploadOutlined />}
                        onClick={onUploadClick}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            borderColor: "divider",
                            color: "text.primary",
                            whiteSpace: "nowrap",
                            px: 2,
                            py: 0.75,
                            "&:hover": {
                                borderColor: "divider",
                                backgroundColor: "action.hover"
                            }
                        }}
                    >
                        Nhập từ file Markdown (.md)
                    </Button>
                </Box>
            )}
        </Box>
    );
};
