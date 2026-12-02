import {Box, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {AVAILABLE_DIALECTS} from "@constants/problemConstants.js";

export const ProblemSolutionTab = ({previewFormData}) => {
    if (!previewFormData) {
        return (
            <Box sx={{p: 2.5, flex: 1}}>
                <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                    Chưa có lời giải chuẩn cho bài tập này.
                </Typography>
            </Box>
        );
    }

    const dialects = Array.isArray(previewFormData.supportedDialects) && previewFormData.supportedDialects.length > 0
        ? previewFormData.supportedDialects
        : ["MYSQL"];

    const solutionsByDialect = previewFormData.solutionsByDialect || {};
    const solutionSql = previewFormData.solutionSql || "";

    const getDialectLabel = (d) => {
        const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
        return found ? found.label : d;
    };

    return (
        <Box sx={{p: 2.5, flex: 1, display: "flex", flexDirection: "column", gap: 2.5}}>
            <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                Truy vấn lời giải chuẩn
            </Typography>
            <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                {dialects.map((d) => {
                    const code = solutionsByDialect[d]?.trim()
                        ? solutionsByDialect[d]
                        : (solutionsByDialect[d?.toUpperCase()]?.trim()
                            ? solutionsByDialect[d?.toUpperCase()]
                            : (Object.keys(solutionsByDialect).length === 0 && d === dialects[0] && solutionSql?.trim() ? solutionSql : (solutionsByDialect[d] || "")));
                    return (
                        <Box key={d}>
                            <Box sx={{mb: 1}}>
                                <TagBadge color="neutral" size="small">
                                    {getDialectLabel(d)}
                                </TagBadge>
                            </Box>
                            {code?.trim() ? (
                                <CodeViewerMockup code={code} language="sql" showDecorators={false} />
                            ) : (
                                <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                                    Chưa có lời giải chuẩn cho {getDialectLabel(d)}.
                                </Typography>
                            )}
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};
