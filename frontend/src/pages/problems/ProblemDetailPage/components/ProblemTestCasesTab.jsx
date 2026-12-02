import {Box, Typography} from "@mui/material";
import {ProblemTestCasesPreview} from "@pages/problems/ProblemEditorPage/components/ProblemTestCasesPreview.jsx";

export const ProblemTestCasesTab = ({previewFormData}) => {
    if (!previewFormData) {
        return (
            <Box sx={{p: 2.5, flex: 1}}>
                <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                    Chưa có dữ liệu bộ kiểm thử.
                </Typography>
            </Box>
        );
    }

    const dialects = Array.isArray(previewFormData.supportedDialects) && previewFormData.supportedDialects.length > 0
        ? previewFormData.supportedDialects
        : ["MYSQL"];

    return (
        <Box sx={{p: 2.5, flex: 1, display: "flex", flexDirection: "column", gap: 2}}>
            <ProblemTestCasesPreview
                dialects={dialects}
                testcases={previewFormData.testcases}
                testcasesByDialect={previewFormData.testcasesByDialect}
                showTitle={false}
            />
        </Box>
    );
};
