import {Box, Divider, Typography} from "@mui/material";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {AVAILABLE_DIALECTS} from "@constants/problemConstants.js";
import {PreviewGeneralCard} from "./PreviewGeneralCard.jsx";
import {ProblemTestCasesPreview} from "./ProblemTestCasesPreview.jsx";

export const ProblemPreviewStep = ({
    formData,
    topicOptions,
    showHeader = true,
    showDescription = true,
    canViewTestCases = true,
    canViewSchemaSql = true,
    canViewSolutionSql = true
}) => {
    const {
        title,
        topic,
        difficulty,
        timeLimit,
        memoryLimit,
        questionType,
        status,
        problemStatus,
        visibility,
        markdownContent,
        starterSql,
        solutionSql,
        schemaSql,
        testcases,
        supportedDialects = ["MYSQL"],
        schemasByDialect = {},
        startersByDialect = {},
        solutionsByDialect = {},
        testcasesByDialect = {}
    } = formData;

    const dialects = Array.isArray(supportedDialects) && supportedDialects.length > 0
        ? supportedDialects
        : ["MYSQL"];

    const getDialectLabel = (d) => {
        const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
        return found ? found.label : d;
    };

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 4.5}}>
            {showHeader && (
                <Box>
                    <Typography variant="h6" sx={{fontWeight: 700}}>
                        Xem lại toàn bộ bài tập
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Kiểm tra lại toàn bộ thông tin cấu hình, đề bài, cấu trúc bảng và bộ test case trước khi xuất bản.
                    </Typography>
                </Box>
            )}

            <PreviewGeneralCard
                title={title}
                difficulty={difficulty}
                topic={topic}
                topicOptions={topicOptions}
                timeLimit={timeLimit}
                memoryLimit={memoryLimit}
                questionType={questionType}
                status={status || problemStatus}
                visibility={visibility}
                supportedDialects={supportedDialects}
            />

            {showDescription && (
                <Box>
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Mô tả đề bài
                    </Typography>
                    <Divider sx={{mt: 1, mb: 2}} />
                    {markdownContent?.trim() ? (
                        <MarkdownPreview content={markdownContent} sx={{p: 0, minHeight: "auto", maxHeight: "none"}} />
                    ) : (
                        <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                            Chưa có nội dung mô tả đề bài.
                        </Typography>
                    )}
                </Box>
            )}

            {canViewSchemaSql && (
                <Box>
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Cấu trúc bảng dữ liệu
                    </Typography>
                    <Divider sx={{mt: 1, mb: 2}} />
                    <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                        {dialects.map((d) => {
                            const code = schemasByDialect[d] !== undefined
                                ? schemasByDialect[d]
                                : (schemasByDialect[d?.toUpperCase()] !== undefined
                                    ? schemasByDialect[d?.toUpperCase()]
                                    : (Object.keys(schemasByDialect).length === 0 && d === dialects[0] ? schemaSql : ""));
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
                                            Chưa có câu lệnh tạo bảng cho {getDialectLabel(d)}.
                                        </Typography>
                                    )}
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
            )}

            <Box>
                <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                    Mã khởi tạo sẵn cho học viên
                </Typography>
                <Divider sx={{mt: 1, mb: 2}} />
                <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                    {dialects.map((d) => {
                        const code = startersByDialect[d] !== undefined
                            ? startersByDialect[d]
                            : (startersByDialect[d?.toUpperCase()] !== undefined
                                ? startersByDialect[d?.toUpperCase()]
                                : (Object.keys(startersByDialect).length === 0 && d === dialects[0] ? starterSql : ""));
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
                                        Chưa có mã khởi tạo sẵn cho {getDialectLabel(d)}.
                                    </Typography>
                                )}
                            </Box>
                        );
                    })}
                </Box>
            </Box>

            {canViewSolutionSql && (
                <Box>
                    <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                        Lời giải chuẩn
                    </Typography>
                    <Divider sx={{mt: 1, mb: 2}} />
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
            )}

            {canViewTestCases && (
                <ProblemTestCasesPreview
                    dialects={dialects}
                    testcases={testcases}
                    testcasesByDialect={testcasesByDialect}
                />
            )}
        </Box>
    );
};
