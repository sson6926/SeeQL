import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Card,
    Divider,
    Grid,
    Typography
} from "@mui/material";
import {
    Code,
    DataObject,
    Description,
    KeyboardArrowDown,
    TableChart
} from "@mui/icons-material";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";
import {TagBadge} from "@ui/badge/TagBadge.jsx";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {
    getDifficultyTagProps,
    getTopicLabel
} from "@utils/problem/problemHelpers.js";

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

    const diffProps = getDifficultyTagProps(difficulty);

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

            <Card elevation={0} sx={{p: 3, borderRadius: 2, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper"}}>
                <Typography variant="subtitle1" sx={{fontWeight: 700, mb: 2}}>
                    Thông tin chung
                </Typography>
                <Divider sx={{mb: 2.5}} />

                <Grid container spacing={2}>
                    <Grid size={{xs: 12, sm: 6}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Tiêu đề bài tập</Typography>
                        <Typography variant="body1" sx={{fontWeight: 700, mt: 0.25}}>{title || "Chưa nhập tiêu đề"}</Typography>
                    </Grid>

                    <Grid size={{xs: 6, sm: 3}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>Độ khó</Typography>
                        <TagBadge
                            color={diffProps.color}
                            size="small"
                        >
                            {diffProps.label}
                        </TagBadge>
                    </Grid>

                    <Grid size={{xs: 6, sm: 3}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Chủ đề</Typography>
                        <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>
                            {getTopicLabel(topic)}
                        </Typography>
                    </Grid>

                    <Grid size={{xs: 6, sm: 3}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Thời gian chạy tối đa</Typography>
                        <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>{timeLimit} ms</Typography>
                    </Grid>

                    <Grid size={{xs: 6, sm: 3}}>
                        <Typography variant="caption" sx={{color: "text.secondary", display: "block"}}>Bộ nhớ tối đa</Typography>
                        <Typography variant="body2" sx={{fontWeight: 600, mt: 0.25}}>{memoryLimit} MB</Typography>
                    </Grid>

                    {tags && (
                        <Grid size={{xs: 12, sm: 12}}>
                            <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>Thẻ phân loại</Typography>
                            <Box sx={{display: "flex", flexWrap: "wrap", gap: 1}}>
                                 {tags.split(",").map((t) => t.trim()).filter(Boolean).map((tag, idx) => (
                                    <TagBadge key={idx} size="small">
                                        {tag}
                                    </TagBadge>
                                ))}
                            </Box>
                        </Grid>
                    )}
                </Grid>
            </Card>

            <Accordion
                defaultExpanded
                elevation={0}
                sx={{
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "8px !important",
                    backgroundColor: "background.paper",
                    "&:before": {display: "none"}
                }}
            >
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
                <Accordion
                    defaultExpanded
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: "8px !important",
                        backgroundColor: "background.paper",
                        "&:before": {display: "none"}
                    }}
                >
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
                <Accordion
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: "8px !important",
                        backgroundColor: "background.paper",
                        "&:before": {display: "none"}
                    }}
                >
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
                <Accordion
                    defaultExpanded
                    elevation={0}
                    sx={{
                        border: "1px solid",
                        borderColor: "divider",
                        borderRadius: "8px !important",
                        backgroundColor: "background.paper",
                        "&:before": {display: "none"}
                    }}
                >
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
                                            <TagBadge
                                                color={tc.visible ? "success" : "default"}
                                                size="small"
                                            >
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
