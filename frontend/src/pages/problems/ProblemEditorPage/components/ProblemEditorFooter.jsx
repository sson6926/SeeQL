import {Box, Button} from "@mui/material";

const STEP_NEXT_LABELS = {
    1: "Tiếp theo: Lược đồ",
    2: "Tiếp theo: Bộ kiểm thử",
    3: "Tiếp theo: Xem lại",
    4: "Xuất bản bài tập"
};

export const ProblemEditorFooter = ({
    activeStep,
    isLastStep,
    isEditMode,
    onCancel,
    onPrevStep,
    onNextStep,
    onPublish,
    onSaveDraft
}) => {
    const nextLabel = isLastStep
        ? (isEditMode ? "Lưu thay đổi" : "Xuất bản bài tập")
        : (STEP_NEXT_LABELS[activeStep] || "Tiếp theo");

    return (
        <Box
            sx={{
                mt: 4,
                pt: 3,
                borderTop: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: {xs: "column", sm: "row"},
                justifyContent: "flex-end",
                alignItems: {xs: "stretch", sm: "center"},
                gap: 2
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    alignItems: "stretch",
                    gap: 1.5
                }}
            >
                <Button
                    variant="outlined"
                    onClick={onCancel}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        borderColor: "divider",
                        color: "text.primary",
                        px: 2.5
                    }}
                >
                    Hủy bỏ
                </Button>
                <Button
                    variant="outlined"
                    onClick={onPrevStep}
                    disabled={activeStep === 1}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        borderColor: "divider",
                        color: "text.primary",
                        px: 2.5
                    }}
                >
                    Quay lại
                </Button>
                {onSaveDraft && (
                    <Button
                        variant="outlined"
                        onClick={onSaveDraft}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            borderColor: "divider",
                            color: "text.primary",
                            px: 2.5
                        }}
                    >
                        Lưu bản nháp
                    </Button>
                )}
                <Button
                    variant="contained"
                    onClick={isLastStep ? onPublish : onNextStep}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        boxShadow: "none",
                        px: 2.5
                    }}
                >
                    {nextLabel}
                </Button>
            </Box>
        </Box>
    );
};
