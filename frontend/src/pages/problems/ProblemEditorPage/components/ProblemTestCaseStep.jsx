import {useCallback, useEffect, useMemo, useState} from "react";
import {Box, Button, Card, Tab, Tabs, Typography} from "@mui/material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {
    Add,
    ContentCopyOutlined,
    TableChartOutlined,
    VisibilityOffOutlined,
    VisibilityOutlined
} from "@mui/icons-material";
import {getDialectLabel} from "@constants/problemConstants.js";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {convertTestCaseSql} from "@utils/problem/sqlGeneratorHelpers.js";
import {DialectSelector} from "./DialectSelector.jsx";
import {EditorModeToggle} from "./EditorModeToggle.jsx";
import {TestCaseItemCard} from "./TestCaseItemCard.jsx";

export const ProblemTestCaseStep = ({
    testcases = [],
    supportedDialects = ["MYSQL"],
    testcasesByDialect = {},
    savedTestcasesByDialect = {},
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

    const currentCases = useMemo(() => {
        if (testcasesByDialect[currentDialect] !== undefined) {
            return testcasesByDialect[currentDialect];
        }
        return currentDialect === dialects[0] ? testcases : [];
    }, [currentDialect, dialects, testcases, testcasesByDialect]);

    const [activeCaseIndex, setActiveCaseIndex] = useState(0);
    const safeCaseIndex = currentCases.length > 0
        ? Math.min(activeCaseIndex, currentCases.length - 1)
        : 0;
    const activeCase = currentCases[safeCaseIndex] || null;
    const expectedHash = savedTestcasesByDialect[currentDialect]
        ?.find((testcase) => testcase.id === activeCase?.id)?.expectedHash;

    const handleAddTestcase = useCallback(() => {
        const newCase = {
            id: String(Date.now()),
            name: `Bộ kiểm thử ${currentCases.length + 1}`,
            visible: currentCases.length === 0,
            sql: ""
        };
        const nextList = [...currentCases, newCase];
        onChange(nextList, currentDialect);
        setActiveCaseIndex(nextList.length - 1);
    }, [currentCases, currentDialect, onChange]);

    const handleRemoveTestcase = useCallback((id) => {
        const nextList = currentCases.filter((tc) => tc.id !== id);
        onChange(nextList, currentDialect);
        setActiveCaseIndex((prev) => Math.max(0, Math.min(prev, nextList.length - 1)));
    }, [currentCases, currentDialect, onChange]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
            const key = e.key.toLowerCase();
            if (key === "n") {
                e.preventDefault();
                handleAddTestcase();
            } else if ((e.key === "Delete" || e.key === "Backspace") && activeCase) {
                e.preventDefault();
                handleRemoveTestcase(activeCase.id);
            } else if (e.key === "ArrowLeft" && currentCases.length > 1) {
                e.preventDefault();
                setActiveCaseIndex((prev) => Math.max(0, Math.min(prev, currentCases.length - 1) - 1));
            } else if (e.key === "ArrowRight" && currentCases.length > 1) {
                e.preventDefault();
                setActiveCaseIndex((prev) => Math.min(currentCases.length - 1, Math.min(prev, currentCases.length - 1) + 1));
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeCase, currentCases.length, handleAddTestcase, handleRemoveTestcase]);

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

    const modeAndDialectControls = (
        <Box sx={{display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1}}>
            {currentCases.length > 0 && (
                <EditorModeToggle
                    mode={inputMode}
                    onChange={setInputMode}
                    visualLabel="Nhập theo bảng"
                    visualShortLabel="Bảng"
                    visualIcon={<TableChartOutlined />}
                    codeShortLabel="Mã"
                    compact
                />
            )}

            <DialectSelector
                dialects={dialects}
                currentDialect={currentDialect}
                onSelect={setActiveDialect}
                hideLabelOnMobile
            />
        </Box>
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
                    gap: 1.25,
                    flexShrink: 0
                }}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1, flex: 1, minWidth: 0, overflow: "hidden"}}>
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

                    <TooltipButton
                        title="Thêm testcase (Alt + N)"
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
                        <Box component="span" sx={{display: {xs: "none", sm: "inline"}}}>Thêm testcase</Box>
                        <Box component="span" sx={{display: {xs: "inline", sm: "none"}}}>Thêm</Box>
                    </TooltipButton>
                </Box>

                {currentCases.length === 0 && modeAndDialectControls}
            </Box>

            {activeCase && (
                <Box
                    sx={{
                        px: 2,
                        py: 0.75,
                        flexShrink: 0,
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "baseline",
                        columnGap: 1.25,
                        rowGap: 0.25,
                        borderBottom: "1px solid",
                        borderColor: "divider"
                    }}
                >
                    <Typography variant="caption" fontWeight={600} color="text.secondary">
                        Hash đáp án đã lưu (SHA-256)
                    </Typography>
                    {expectedHash ? (
                        <Typography
                            component="code"
                            variant="caption"
                            sx={{fontFamily: "monospace", minWidth: 0, overflowWrap: "anywhere"}}
                        >
                            {expectedHash}
                        </Typography>
                    ) : (
                        <Typography variant="caption" color="text.secondary">Chưa có hash</Typography>
                    )}
                </Box>
            )}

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
                            testcase={activeCase}
                            index={safeCaseIndex}
                            dialect={currentDialect}
                            hasMultipleDialects={dialects.length > 1}
                            schemaSql={currentSchemaSql}
                            inputMode={inputMode}
                            syncSignal={syncSignal}
                            modeAndDialectControls={modeAndDialectControls}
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