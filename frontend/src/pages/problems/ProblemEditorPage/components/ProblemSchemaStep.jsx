import {useMemo, useState} from "react";
import {Accordion, AccordionDetails, AccordionSummary, Box, Button, Typography} from "@mui/material";
import {AutoFixHighOutlined, CodeOutlined, KeyboardArrowDown} from "@mui/icons-material";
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

    const [starterDialect, setStarterDialect] = useState(dialects[0]);
    const currentStarterDialect = dialects.includes(starterDialect) ? starterDialect : currentDialect;

    const [solutionDialect, setSolutionDialect] = useState(dialects[0]);
    const currentSolutionDialect = dialects.includes(solutionDialect) ? solutionDialect : currentDialect;

    const [schemaMode, setSchemaMode] = useState("code");

    const currentSchema = schemasByDialect[currentDialect] !== undefined
        ? schemasByDialect[currentDialect]
        : (currentDialect === dialects[0] ? schemaSql : "");
    const currentStarter = startersByDialect[currentStarterDialect] !== undefined
        ? startersByDialect[currentStarterDialect]
        : (currentStarterDialect === dialects[0] ? starterSql : "");
    const currentSolution = solutionsByDialect[currentSolutionDialect] !== undefined
        ? solutionsByDialect[currentSolutionDialect]
        : (currentSolutionDialect === dialects[0] ? solutionSql : "");

    const handleSwitchDialect = (d) => {
        setActiveDialect(d);
        setStarterDialect(d);
        setSolutionDialect(d);
    };

    const getDialectLabel = (d) => {
        const found = AVAILABLE_DIALECTS.find((item) => item.value === d);
        return found ? found.label : d;
    };

    const handleApplyVisualSchemas = (schemasMap) => {
        Object.entries(schemasMap).forEach(([d, val]) => {
            onChange?.(val, d);
        });
        setSchemaMode("code");
    };

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2.5}}>
            <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1.5}}>
                <Box>
                    <Typography variant="h6" sx={{fontWeight: 700}}>
                        Cấu trúc bảng và mã mẫu
                    </Typography>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Định nghĩa cấu trúc bảng trực quan hoặc mã SQL, mã gợi ý khởi đầu và lời giải chuẩn theo từng ngôn ngữ.
                    </Typography>
                </Box>

                <Box sx={{display: "flex", gap: 1}}>
                    <Button
                        size="small"
                        variant={schemaMode === "visual" ? "contained" : "outlined"}
                        color={schemaMode === "visual" ? "primary" : "inherit"}
                        startIcon={<AutoFixHighOutlined />}
                        onClick={() => setSchemaMode("visual")}
                        sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, boxShadow: "none"}}
                    >
                        Tạo bảng trực quan
                    </Button>
                    <Button
                        size="small"
                        variant={schemaMode === "code" ? "contained" : "outlined"}
                        color={schemaMode === "code" ? "primary" : "inherit"}
                        startIcon={<CodeOutlined />}
                        onClick={() => setSchemaMode("code")}
                        sx={{borderRadius: 1, textTransform: "none", fontWeight: 600, boxShadow: "none"}}
                    >
                        Trình soạn mã SQL
                    </Button>
                </Box>
            </Box>

            {schemaMode === "visual" ? (
                <TableSchemaVisualBuilder
                    initialSql={currentSchema}
                    supportedDialects={dialects}
                    onApplySchemas={handleApplyVisualSchemas}
                />
            ) : (
                <Box>
                    <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1, flexWrap: "wrap", gap: 1}}>
                        <Typography variant="subtitle2" sx={{fontWeight: 700, color: "text.primary"}}>
                            Cấu trúc bảng: {getDialectLabel(currentDialect)}
                        </Typography>

                        <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                            <Typography variant="caption" sx={{fontWeight: 600, color: "text.secondary"}}>
                                Phương ngữ:
                            </Typography>
                            {dialects.map((d) => (
                                <Button
                                    key={d}
                                    size="small"
                                    variant={d === currentDialect ? "contained" : "outlined"}
                                    color={d === currentDialect ? "primary" : "inherit"}
                                    onClick={() => handleSwitchDialect(d)}
                                    sx={{fontWeight: 600, borderRadius: 1, textTransform: "none", minWidth: 80, py: 0.25, boxShadow: "none"}}
                                >
                                    {getDialectLabel(d)}
                                </Button>
                            ))}
                        </Box>
                    </Box>
                    <SqlCodeToolbarEditor
                        key={currentDialect}
                        value={currentSchema}
                        onChange={(val) => onChange?.(val || "", currentDialect)}
                        height={420}
                    />
                </Box>
            )}

            <Accordion
                defaultExpanded
                elevation={0}
                sx={{border: "1px solid", borderColor: "divider", borderRadius: "8px !important", backgroundColor: "background.paper", "&:before": {display: "none"}}}
            >
                <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                    <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", pr: 2, flexWrap: "wrap", gap: 1}}>
                        <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                            Đoạn mã gợi ý khởi đầu: {getDialectLabel(currentStarterDialect)}
                        </Typography>
                        <Box sx={{display: "flex", alignItems: "center", gap: 0.75}} onClick={(e) => e.stopPropagation()}>
                            {dialects.map((d) => (
                                <Button
                                    key={d}
                                    size="small"
                                    variant={d === currentStarterDialect ? "contained" : "outlined"}
                                    color={d === currentStarterDialect ? "primary" : "inherit"}
                                    onClick={() => setStarterDialect(d)}
                                    sx={{fontWeight: 600, borderRadius: 1, textTransform: "none", minWidth: 76, py: 0.25, boxShadow: "none"}}
                                >
                                    {getDialectLabel(d)}
                                </Button>
                            ))}
                        </Box>
                    </Box>
                </AccordionSummary>
                <AccordionDetails sx={{px: 3, pb: 3, pt: 0}}>
                    <Typography variant="body2" sx={{color: "text.secondary", mb: 2}}>
                        Đoạn mã SQL khung mẫu hiển thị sẵn trong khung soạn thảo khi học viên mở bài làm với phương ngữ này.
                    </Typography>
                    <SqlCodeToolbarEditor
                        key={currentStarterDialect}
                        value={currentStarter}
                        onChange={(val) => onStarterSqlChange?.(val || "", currentStarterDialect)}
                        height={240}
                    />
                </AccordionDetails>
            </Accordion>

            <Accordion
                defaultExpanded
                elevation={0}
                sx={{border: "1px solid", borderColor: "divider", borderRadius: "8px !important", backgroundColor: "background.paper", "&:before": {display: "none"}}}
            >
                <AccordionSummary expandIcon={<KeyboardArrowDown />}>
                    <Box sx={{display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", pr: 2, flexWrap: "wrap", gap: 1}}>
                        <Typography variant="subtitle1" sx={{fontWeight: 700}}>
                            Truy vấn lời giải chuẩn: {getDialectLabel(currentSolutionDialect)}
                        </Typography>
                        <Box sx={{display: "flex", alignItems: "center", gap: 0.75}} onClick={(e) => e.stopPropagation()}>
                            {dialects.map((d) => (
                                <Button
                                    key={d}
                                    size="small"
                                    variant={d === currentSolutionDialect ? "contained" : "outlined"}
                                    color={d === currentSolutionDialect ? "primary" : "inherit"}
                                    onClick={() => setSolutionDialect(d)}
                                    sx={{fontWeight: 600, borderRadius: 1, textTransform: "none", minWidth: 76, py: 0.25, boxShadow: "none"}}
                                >
                                    {getDialectLabel(d)}
                                </Button>
                            ))}
                        </Box>
                    </Box>
                </AccordionSummary>
                <AccordionDetails sx={{px: 3, pb: 3, pt: 0}}>
                    <Typography variant="body2" sx={{color: "text.secondary", mb: 2}}>
                        Câu truy vấn SQL chính xác của giảng viên dùng để thực thi sinh kết quả mong muốn và đối chiếu chấm bài với phương ngữ này.
                    </Typography>
                    <SqlCodeToolbarEditor
                        key={currentSolutionDialect}
                        value={currentSolution}
                        onChange={(val) => onSolutionSqlChange?.(val || "", currentSolutionDialect)}
                        height={240}
                    />
                </AccordionDetails>
            </Accordion>
        </Box>
    );
};
