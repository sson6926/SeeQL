import {Accordion, AccordionDetails, AccordionSummary, Box, Divider, Typography} from "@mui/material";
import {Code, DataObject, Description, KeyboardArrowDown, TableChart} from "@mui/icons-material";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {PreviewGeneralCard} from "./PreviewGeneralCard.jsx";

const accordionSx = {
    border: "1px solid",
    borderColor: "divider",
    borderRadius: "8px !important",
    backgroundColor: "background.paper",
    "&:before": {display: "none"}
};

export const ProblemPreviewStep = ({
    formData,
    showHeader = true,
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
        tags,
        markdownContent,
        starterSql,
        solutionSql,
        schemaSql,
        testcases
    } = formData;

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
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
                timeLimit={timeLimit}
                memoryLimit={memoryLimit}
                tags={tags}
            />

            <Accordion defaultExpanded elevation={0} sx={accordionSx}>
                <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1.25}}>
                        <Description sx={{fontSize: 20, color: "primary.main"}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                            Mô tả đề bài
                        </Typography>
                    </Box>
                </AccordionSummary>
                <AccordionDetails sx={{px: 3, pb: 3, pt: 0}}>
                    <Divider sx={{mb: 2}} />
                    {markdownContent?.trim() ? (
                        <MarkdownPreview content={markdownContent} sx={{p: 0, minHeight: "auto", maxHeight: "none"}} />
                    ) : (
                        <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                            Chưa có nội dung mô tả đề bài.
                        </Typography>
                    )}
                </AccordionDetails>
            </Accordion>

            {canViewSchemaSql && (
                <Accordion defaultExpanded elevation={0} sx={accordionSx}>
                    <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1.25}}>
                            <TableChart sx={{fontSize: 20, color: "primary.main"}} />
                            <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                                Cấu trúc bảng dữ liệu (DDL Schema)
                            </Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{px: 3, pb: 3, pt: 0}}>
                        <Divider sx={{mb: 2}} />
                        {schemaSql?.trim() ? (
                            <CodeViewerMockup code={schemaSql} language="sql" showDecorators={false} />
                        ) : (
                            <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                                Chưa có câu lệnh tạo bảng.
                            </Typography>
                        )}
                    </AccordionDetails>
                </Accordion>
            )}

            {canViewSolutionSql && (starterSql?.trim() || solutionSql?.trim()) && (
                <Accordion elevation={0} sx={accordionSx}>
                    <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1.25}}>
                            <Code sx={{fontSize: 20, color: "primary.main"}} />
                            <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                                Mã khởi tạo & lời giải
                            </Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{px: 3, pb: 3, pt: 0}}>
                        <Divider sx={{mb: 2}} />
                        {starterSql?.trim() && (
                            <Box sx={{mb: 2.5}}>
                                <Typography variant="body2" sx={{fontWeight: 700, mb: 0.5}}>Mã khởi tạo sẵn (Starter SQL):</Typography>
                                <CodeViewerMockup code={starterSql} language="sql" showDecorators={false} />
                            </Box>
                        )}
                        {solutionSql?.trim() && (
                            <Box>
                                <Typography variant="body2" sx={{fontWeight: 700, mb: 0.5}}>Lời giải chuẩn (Solution SQL):</Typography>
                                <CodeViewerMockup code={solutionSql} language="sql" showDecorators={false} />
                            </Box>
                        )}
                    </AccordionDetails>
                </Accordion>
            )}

            {canViewTestCases && (
                <Accordion defaultExpanded elevation={0} sx={accordionSx}>
                    <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                        <Box sx={{display: "flex", alignItems: "center", gap: 1.25}}>
                            <DataObject sx={{fontSize: 20, color: "primary.main"}} />
                            <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                                Bộ kiểm thử ({testcases?.length || 0} Testcases)
                            </Typography>
                        </Box>
                    </AccordionSummary>
                    <AccordionDetails sx={{px: 3, pb: 3, pt: 0}}>
                        <Divider sx={{mb: 2}} />
                        {testcases?.length > 0 ? (
                            <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                                {testcases.map((tc, idx) => (
                                    <Box key={tc.id || idx} sx={{p: 2, borderRadius: 1.5, border: "1px solid", borderColor: "divider", backgroundColor: "action.hover"}}>
                                        <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1}}>
                                            <Typography variant="body2" sx={{fontWeight: 700}}>
                                                {tc.name || `Testcase ${idx + 1}`}
                                            </Typography>
                                            <TagBadge color={tc.visible ? "success" : "default"} size="small">
                                                {tc.visible ? "Hiện với học viên" : "Ẩn (Chấm ngầm)"}
                                            </TagBadge>
                                        </Box>
                                        <CodeViewerMockup code={tc.sql || "-- Không có dữ liệu"} language="sql" showDecorators={false} sx={{mt: 1}} />
                                    </Box>
                                ))}
                            </Box>
                        ) : (
                            <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                                Chưa có testcase nào.
                            </Typography>
                        )}
                    </AccordionDetails>
                </Accordion>
            )}
        </Box>
    );
};
