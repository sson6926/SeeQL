import {useMemo, useState} from "react";
import {Box, Button, Card, Tab, Tabs, Typography} from "@mui/material";
import {
    Add,
    CodeOutlined,
    ContentCopyOutlined,
    TableChartOutlined,
    VisibilityOffOutlined,
    VisibilityOutlined
} from "@mui/icons-material";
import {AVAILABLE_DIALECTS} from "@constants/problemConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {convertTestCaseSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {TestCaseItemCard} from "./TestCaseItemCard.jsx";

export const ProblemTestCaseStep = ({
    testcases = [],
    supportedDialects = ["MYSQL"],
    testcasesByDialect = {},
    schemaSql = "",
    schemasByDialect = {},
    syncSignal = 0,
    onChange
}) => {
    const {showSuccess} = useAppSnackbar();
    const dialects = useMemo(() => {
        return Array.isArray(supportedDialects) && supportedDialects.length > 0
            ? supportedDialects
            : ["MYSQL"];
    }, [supportedDialects]);

    const [activeDialect, setActiveDialect] = useState(dialects[0]);
    const [inputMode, setInputMode] = useState("code");
    const currentDialect = dialects.includes(activeDialect) ? activeDialect : dialects[0];

    const currentSchemaSql = useMemo(() => {
        const direct = schemasByDialect[currentDialect];
        if (direct && direct.trim()) return direct;
        const primary = schemasByDialect[dialects[0]];
        if (primary && primary.trim()) return primary;
        const anyNonEmpty = Object.values(schemasByDialect).find((s) => typeof s === "string" && s.trim());
        return anyNonEmpty || schemaSql || "";
    }, [currentDialect, dialects, schemaSql, schemasByDialect]);

    const currentCases = testcasesByDialect[currentDialect] !== undefined
        ? testcasesByDialect[currentDialect]
        : (currentDialect === dialects[0] ? testcases : []);

    const [activeCaseIndex, setActiveCaseIndex] = useState(0);
    const safeCaseIndex = currentCases.length > 0
        ? Math.min(activeCaseIndex, currentCases.length - 1)
        : 0;
    const activeCase = currentCases[safeCaseIndex] || null;

    const getDialectLabel = (d) => {
        const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
        return found ? found.label : d;
    };

    const handleAddTestcase = () => {
        const newCase = {
            id: String(Date.now()),
            name: `Bộ kiểm thử ${currentCases.length + 1}`,
            visible: currentCases.length === 0,
            sql: ""
        };
        const nextList = [...currentCases, newCase];
        onChange(nextList, currentDialect);
        setActiveCaseIndex(nextList.length - 1);
    };

    const handleRemoveTestcase = (id) => {
        const nextList = currentCases.filter((tc) => tc.id !== id);
        onChange(nextList, currentDialect);
        setActiveCaseIndex((prev) => Math.max(0, Math.min(prev, nextList.length - 1)));
    };

    const handleUpdateTestcase = (id, field, value) => {
        onChange(
            currentCases.map((tc) => (tc.id === id ? {...tc, [field]: value} : tc)),
            currentDialect
        );
    };

    const handleCopyFromOther = (sourceDialect) => {
        const sourceCases = testcasesByDialect[sourceDialect] || (sourceDialect === dialects[0] ? testcases : []);
        if (Array.isArray(sourceCases) && sourceCases.length > 0) {
            const cloned = sourceCases.map((tc, idx) => ({
                ...tc,
                id: `${Date.now()}_${idx}`,
                sql: convertTestCaseSql(tc.sql, currentDialect)
            }));
            onChange(cloned, currentDialect);
            setActiveCaseIndex(0);
            showSuccess(`Đã sao chép bộ kiểm thử từ ${getDialectLabel(sourceDialect)} sang ${getDialectLabel(currentDialect)}!`);
        }
    };

    const otherDialectWithCases = dialects.find(
        (d) => d !== currentDialect && ((testcasesByDialect[d] && testcasesByDialect[d].length > 0) || (d === dialects[0] && testcases.length > 0))
    );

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
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1.25,
                    flexShrink: 0
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1, flex: 1, minWidth: 260, overflow: "hidden"}}>
                    {currentCases.length > 0 && (
                        <Tabs
                            value={safeCaseIndex}
                            onChange={(_, val) => setActiveCaseIndex(val)}
                            variant="scrollable"
                            allowScrollButtonsMobile
                            sx={{
                                minHeight: 36,
                                maxWidth: "100%",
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
                            {currentCases.map((tc, idx) => (
                                <Tab
                                    key={tc.id}
                                    value={idx}
                                    icon={tc.visible
                                        ? <VisibilityOutlined sx={{fontSize: 15, color: "success.main"}} />
                                        : <VisibilityOffOutlined sx={{fontSize: 15, color: "text.secondary"}} />}
                                    iconPosition="start"
                                    label={tc.name || `Testcase ${idx + 1}`}
                                />
                            ))}
                        </Tabs>
                    )}

                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={handleAddTestcase}
                        sx={{
                            borderRadius: 1,
                            textTransform: "none",
                            fontWeight: 600,
                            borderColor: "divider",
                            color: "text.primary",
                            whiteSpace: "nowrap",
                            flexShrink: 0
                        }}
                    >
                        Thêm testcase
                    </Button>
                </Box>

                <Box sx={{display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1}}>
                    {currentCases.length > 0 && (
                        <Box sx={{display: "flex", alignItems: "center", gap: 0.75}}>
                            <Button
                                size="small"
                                variant={inputMode === "visual" ? "contained" : "outlined"}
                                color={inputMode === "visual" ? "primary" : "inherit"}
                                startIcon={<TableChartOutlined />}
                                onClick={() => setInputMode("visual")}
                                sx={{
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    boxShadow: "none",
                                    whiteSpace: "nowrap",
                                    py: 0.25,
                                    ...(inputMode !== "visual" ? {borderColor: "divider", color: "text.primary"} : {})
                                }}
                            >
                                Nhập theo bảng
                            </Button>
                            <Button
                                size="small"
                                variant={inputMode === "code" ? "contained" : "outlined"}
                                color={inputMode === "code" ? "primary" : "inherit"}
                                startIcon={<CodeOutlined />}
                                onClick={() => setInputMode("code")}
                                sx={{
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    boxShadow: "none",
                                    whiteSpace: "nowrap",
                                    py: 0.25,
                                    ...(inputMode !== "code" ? {borderColor: "divider", color: "text.primary"} : {})
                                }}
                            >
                                Trình soạn mã
                            </Button>
                        </Box>
                    )}

                    <Box sx={{display: "flex", alignItems: "center", flexWrap: "wrap", gap: 0.75}}>
                        <Typography variant="caption" sx={{fontWeight: 600, color: "text.secondary"}}>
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
                                        minWidth: 76,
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
            </Box>

            <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
                {currentCases.length === 0 ? (
                    <Box sx={{flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1.5, py: 6}}>
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            Chưa có bộ kiểm thử nào cho {getDialectLabel(currentDialect)}.
                        </Typography>
                        <Box sx={{display: "flex", gap: 1.5, flexWrap: "wrap", justifyContent: "center"}}>
                            <Button
                                variant="contained"
                                startIcon={<Add />}
                                onClick={handleAddTestcase}
                                sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5, boxShadow: "none"}}
                            >
                                Tạo bộ kiểm thử đầu tiên
                            </Button>
                            {otherDialectWithCases && (
                                <Button
                                    variant="outlined"
                                    startIcon={<ContentCopyOutlined />}
                                    onClick={() => handleCopyFromOther(otherDialectWithCases)}
                                    sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5, borderColor: "divider", color: "text.primary"}}
                                >
                                    Sao chép từ {getDialectLabel(otherDialectWithCases)}
                                </Button>
                            )}
                        </Box>
                    </Box>
                ) : (
                    activeCase && (
                        <TestCaseItemCard
                            key={activeCase.id}
                            testcase={activeCase}
                            index={safeCaseIndex}
                            dialect={currentDialect}
                            schemaSql={currentSchemaSql}
                            inputMode={inputMode}
                            syncSignal={syncSignal}
                            onInputModeChange={setInputMode}
                            onUpdate={handleUpdateTestcase}
                            onRemove={handleRemoveTestcase}
                        />
                    )
                )}
            </Box>
        </Card>
    );
};