import {useMemo, useState} from "react";
import {Box, Card, Tab, Tabs} from "@mui/material";
import {AutoFixHighOutlined, PlayArrowOutlined, StorageOutlined, VerifiedOutlined} from "@mui/icons-material";
import {SqlCodeToolbarEditor} from "@ui/editor/code/SqlCodeToolbarEditor.jsx";
import {ShortcutTooltip} from "@ui/tooltip/ShortcutTooltip.jsx";
import {DialectSelector} from "./DialectSelector.jsx";
import {EditorModeToggle} from "./EditorModeToggle.jsx";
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
                        <EditorModeToggle
                            mode={schemaMode}
                            onChange={setSchemaMode}
                            visualLabel="Tạo bảng"
                            visualIcon={<AutoFixHighOutlined />}
                        />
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
                        <DialectSelector
                            dialects={dialects}
                            currentDialect={currentDialect}
                            onSelect={setActiveDialect}
                            minWidth={80}
                        />
                        {(dialects.length > 1 || (activeSectionTab === "schema" && schemaMode === "visual")) && (
                            <ShortcutTooltip
                                title="Phím tắt"
                                items={[
                                    ...(dialects.length > 1 ? [{keys: ["Alt", "+", "Q"], label: "Chuyển phương ngữ"}] : []),
                                    ...(activeSectionTab === "schema" && schemaMode === "visual"
                                        ? [
                                            {keys: ["Alt", "+", "N"], label: "Thêm bảng mới"},
                                            {keys: ["Alt", "+", "Delete"], label: "Xóa bảng đang chọn"},
                                            {keys: ["Tab", "/", "Shift", "+", "Tab"], label: "Chuyển qua lại giữa các ô"},
                                            {keys: ["Enter"], label: "Xuống cột / Thêm cột (tại ô tên cột)"},
                                            {keys: ["↑", "/", "↓"], label: "Di chuyển giữa các cột"},
                                            {keys: ["Backspace"], label: "Xóa cột khi tên cột trống"},
                                            {keys: ["Ctrl", "+", "Backspace"], label: "Xóa cột hiện tại"},
                                            {keys: ["Ctrl", "+", "Z", "/", "Y"], label: "Hoàn tác / Làm lại xóa"}
                                        ]
                                        : [])
                                ]}
                                triggerSx={{display: {xs: "none", sm: "inline-flex"}, ml: 0.5}}
                            />
                        )}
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
