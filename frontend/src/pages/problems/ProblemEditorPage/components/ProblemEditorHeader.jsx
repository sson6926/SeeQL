import {Box, Button, Typography} from "@mui/material";
import {ArrowBack, AutoModeOutlined, CloudUploadOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {PROBLEM_CREATION_STEPS} from "@pages/sample/data/problem/mockProblemEditorConfig.js";
import {getStatusTagProps} from "@utils/problem/problemHelpers.js";

export const ProblemEditorHeader = ({
    isEditMode,
    title,
    problemStatus,
    activeStep,
    onSyncAll,
    onBackClick,
    onUploadClick
}) => {
    const statusProps = getStatusTagProps(problemStatus);

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: {xs: "column", lg: "row"},
                justifyContent: "space-between",
                alignItems: {xs: "stretch", lg: "center"},
                gap: 1.5,
                mb: 2,
                flexShrink: 0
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
                    <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 0.75}}>
                        <Typography variant="h5" sx={{fontWeight: 700, fontSize: {xs: "1.25rem", sm: "1.5rem"}, wordBreak: "break-word"}}>
                            {isEditMode ? (title?.trim() || "Chỉnh sửa bài tập") : (title?.trim() ? title : "Thêm bài tập mới")}
                        </Typography>
                        <TagBadge color={statusProps.color} size="small">
                            {statusProps.textLabel}
                        </TagBadge>
                    </Box>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        {isEditMode ? "Chỉnh sửa bài tập • " : "Tạo bài tập SQL mới cho nền tảng học tập • "}Bước {activeStep}/4: {PROBLEM_CREATION_STEPS[activeStep - 1]?.label}
                    </Typography>
                </Box>
            </Box>

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: {xs: "flex-start", lg: "flex-end"},
                    flexWrap: "wrap",
                    gap: 1.5,
                    flexShrink: 0
                }}
            >
                {onSyncAll && (
                    <Button
                        variant="outlined"
                        startIcon={<AutoModeOutlined />}
                        onClick={onSyncAll}
                        sx={{
                            width: {xs: "100%", sm: "auto"},
                            borderRadius: 1.5,
                            textTransform: "none",
                            fontWeight: 600,
                            borderColor: "divider",
                            color: "text.primary",
                            whiteSpace: "nowrap",
                            px: 2
                        }}
                    >
                        Đồng bộ bài tập
                    </Button>
                )}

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
            </Box>
        </Box>
    );
};
