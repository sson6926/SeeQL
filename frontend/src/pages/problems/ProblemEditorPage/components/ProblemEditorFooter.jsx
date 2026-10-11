import {Box, Button} from "@mui/material";
import {ArrowBack, ArrowForward} from "@mui/icons-material";

export const ProblemEditorFooter = ({
    activeStep,
    isLastStep,
    isEditMode,
    onPrevStep,
    onNextStep,
    onSaveDraft,
    onPublish
}) => {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: {xs: "column", sm: "row"},
                justifyContent: "space-between",
                alignItems: "center",
                gap: 2,
                mt: 3,
                pt: 2.5,
                borderTop: "1px solid",
                borderColor: "divider"
            }}
        >
            <Button
                variant="outlined"
                onClick={onPrevStep}
                disabled={activeStep === 1}
                startIcon={<ArrowBack />}
                sx={{
                    borderRadius: 1.5,
                    textTransform: "none",
                    borderColor: "divider",
                    color: "text.primary",
                    px: 2.5,
                    py: 1,
                    width: {xs: "100%", sm: "auto"}
                }}
            >
                Quay lại bước trước
            </Button>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    gap: 1.5,
                    width: {xs: "100%", sm: "auto"}
                }}
            >
                {!isLastStep ? (
                    <Button
                        variant="contained"
                        onClick={onNextStep}
                        endIcon={<ArrowForward />}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            boxShadow: "none",
                            px: 3,
                            py: 1,
                            width: {xs: "100%", sm: "auto"}
                        }}
                    >
                        Tiếp tục bước tiếp theo
                    </Button>
                ) : (
                    <>
                        <Button
                            variant="outlined"
                            onClick={onSaveDraft}
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                borderColor: "divider",
                                color: "text.primary",
                                px: 2.5,
                                py: 1,
                                width: {xs: "100%", sm: "auto"},
                                "&:hover": {
                                    backgroundColor: "action.hover",
                                    borderColor: "divider"
                                }
                            }}
                        >
                            Lưu bản nháp
                        </Button>

                        <Button
                            variant="contained"
                            color="primary"
                            onClick={onPublish}
                            sx={{
                                borderRadius: 1.5,
                                textTransform: "none",
                                boxShadow: "none",
                                px: 3,
                                py: 1,
                                width: {xs: "100%", sm: "auto"}
                            }}
                        >
                            {isEditMode ? "Lưu thay đổi" : "Xuất bản bài tập"}
                        </Button>
                    </>
                )}
            </Box>
        </Box>
    );
};
