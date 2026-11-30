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
                mt: 2,
                pt: 2,
                borderTop: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: {xs: "column", sm: "row"},
                justifyContent: "flex-end",
                alignItems: {xs: "stretch", sm: "center"},
                gap: 1.5,
                flexShrink: 0
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: {xs: "stretch", sm: "flex-end"},
                    alignItems: "center",
                    gap: 1.5,
                    width: {xs: "100%", sm: "auto"}
                }}
            >
                <Button
                    variant="outlined"
                    onClick={onCancel}
                    sx={{
                        flex: {xs: "1 1 calc(50% - 6px)", sm: "0 0 auto"},
                        borderRadius: 1.5,
                        textTransform: "none",
                        borderColor: "divider",
                        color: "text.primary",
                        whiteSpace: "nowrap",
                        px: 2
                    }}
                >
                    Hủy bỏ
                </Button>
                <Button
                    variant="outlined"
                    onClick={onPrevStep}
                    disabled={activeStep === 1}
                    sx={{
                        flex: {xs: "1 1 calc(50% - 6px)", sm: "0 0 auto"},
                        borderRadius: 1.5,
                        textTransform: "none",
                        borderColor: "divider",
                        color: "text.primary",
                        whiteSpace: "nowrap",
                        px: 2
                    }}
                >
                    Quay lại
                </Button>
                {onSaveDraft && (
                    <Button
                        variant="outlined"
                        onClick={onSaveDraft}
                        sx={{
                            flex: {xs: "1 1 calc(50% - 6px)", sm: "0 0 auto"},
                            borderRadius: 1.5,
                            textTransform: "none",
                            borderColor: "divider",
                            color: "text.primary",
                            whiteSpace: "nowrap",
                            px: 2
                        }}
                    >
                        Lưu bản nháp
                    </Button>
                )}
                <Button
                    variant="contained"
                    onClick={isLastStep ? onPublish : onNextStep}
                    sx={{
                        flex: {xs: "1 1 calc(50% - 6px)", sm: "0 0 auto"},
                        borderRadius: 1.5,
                        textTransform: "none",
                        boxShadow: "none",
                        whiteSpace: "nowrap",
                        px: 2.5
                    }}
                >
                    {nextLabel}
                </Button>
            </Box>
        </Box>
    );
};
