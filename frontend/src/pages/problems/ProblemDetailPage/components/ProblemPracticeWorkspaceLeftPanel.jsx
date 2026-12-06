import {useMemo, useState} from "react";
import {Box, Card, Tab, Tabs} from "@mui/material";
import {AutoAwesomeOutlined, DescriptionOutlined, FactCheckOutlined, HistoryOutlined, SchoolOutlined, VerifiedOutlined} from "@mui/icons-material";
import {ProblemDescriptionTab} from "./ProblemDescriptionTab.jsx";
import {ProblemConfigDetailTab} from "./ProblemConfigDetailTab.jsx";
import {ProblemTestCasesTab} from "./ProblemTestCasesTab.jsx";
import {ProblemSolutionTab} from "./ProblemSolutionTab.jsx";
import {ProblemSubmissionsTab} from "./ProblemSubmissionsTab.jsx";
import {ProblemAiAssistantTab} from "./ai/ProblemAiAssistantTab.jsx";

export const ProblemPracticeWorkspaceLeftPanel = ({
    problem,
    submissions = [],
    isSubmissionsLoading = false,
    canViewInternalDetails = false,
    previewFormData = null,
    canViewSchemaSql = true,
    canViewSolutionSql = true,
    aiContext = null,
    sx = {}
}) => {
    const [activeTab, setActiveTab] = useState("description");

    const currentTab = useMemo(() => {
        if (!canViewInternalDetails && (activeTab === "config" || activeTab === "testcases" || activeTab === "solution")) {
            return "description";
        }
        return activeTab;
    }, [activeTab, canViewInternalDetails]);

    const historyTabLabel = submissions.length > 0
        ? `Lịch sử nộp (${submissions.length})`
        : "Lịch sử nộp";

    const testcasesCount = useMemo(() => {
        if (!previewFormData) return 0;
        const dialects = Array.isArray(previewFormData.supportedDialects) && previewFormData.supportedDialects.length > 0
            ? previewFormData.supportedDialects
            : ["MYSQL"];
        const cases = previewFormData.testcasesByDialect?.[dialects[0]] || previewFormData.testcases;
        return Array.isArray(cases) ? cases.length : 0;
    }, [previewFormData]);

    const testcasesTabLabel = testcasesCount > 0
        ? `Bộ kiểm thử (${testcasesCount})`
        : "Bộ kiểm thử";

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                height: {xs: "auto", lg: "100%"},
                maxHeight: {xs: 500, lg: "none"},
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                minHeight: 0,
                ...sx
            }}
        >
            <Box
                sx={{
                    px: 1.5,
                    minHeight: 49,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1
                }}
            >
                <Tabs
                    value={currentTab}
                    onChange={(e, val) => setActiveTab(val)}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{
                        minHeight: 48,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 700,
                            minHeight: 48,
                            fontSize: "0.8125rem",
                            px: 1.5
                        }
                    }}
                >
                    <Tab
                        value="description"
                        icon={<DescriptionOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label="Đề bài"
                    />

                    {canViewInternalDetails && (
                        <Tab
                            value="config"
                            icon={<SchoolOutlined sx={{fontSize: 16}} />}
                            iconPosition="start"
                            label="Cấu hình chi tiết"
                        />
                    )}

                    {canViewInternalDetails && (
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

                    <Tab
                        value="history"
                        icon={<HistoryOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label={historyTabLabel}
                    />

                    {aiContext && (
                        <Tab
                            value="ai"
                            icon={<AutoAwesomeOutlined sx={{fontSize: 16}} />}
                            iconPosition="start"
                            label="Trợ lý AI"
                        />
                    )}
                </Tabs>
            </Box>

            <Box sx={{flex: 1, minHeight: 0, overflowY: "auto", display: "flex", flexDirection: "column"}}>
                {currentTab === "description" && (
                    <ProblemDescriptionTab problem={problem} />
                )}

                {canViewInternalDetails && currentTab === "config" && (
                    <ProblemConfigDetailTab
                        previewFormData={previewFormData}
                        canViewSchemaSql={canViewSchemaSql}
                        canViewSolutionSql={canViewSolutionSql}
                    />
                )}

                {canViewInternalDetails && currentTab === "testcases" && (
                    <ProblemTestCasesTab previewFormData={previewFormData} />
                )}

                {canViewSolutionSql && currentTab === "solution" && (
                    <ProblemSolutionTab previewFormData={previewFormData} />
                )}

                {currentTab === "history" && (
                    <ProblemSubmissionsTab
                        submissions={submissions}
                        isLoading={isSubmissionsLoading}
                        canViewInternalDetails={canViewInternalDetails}
                    />
                )}

                {aiContext && (
                    <ProblemAiAssistantTab problemSlug={aiContext.problemSlug} sql={aiContext.sql} isVisible={currentTab === "ai"} />
                )}
            </Box>
        </Card>
    );
};
