import {useMemo, useState} from "react";
import {Box, Card, Divider, Tab, Tabs, Typography} from "@mui/material";
import {DescriptionOutlined, FactCheckOutlined, SchoolOutlined, VerifiedOutlined} from "@mui/icons-material";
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
    const [activeTab, setActiveTab] = useState("description");

    const {
        title,
        topic,
        topicIds,
        tags,
        difficulty,
        timeLimit,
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

    const dialects = useMemo(() => {
        return Array.isArray(supportedDialects) && supportedDialects.length > 0
            ? supportedDialects
            : ["MYSQL"];
    }, [supportedDialects]);

    const getDialectLabel = (d) => {
        const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
        return found ? found.label : d;
    };

    const testcasesCount = useMemo(() => {
        const cases = testcasesByDialect?.[dialects[0]] || testcases;
        return Array.isArray(cases) ? cases.length : 0;
    }, [dialects, testcases, testcasesByDialect]);

    const testcasesTabLabel = testcasesCount > 0
        ? `Bộ kiểm thử (${testcasesCount})`
        : "Bộ kiểm thử";

    const renderDialectSqlSection = (sectionTitle, mapByDialect, fallbackSql, emptyPrefix) => (
        <Box>
            <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                {sectionTitle}
            </Typography>
            <Divider sx={{mt: 1, mb: 2}} />
            <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                {dialects.map((d) => {
                    const code = mapByDialect[d] !== undefined
                        ? mapByDialect[d]
                        : (mapByDialect[d?.toUpperCase()] !== undefined
                            ? mapByDialect[d?.toUpperCase()]
                            : (Object.keys(mapByDialect).length === 0 && d === dialects[0] ? fallbackSql : ""));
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
                                    {emptyPrefix} {getDialectLabel(d)}.
                                </Typography>
                            )}
                        </Box>
                    );
                })}
            </Box>
        </Box>
    );

    if (!showHeader) {
        return (
            <Box sx={{display: "flex", flexDirection: "column", gap: 4}}>
                <PreviewGeneralCard
                    title={title}
                    difficulty={difficulty}
                    topic={topic}
                    topicIds={topicIds}
                    tags={tags}
                    topicOptions={topicOptions}
                    timeLimit={timeLimit}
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

                {canViewSchemaSql && renderDialectSqlSection(
                    "Cấu trúc bảng dữ liệu",
                    schemasByDialect,
                    schemaSql,
                    "Chưa có câu lệnh tạo bảng cho"
                )}

                {renderDialectSqlSection(
                    "Mã khởi tạo sẵn cho học viên",
                    startersByDialect,
                    starterSql,
                    "Chưa có mã khởi tạo sẵn cho"
                )}

                {canViewSolutionSql && renderDialectSqlSection(
                    "Lời giải chuẩn",
                    solutionsByDialect,
                    solutionSql,
                    "Chưa có lời giải chuẩn cho"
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
    }

    return (
        <Card
            elevation={0}
            sx={{
                flex: 1,
                minHeight: 0,
                height: {xs: "auto", lg: "100%"},
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden"
            }}
        >
            <Box
                sx={{
                    px: 2,
                    py: 1,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1,
                    flexShrink: 0
                }}
            >
                <Tabs
                    value={activeTab}
                    onChange={(_, val) => setActiveTab(val)}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{
                        minHeight: 36,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 700,
                            minHeight: 36,
                            fontSize: "0.8125rem",
                            px: 1.5,
                            py: 0.5
                        }
                    }}
                >
                    <Tab
                        value="description"
                        icon={<DescriptionOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label="Đề bài"
                    />
                    <Tab
                        value="config"
                        icon={<SchoolOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label="Cấu hình chi tiết"
                    />
                    {canViewTestCases && (
                        <Tab
                            value="testcases"
                            icon={<FactCheckOutlined sx={{fontSize: 16}} />}
                            iconPosition="start"
                            label={testcasesTabLabel}
                        />
                    )}
                    {canViewSolutionSql && (
                        <Tab
                            value="solution"
                            icon={<VerifiedOutlined sx={{fontSize: 16}} />}
                            iconPosition="start"
                            label="Lời giải chuẩn"
                        />
                    )}
                </Tabs>
            </Box>

            <Box sx={{flex: 1, minHeight: 0, overflowY: "auto", p: 2.5, display: "flex", flexDirection: "column"}}>
                {activeTab === "description" && (
                    markdownContent?.trim() ? (
                        <MarkdownPreview
                            content={markdownContent}
                            sx={{p: 0, minHeight: "auto", maxHeight: "none", overflowY: "visible", "& > *:first-of-type": {mt: 0}}}
                        />
                    ) : (
                        <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                            Chưa có nội dung mô tả đề bài.
                        </Typography>
                    )
                )}

                {activeTab === "config" && (
                    <Box sx={{display: "flex", flexDirection: "column", gap: 4}}>
                        <PreviewGeneralCard
                            title={title}
                            difficulty={difficulty}
                            topic={topic}
                            topicIds={topicIds}
                            tags={tags}
                            topicOptions={topicOptions}
                            timeLimit={timeLimit}
                            questionType={questionType}
                            status={status || problemStatus}
                            visibility={visibility}
                            supportedDialects={supportedDialects}
                        />

                        {canViewSchemaSql && renderDialectSqlSection(
                            "Cấu trúc bảng dữ liệu",
                            schemasByDialect,
                            schemaSql,
                            "Chưa có câu lệnh tạo bảng cho"
                        )}

                        {renderDialectSqlSection(
                            "Mã khởi tạo sẵn cho học viên",
                            startersByDialect,
                            starterSql,
                            "Chưa có mã khởi tạo sẵn cho"
                        )}
                    </Box>
                )}

                {activeTab === "testcases" && canViewTestCases && (
                    <ProblemTestCasesPreview
                        dialects={dialects}
                        testcases={testcases}
                        testcasesByDialect={testcasesByDialect}
                        showTitle={false}
                    />
                )}

                {activeTab === "solution" && canViewSolutionSql && (
                    renderDialectSqlSection(
                        "Truy vấn lời giải chuẩn",
                        solutionsByDialect,
                        solutionSql,
                        "Chưa có lời giải chuẩn cho"
                    )
                )}
            </Box>
        </Card>
    );
};