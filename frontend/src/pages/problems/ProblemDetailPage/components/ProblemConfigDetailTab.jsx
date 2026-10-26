import {Box, Typography} from "@mui/material";
import {ProblemPreviewStep} from "@pages/problems/ProblemEditorPage/components/ProblemPreviewStep.jsx";

export const ProblemConfigDetailTab = ({
    previewFormData,
    canViewSchemaSql = true,
    canViewSolutionSql = true
}) => {
    return (
        <Box sx={{p: 2.5, flex: 1, display: "flex", flexDirection: "column", gap: 2}}>
            {previewFormData ? (
                <ProblemPreviewStep
                    formData={previewFormData}
                    showHeader={false}
                    showDescription={false}
                    canViewTestCases={false}
                    canViewSchemaSql={canViewSchemaSql}
                    canViewSolutionSql={canViewSolutionSql}
                />
            ) : (
                <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                    Chưa có dữ liệu cấu hình chi tiết.
                </Typography>
            )}
        </Box>
    );
};
