import {useMemo, useState} from "react";
import {Accordion, AccordionDetails, AccordionSummary, Box, Tab, Tabs, Typography} from "@mui/material";
import {ExpandMore, RuleFolderOutlined, TerminalOutlined} from "@mui/icons-material";
import {CodeViewerMockup} from "@ui/editor/code/CodeViewerMockup.jsx";
import {PracticeOutputPanel, SqlResultTable} from "./PracticeOutputPanel.jsx";
import {parseSqlInsertToTables} from "@utils/problem/sqlInsertParser.js";

export const ProblemConsoleAccordion = ({
    expanded = false,
    onToggle,
    activeTab = 0,
    onTabChange,
    testcases = [],
    result = null,
    isLoading = false,
    diagnose = null
}) => {
    const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);

    const handleTabClick = (event, newTab) => {
        event.stopPropagation();
        onTabChange?.(newTab);
        if (!expanded) {
            onToggle?.();
        }
    };

    const currentCase = testcases[selectedCaseIdx] || testcases[0] || null;

    const parsedTables = useMemo(() => {
        return parseSqlInsertToTables(currentCase?.sql);
    }, [currentCase?.sql]);

    return (
        <Accordion
            expanded={expanded}
            onChange={onToggle}
            disableGutters
            elevation={0}
            sx={{
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                "&:before": {display: "none"},
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                height: expanded ? {xs: 340, lg: 300} : 48,
                minHeight: 48,
                flexShrink: 0,
                transition: "height 0.25s ease",
                "& .MuiCollapse-root": {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden"
                },
                "& .MuiCollapse-wrapper": {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden"
                },
                "& .MuiCollapse-wrapperInner": {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden"
                }
            }}
        >
            <AccordionSummary
                component="div"
                expandIcon={<ExpandMore sx={{fontSize: 20}} />}
                sx={{
                    minHeight: 48,
                    maxHeight: 48,
                    px: 1.5,
                    cursor: "pointer",
                    borderBottom: expanded ? "1px solid" : "none",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    "& .MuiAccordionSummary-content": {
                        my: 0,
                        alignItems: "center"
                    }
                }}
            >
                <Tabs
                    value={activeTab}
                    onChange={handleTabClick}
                    onClick={(e) => e.stopPropagation()}
                    variant="scrollable"
                    scrollButtons="auto"
                    allowScrollButtonsMobile
                    sx={{
                        minHeight: 40,
                        "& .MuiTab-root": {
                            textTransform: "none",
                            fontWeight: 700,
                            minHeight: 40,
                            fontSize: "0.8125rem",
                            px: 1.5
                        }
                    }}
                >
                    <Tab
                        icon={<RuleFolderOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label="Testcase mẫu"
                    />
                    <Tab
                        icon={<TerminalOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label="Kết quả test"
                    />
                </Tabs>
            </AccordionSummary>

            <AccordionDetails
                sx={{
                    p: 2,
                    flex: 1,
                    minHeight: 0,
                    height: "100%",
                    maxHeight: {xs: "calc(340px - 48px)", lg: "calc(300px - 48px)"},
                    overflowY: "auto",
                    overflowX: "auto"
                }}
            >
                {activeTab === 0 ? (
                    testcases.length === 0 ? (
                        <Box sx={{py: 3, textAlign: "center"}}>
                            <Typography variant="body2" sx={{color: "text.secondary"}}>
                                Chưa có testcase mẫu nào cho bài tập này.
                            </Typography>
                        </Box>
                    ) : (
                        <Box sx={{display: "flex", flexDirection: "column", gap: 1.5, minWidth: 0}}>
                            {testcases.length > 1 && (
                                <Tabs
                                    value={selectedCaseIdx}
                                    onChange={(e, val) => setSelectedCaseIdx(val)}
                                    variant="scrollable"
                                    scrollButtons="auto"
                                    allowScrollButtonsMobile
                                    sx={{
                                        minHeight: 32,
                                        maxWidth: "100%",
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                        "& .MuiTab-root": {
                                            textTransform: "none",
                                            fontWeight: 600,
                                            minHeight: 32,
                                            fontSize: "0.75rem",
                                            py: 0.5,
                                            px: 1.5,
                                            whiteSpace: "nowrap"
                                        }
                                    }}
                                >
                                    {testcases.map((tc, idx) => (
                                        <Tab key={tc.id || idx} label={tc.name || `Testcase ${idx + 1}`} />
                                    ))}
                                </Tabs>
                            )}

                            {parsedTables.length > 0 ? (
                                <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                                    {parsedTables.map((tbl) => (
                                        <Box key={tbl.tableName} sx={{display: "flex", flexDirection: "column", gap: 0.75}}>
                                            <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary"}}>
                                                Bảng: <code>{tbl.tableName}</code>
                                            </Typography>
                                            <SqlResultTable columns={tbl.columns} rows={tbl.rows} />
                                        </Box>
                                    ))}
                                </Box>
                            ) : (
                                <Box>
                                    <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", mb: 0.5, display: "block"}}>
                                        Dữ liệu kiểm thử mẫu:
                                    </Typography>
                                    <CodeViewerMockup
                                        code={currentCase?.sql || "-- Không có dữ liệu đầu vào cho testcase này."}
                                        language="sql"
                                        showDecorators={false}
                                    />
                                </Box>
                            )}
                        </Box>
                    )
                ) : (
                    <PracticeOutputPanel result={result} isLoading={isLoading} diagnose={diagnose} />
                )}
            </AccordionDetails>
        </Accordion>
    );
};
