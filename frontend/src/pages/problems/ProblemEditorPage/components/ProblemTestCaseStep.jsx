import {useMemo, useState} from "react";
import {Box, Button, Typography} from "@mui/material";
import {Add, AutoModeOutlined, ContentCopyOutlined} from "@mui/icons-material";
import {AVAILABLE_DIALECTS} from "@constants/problemConstants.js";
import {convertTestCaseSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {TestCaseItemCard} from "./TestCaseItemCard.jsx";

export const ProblemTestCaseStep = ({
    testcases = [],
    supportedDialects = ["MYSQL"],
    testcasesByDialect = {},
    onChange
}) => {
    const dialects = useMemo(() => {
        return Array.isArray(supportedDialects) && supportedDialects.length > 0
            ? supportedDialects
            : ["MYSQL"];
    }, [supportedDialects]);

    const [activeDialect, setActiveDialect] = useState(dialects[0]);
    const currentDialect = dialects.includes(activeDialect) ? activeDialect : dialects[0];

    const currentCases = testcasesByDialect[currentDialect] !== undefined
        ? testcasesByDialect[currentDialect]
        : (currentDialect === dialects[0] ? testcases : []);

    const getDialectLabel = (d) => {
        const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
        return found ? found.label : d;
    };

    const handleAddTestcase = () => {
        const newCase = {
            id: String(Date.now()),
            name: `Bộ kiểm thử ${currentCases.length + 1}`,
            visible: true,
            sql: ""
        };
        onChange([...currentCases, newCase], currentDialect);
    };

    const handleRemoveTestcase = (id) => {
        onChange(currentCases.filter((tc) => tc.id !== id), currentDialect);
    };

    const handleUpdateTestcase = (id, field, value) => {
        onChange(
            currentCases.map((tc) => (tc.id === id ? {...tc, [field]: value} : tc)),
            currentDialect
        );
    };

    const hasAnyCases = dialects.some((d) => {
        const cases = testcasesByDialect[d] !== undefined ? testcasesByDialect[d] : (d === dialects[0] ? testcases : []);
        return Array.isArray(cases) && cases.length > 0;
    });

    const handleSyncToAllDialects = () => {
        let sourceCases = currentCases;
        let sourceDialect = currentDialect;

        if (!sourceCases || sourceCases.length === 0) {
            const foundDialect = dialects.find((d) => {
                const cases = testcasesByDialect[d] !== undefined ? testcasesByDialect[d] : (d === dialects[0] ? testcases : []);
                return Array.isArray(cases) && cases.length > 0;
            });
            if (foundDialect) {
                sourceDialect = foundDialect;
                sourceCases = testcasesByDialect[foundDialect] !== undefined ? testcasesByDialect[foundDialect] : (foundDialect === dialects[0] ? testcases : []);
            }
        }

        if (!sourceCases || sourceCases.length === 0) return;

        dialects.forEach((d) => {
            if (d !== sourceDialect) {
                const converted = sourceCases.map((tc, idx) => ({
                    ...tc,
                    id: `${Date.now()}_${idx}`,
                    sql: convertTestCaseSql(tc.sql, d)
                }));
                onChange(converted, d);
            }
        });
    };

    const handleCopyFromOther = (sourceDialect) => {
        const sourceCases = testcasesByDialect[sourceDialect] || (sourceDialect === dialects[0] ? testcases : []);
        if (Array.isArray(sourceCases) && sourceCases.length > 0) {
            const cloned = sourceCases.map((tc, idx) => ({
                ...tc,
                id: `${Date.now()}_${idx}`
            }));
            onChange(cloned, currentDialect);
        }
    };

    const otherDialectWithCases = dialects.find(
        (d) => d !== currentDialect && ((testcasesByDialect[d] && testcasesByDialect[d].length > 0) || (d === dialects[0] && testcases.length > 0))
    );

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 3}}>
            <Box sx={{display: "flex", flexDirection: "column", gap: 1.5}}>
                <Box>
                    <Typography variant="h6" sx={{fontWeight: 700}}>
                        Bộ kiểm thử: {getDialectLabel(currentDialect)}
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Thêm các câu lệnh SQL chèn dữ liệu mẫu và cấu hình ẩn hoặc hiện đối với học viên cho phương ngữ này.
                    </Typography>
                </Box>

                <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5}}>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1, p: 0.5, borderRadius: 1.5, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper"}}>
                        <Typography variant="caption" sx={{fontWeight: 600, color: "text.secondary", px: 1}}>
                            Phương ngữ:
                        </Typography>
                        {dialects.map((d) => {
                            const isSelected = d === currentDialect;
                            return (
                                <Button
                                    key={d}
                                    size="small"
                                    variant={isSelected ? "contained" : "outlined"}
                                    color={isSelected ? "primary" : "inherit"}
                                    onClick={() => setActiveDialect(d)}
                                    sx={{
                                        fontWeight: 600,
                                        borderRadius: 1,
                                        textTransform: "none",
                                        minWidth: 84,
                                        py: 0.5,
                                        boxShadow: "none"
                                    }}
                                >
                                    {getDialectLabel(d)}
                                </Button>
                            );
                        })}
                    </Box>

                    {dialects.length > 1 && (
                        <Button
                            size="small"
                            variant="outlined"
                            startIcon={<AutoModeOutlined />}
                            onClick={handleSyncToAllDialects}
                            disabled={!hasAnyCases}
                            sx={{fontWeight: 600, borderRadius: 1, textTransform: "none"}}
                        >
                            Tự động đồng bộ
                        </Button>
                    )}
                </Box>
            </Box>

            {currentCases.length === 0 && otherDialectWithCases && (
                <Box sx={{p: 2, borderRadius: 1.5, backgroundColor: "action.hover", border: "1px dashed", borderColor: "divider", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Chưa có bộ kiểm thử nào cho {getDialectLabel(currentDialect)}. Bạn có thể sao chép dữ liệu từ {getDialectLabel(otherDialectWithCases)}.
                    </Typography>
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<ContentCopyOutlined />}
                        onClick={() => handleCopyFromOther(otherDialectWithCases)}
                        sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5}}
                    >
                        Sao chép từ {getDialectLabel(otherDialectWithCases)}
                    </Button>
                </Box>
            )}

            {currentCases.map((tc, index) => (
                <TestCaseItemCard
                    key={tc.id}
                    testcase={tc}
                    index={index}
                    onUpdate={handleUpdateTestcase}
                    onRemove={handleRemoveTestcase}
                />
            ))}

            <Box sx={{display: "flex", justifyContent: "center", mt: 1}}>
                <Button
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={handleAddTestcase}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        borderColor: "divider",
                        color: "text.primary",
                        py: 1,
                        px: 3,
                        "&:hover": {borderColor: "primary.main", backgroundColor: "action.hover"}
                    }}
                >
                    Thêm Testcase mới
                </Button>
            </Box>
        </Box>
    );
};
