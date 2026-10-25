import {Box, Divider, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {AVAILABLE_DIALECTS} from "@constants/problemConstants.js";

export const ProblemTestCasesPreview = ({
    dialects = ["MYSQL"],
    testcases = [],
    testcasesByDialect = {},
    showTitle = true,
    title = "Bộ kiểm thử"
}) => {
    const activeDialects = Array.isArray(dialects) && dialects.length > 0
        ? dialects
        : ["MYSQL"];

    const getDialectLabel = (d) => {
        const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
        return found ? found.label : d;
    };

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
            {showTitle && (
                <Box>
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        {title}
                    </Typography>
                    <Divider sx={{mt: 1, mb: 2}} />
                </Box>
            )}

            <Box sx={{display: "flex", flexDirection: "column", gap: 3}}>
                {activeDialects.map((d) => {
                    const cases = testcasesByDialect[d] !== undefined
                        ? testcasesByDialect[d]
                        : (d === activeDialects[0] ? testcases : []);

                    return (
                        <Box key={d} sx={{display: "flex", flexDirection: "column", gap: 1.5}}>
                            <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                                <TagBadge color="neutral" size="small">
                                    {getDialectLabel(d)}
                                </TagBadge>
                                <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                                    {cases?.length || 0} bộ kiểm thử
                                </Typography>
                            </Box>

                            {cases?.length > 0 ? (
                                <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                                    {cases.map((tc, idx) => (
                                        <Box key={tc.id || idx} sx={{display: "flex", flexDirection: "column", gap: 1}}>
                                            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                                                <Typography variant="body2" sx={{fontWeight: 700}}>
                                                    {tc.name || `Bộ kiểm thử ${idx + 1}`}
                                                </Typography>
                                                <TagBadge color={tc.visible ? "success" : "default"} size="small">
                                                    {tc.visible ? "Hiện với học viên" : "Ẩn với học viên"}
                                                </TagBadge>
                                            </Box>
                                            <CodeViewerMockup code={tc.sql || "-- Không có dữ liệu"} language="sql" showDecorators={false} />
                                        </Box>
                                    ))}
                                </Box>
                            ) : (
                                <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                                    Chưa có bộ kiểm thử nào cho {getDialectLabel(d)}.
                                </Typography>
                            )}
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );
};
