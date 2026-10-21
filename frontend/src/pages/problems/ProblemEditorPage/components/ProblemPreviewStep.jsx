import { Box, Chip, Divider, Typography } from "@mui/material";
import { MarkdownPreview } from "@ui/editor/markdown/MarkdownPreview.jsx";
import { TagBadge } from "@ui/badge/TagBadge.jsx";
import { CodeViewerMockup } from "@ui/editor/code/CodeViewerMockup.jsx";
import { PreviewGeneralCard } from "./PreviewGeneralCard.jsx";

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
        markdownContent,
        starterSql,
        solutionSql,
        schemaSql,
        testcases
    } = formData;

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4.5 }}>
            {showHeader && (
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        Xem lại toàn bộ bài tập
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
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
            />

            {showDescription && (
                <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        Mô tả đề bài
                    </Typography>
                    <Divider sx={{ mt: 1, mb: 2 }} />
                    {markdownContent?.trim() ? (
                        <MarkdownPreview content={markdownContent} sx={{ p: 0, minHeight: "auto", maxHeight: "none" }} />
                    ) : (
                        <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
                            Chưa có nội dung mô tả đề bài.
                        </Typography>
                    )}
                </Box>
            )}

            {canViewSchemaSql && (
                <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        Cấu trúc bảng dữ liệu
                    </Typography>
                    <Divider sx={{ mt: 1, mb: 2 }} />
                    {schemaSql?.trim() ? (
                        <CodeViewerMockup code={schemaSql} language="sql" showDecorators={false} />
                    ) : (
                        <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
                            Chưa có câu lệnh tạo bảng.
                        </Typography>
                    )}
                </Box>
            )}

            <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    Mã khởi tạo sẵn cho học viên
                </Typography>
                <Divider sx={{ mt: 1, mb: 2 }} />
                {starterSql?.trim() ? (
                    <CodeViewerMockup code={starterSql} language="sql" showDecorators={false} />
                ) : (
                    <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
                        Chưa có mã khởi tạo sẵn cho học viên.
                    </Typography>
                )}
            </Box>

            {canViewSolutionSql && (
                <Box>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                        Lời giải chuẩn
                    </Typography>
                    <Divider sx={{ mt: 1, mb: 2 }} />
                    {solutionSql?.trim() ? (
                        <CodeViewerMockup code={solutionSql} language="sql" showDecorators={false} />
                    ) : (
                        <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
                            Chưa có lời giải chuẩn.
                        </Typography>
                    )}
                </Box>
            )}

            {canViewTestCases && (
                <Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                            Bộ kiểm thử
                        </Typography>
                        <Chip
                            label={`${testcases?.length || 0} testcase`}
                            size="small"
                            variant="outlined"
                            sx={{
                                borderRadius: 1,
                                fontWeight: 700,
                                fontSize: "0.75rem",
                                backgroundColor: "action.hover",
                                borderColor: "divider",
                                height: 24
                            }}
                        />
                    </Box>
                    <Divider sx={{ mt: 1, mb: 2 }} />
                    {testcases?.length > 0 ? (
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                            {testcases.map((tc, idx) => (
                                <Box key={tc.id || idx} sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                                            {tc.name || `Testcase ${idx + 1}`}
                                        </Typography>
                                        <TagBadge color={tc.visible ? "success" : "default"} size="small">
                                            {tc.visible ? "Hiện với học viên" : "Ẩn"}
                                        </TagBadge>
                                    </Box>
                                    <CodeViewerMockup code={tc.sql || "-- Không có dữ liệu"} language="sql" showDecorators={false} />
                                </Box>
                            ))}
                        </Box>
                    ) : (
                        <Typography variant="body2" sx={{ color: "text.secondary", fontStyle: "italic" }}>
                            Chưa có testcase nào.
                        </Typography>
                    )}
                </Box>
            )}
        </Box>
    );
};
