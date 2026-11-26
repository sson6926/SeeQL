import {useMemo, useState} from "react";
import {Box, Button, Divider, Tab, Tabs, Typography} from "@mui/material";
import {VisibilityOffOutlined, VisibilityOutlined} from "@mui/icons-material";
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
    const activeDialects = useMemo(() => {
        return Array.isArray(dialects) && dialects.length > 0
            ? dialects
            : ["MYSQL"];
    }, [dialects]);

    const [selectedDialect, setSelectedDialect] = useState(activeDialects[0]);
    const currentDialect = activeDialects.includes(selectedDialect) ? selectedDialect : activeDialects[0];

    const cases = testcasesByDialect[currentDialect] !== undefined
        ? testcasesByDialect[currentDialect]
        : (currentDialect === activeDialects[0] ? testcases : []);

    const [activeCaseIndex, setActiveCaseIndex] = useState(0);
    const safeCaseIndex = Array.isArray(cases) && cases.length > 0
        ? Math.min(activeCaseIndex, cases.length - 1)
        : 0;
    const activeCase = Array.isArray(cases) ? (cases[safeCaseIndex] || null) : null;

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
                    <Divider sx={{mt: 1, mb: 0.5}} />
                </Box>
            )}

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 1.5
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <TagBadge color="neutral" size="small">
                        {getDialectLabel(currentDialect)}
                    </TagBadge>
                    <Typography variant="caption" sx={{color: "text.secondary", fontWeight: 600}}>
                        {cases?.length || 0} bộ kiểm thử
                    </Typography>
                </Box>

                <Box sx={{display: "flex", alignItems: "center", flexWrap: "wrap", gap: 0.75}}>
                    <Typography variant="caption" sx={{fontWeight: 600, color: "text.secondary"}}>
                        Phương ngữ:
                    </Typography>
                    {activeDialects.map((d) => {
                        const isSelected = d === currentDialect;
                        return (
                            <Button
                                key={d}
                                size="small"
                                variant={isSelected ? "contained" : "outlined"}
                                color={isSelected ? "primary" : "inherit"}
                                onClick={() => {
                                    setSelectedDialect(d);
                                    setActiveCaseIndex(0);
                                }}
                                sx={{
                                    fontWeight: 600,
                                    borderRadius: 1,
                                    textTransform: "none",
                                    minWidth: 80,
                                    py: 0.25,
                                    boxShadow: "none",
                                    ...(!isSelected ? {borderColor: "divider", color: "text.primary"} : {})
                                }}
                            >
                                {getDialectLabel(d)}
                            </Button>
                        );
                    })}
                </Box>
            </Box>

            {Array.isArray(cases) && cases.length > 0 ? (
                <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
                    <Box sx={{borderBottom: "1px solid", borderColor: "divider"}}>
                        <Tabs
                            value={safeCaseIndex}
                            onChange={(_, val) => setActiveCaseIndex(val)}
                            variant="scrollable"
                            allowScrollButtonsMobile
                            sx={{
                                minHeight: 38,
                                "& .MuiTab-root": {
                                    textTransform: "none",
                                    fontWeight: 700,
                                    minHeight: 38,
                                    fontSize: "0.8125rem",
                                    px: 1.5
                                }
                            }}
                        >
                            {cases.map((tc, idx) => (
                                <Tab
                                    key={tc.id || idx}
                                    value={idx}
                                    icon={tc.visible
                                        ? <VisibilityOutlined sx={{fontSize: 15, color: "success.main"}} />
                                        : <VisibilityOffOutlined sx={{fontSize: 15, color: "text.secondary"}} />}
                                    iconPosition="start"
                                    label={tc.name || `Testcase ${idx + 1}`}
                                />
                            ))}
                        </Tabs>
                    </Box>

                    {activeCase && (
                        <Box sx={{display: "flex", flexDirection: "column", gap: 1.25}}>
                            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                                <Typography variant="body2" sx={{fontWeight: 700}}>
                                    {activeCase.name || `Bộ kiểm thử ${safeCaseIndex + 1}`}
                                </Typography>
                                <TagBadge color={activeCase.visible ? "success" : "default"} size="small">
                                    {activeCase.visible ? "Hiện với học viên" : "Ẩn với học viên"}
                                </TagBadge>
                            </Box>
                            <CodeViewerMockup code={activeCase.sql || "-- Không có dữ liệu"} language="sql" showDecorators={false} />
                        </Box>
                    )}
                </Box>
            ) : (
                <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                    Chưa có bộ kiểm thử nào cho {getDialectLabel(currentDialect)}.
                </Typography>
            )}
        </Box>
    );
};