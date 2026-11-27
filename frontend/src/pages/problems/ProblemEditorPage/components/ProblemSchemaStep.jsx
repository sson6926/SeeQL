import {useMemo, useState} from "react";
import {Box, Button, Card, Tab, Tabs, Typography} from "@mui/material";
import {AutoFixHighOutlined, CodeOutlined, PlayArrowOutlined, StorageOutlined, VerifiedOutlined} from "@mui/icons-material";
import {SqlCodeToolbarEditor} from "@ui/editor/code/SqlCodeToolbarEditor.jsx";
import {AVAILABLE_DIALECTS} from "@constants/problemConstants.js";
import {TableSchemaVisualBuilder} from "./TableSchemaVisualBuilder.jsx";

export const ProblemSchemaStep = ({
    schemaSql = "",
    starterSql = "",
    solutionSql = "",
    supportedDialects = ["MYSQL"],
    schemasByDialect = {},
    startersByDialect = {},
    solutionsByDialect = {},
    syncSignal = 0,
    onChange,
    onStarterSqlChange,
    onSolutionSqlChange
}) => {
    const dialects = useMemo(() => {
        return Array.isArray(supportedDialects) && supportedDialects.length > 0
            ? supportedDialects
            : ["MYSQL"];
    }, [supportedDialects]);

    const [activeDialect, setActiveDialect] = useState(dialects[0]);
    const currentDialect = dialects.includes(activeDialect) ? activeDialect : dialects[0];

    const [activeSectionTab, setActiveSectionTab] = useState("schema");
    const [schemaMode, setSchemaMode] = useState("code");

    const currentSchema = schemasByDialect[currentDialect] !== undefined
        ? schemasByDialect[currentDialect]
        : (currentDialect === dialects[0] ? schemaSql : "");
    const currentStarter = startersByDialect[currentDialect] !== undefined
        ? startersByDialect[currentDialect]
        : (currentDialect === dialects[0] ? starterSql : "");
    const currentSolution = solutionsByDialect[currentDialect] !== undefined
        ? solutionsByDialect[currentDialect]
        : (currentDialect === dialects[0] ? solutionSql : "");

    const getDialectLabel = (d) => {
        const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
        return found ? found.label : d;
    };

    const handleApplyVisualSchemas = (schemasMap, shouldSwitchToCode = true) => {
        Object.entries(schemasMap).forEach(([d, val]) => {
            onChange?.(val, d);
        });
        if (shouldSwitchToCode) {
            setSchemaMode("code");
        }
    };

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
                    gap: 1.5,
                    flexShrink: 0
                }}
            >
                <Tabs
                    value={activeSectionTab}
                    onChange={(_, val) => setActiveSectionTab(val)}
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
                        value="schema"
                        icon={<StorageOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label="Cấu trúc bảng"
                    />
                    <Tab
                        value="starter"
                        icon={<PlayArrowOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label="Mã gợi ý khởi đầu"
                    />
                    <Tab
                        value="solution"
                        icon={<VerifiedOutlined sx={{fontSize: 16}} />}
                        iconPosition="start"
                        label="Lời giải chuẩn"
                    />
                </Tabs>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: {
                            xs: "flex-start",
                            lg: activeSectionTab === "schema" ? "space-between" : "flex-start",
                            xl: "flex-end"
                        },
                        gap: 1.5,
                        flexWrap: "wrap",
                        ml: {xs: 0, xl: "auto"},
                        flex: {xs: "1 1 100%", xl: "0 0 auto"}
                    }}
                >
                    {activeSectionTab === "schema" && (
                        <Box sx={{display: "flex", flexWrap: "wrap", gap: 0.75}}>
                            <Button
                                size="small"
                                variant={schemaMode === "visual" ? "contained" : "outlined"}
                                color={schemaMode === "visual" ? "primary" : "inherit"}
                                startIcon={<AutoFixHighOutlined />}
                                onClick={() => setSchemaMode("visual")}
                                sx={{
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    boxShadow: "none",
                                    whiteSpace: "nowrap",
                                    ...(schemaMode !== "visual" ? {borderColor: "divider", color: "text.primary"} : {})
                                }}
                            >
                                Tạo bảng
                            </Button>
                            <Button
                                size="small"
                                variant={schemaMode === "code" ? "contained" : "outlined"}
                                color={schemaMode === "code" ? "primary" : "inherit"}
                                startIcon={<CodeOutlined />}
                                onClick={() => setSchemaMode("code")}
                                sx={{
                                    borderRadius: 1,
                                    textTransform: "none",
                                    fontWeight: 600,
                                    boxShadow: "none",
                                    whiteSpace: "nowrap",
                                    ...(schemaMode !== "code" ? {borderColor: "divider", color: "text.primary"} : {})
                                }}
                            >
                                Trình soạn mã
                            </Button>
                        </Box>
                    )}

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 0.75,
                            ml: {xs: 0, lg: activeSectionTab === "schema" ? "auto" : 0, xl: "auto"}
                        }}
                    >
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
            </Box>

            <Box sx={{flex: 1, minHeight: 0, overflow: "hidden", display: "flex", flexDirection: "column"}}>
                {activeSectionTab === "schema" && (
                    schemaMode === "visual" ? (
                        <TableSchemaVisualBuilder
                            initialSql={currentSchema}
                            supportedDialects={dialects}
                            syncSignal={syncSignal}
                            onApplySchemas={handleApplyVisualSchemas}
                        />
                    ) : (
                        <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
                            <Box sx={{px: 2, py: 1.5, borderBottom: "1px solid", borderColor: "divider", flexShrink: 0}}>
                                <Typography variant="subtitle1" sx={{fontWeight: 700, lineHeight: 1.3}}>
                                    Trình soạn mã cấu trúc bảng ({getDialectLabel(currentDialect)})
                                </Typography>
                                <Typography variant="caption" sx={{color: "text.secondary"}}>
                                    Định nghĩa câu lệnh CREATE TABLE khởi tạo cấu trúc bảng cho phương ngữ {getDialectLabel(currentDialect)}.
                                </Typography>
                            </Box>
                            <Box sx={{flex: 1, minHeight: 0, p: 2, display: "flex", flexDirection: "column"}}>
                                <SqlCodeToolbarEditor
                                    key={`schema-${currentDialect}`}
                                    value={currentSchema}
                                    onChange={(val) => onChange?.(val || "", currentDialect)}
                                    height="100%"
                                    sx={{flex: 1, minHeight: 240}}
                                />
                            </Box>
                        </Box>
                    )
                )}

                {activeSectionTab === "starter" && (
                    <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
                        <Box sx={{px: 2, py: 1.5, borderBottom: "1px solid", borderColor: "divider", flexShrink: 0}}>
                            <Typography variant="subtitle1" sx={{fontWeight: 700, lineHeight: 1.3}}>
                                Trình soạn mã gợi ý khởi đầu ({getDialectLabel(currentDialect)})
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Đoạn mã SQL khung mẫu hiển thị sẵn trong khung soạn thảo khi học viên mở bài làm với {getDialectLabel(currentDialect)}.
                            </Typography>
                        </Box>
                        <Box sx={{flex: 1, minHeight: 0, p: 2, display: "flex", flexDirection: "column"}}>
                            <SqlCodeToolbarEditor
                                key={`starter-${currentDialect}`}
                                value={currentStarter}
                                onChange={(val) => onStarterSqlChange?.(val || "", currentDialect)}
                                height="100%"
                                sx={{flex: 1, minHeight: 240}}
                            />
                        </Box>
                    </Box>
                )}

                {activeSectionTab === "solution" && (
                    <Box sx={{flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden"}}>
                        <Box sx={{px: 2, py: 1.5, borderBottom: "1px solid", borderColor: "divider", flexShrink: 0}}>
                            <Typography variant="subtitle1" sx={{fontWeight: 700, lineHeight: 1.3}}>
                                Trình soạn mã lời giải chuẩn ({getDialectLabel(currentDialect)})
                            </Typography>
                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                Câu truy vấn SQL lời giải chuẩn dùng để sinh kết quả mong muốn và đối chiếu chấm bài với {getDialectLabel(currentDialect)}.
                            </Typography>
                        </Box>
                        <Box sx={{flex: 1, minHeight: 0, p: 2, display: "flex", flexDirection: "column"}}>
                            <SqlCodeToolbarEditor
                                key={`solution-${currentDialect}`}
                                value={currentSolution}
                                onChange={(val) => onSolutionSqlChange?.(val || "", currentDialect)}
                                height="100%"
                                sx={{flex: 1, minHeight: 240}}
                            />
                        </Box>
                    </Box>
                )}
            </Box>
        </Card>
    );
};
