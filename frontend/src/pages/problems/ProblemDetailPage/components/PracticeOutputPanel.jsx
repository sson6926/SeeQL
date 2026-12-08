import {useState} from "react";
import {Box, Chip, CircularProgress, Divider, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tabs, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {CheckCircleOutlined, ErrorOutlineOutlined} from "@mui/icons-material";
import {AiDiagnosePanel} from "./ai/AiDiagnosePanel.jsx";

export const SqlResultTable = ({columns = [], rows = [], emptyMessage = "Không có dòng dữ liệu nào."}) => {
    if (!columns.length) {
        return (
            <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic", py: 1}}>
                {emptyMessage}
            </Typography>
        );
    }

    return (
        <Box sx={{width: "100%", overflow: "hidden", border: "1px solid", borderColor: "divider", borderRadius: 1}}>
            <TableContainer sx={{overflowX: "auto"}}>
                <Table size="small" stickyHeader sx={{minWidth: Math.max(columns.length * 110, 320)}}>
                    <TableHead>
                        <TableRow>
                            {columns.map((col) => (
                                <TableCell
                                    key={col}
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: "0.8125rem",
                                        py: 1,
                                        backgroundColor: "action.hover",
                                        borderBottom: "1px solid",
                                        borderColor: "divider",
                                        whiteSpace: "nowrap"
                                    }}
                                >
                                    {col}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={columns.length} align="center" sx={{py: 2, color: "text.secondary"}}>
                                    {emptyMessage}
                                </TableCell>
                            </TableRow>
                        ) : (
                            rows.map((row, rIdx) => (
                                <TableRow key={rIdx} hover>
                                    {columns.map((_, cIdx) => (
                                        <TableCell
                                            key={cIdx}
                                            sx={{
                                                fontSize: "0.8125rem",
                                                py: 0.75,
                                                fontFamily: "monospace",
                                                whiteSpace: "nowrap"
                                            }}
                                        >
                                            {row[cIdx] !== null && row[cIdx] !== undefined ? String(row[cIdx]) : "NULL"}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export const PracticeOutputPanel = ({result, isLoading, diagnose}) => {
    const [activeTab, setActiveTab] = useState(0);

    if (isLoading) {
        return (
            <Box sx={{py: 4, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1.5}}>
                <CircularProgress size={26} />
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    Đang thực thi câu lệnh SQL trên sandbox...
                </Typography>
            </Box>
        );
    }

    if (!result) {
        return (
            <Box sx={{py: 3, px: 2, textAlign: "center"}}>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    Chưa có kết quả. Nhấn Chạy hoặc Nộp bài để kiểm tra.
                </Typography>
            </Box>
        );
    }

    const {kind = "RUN", verdict, executionTimeMs, passedCount, totalCount, errorMessage, cases, status, isServerError} = result;
    const isRun = kind === "RUN";
    const isFailedStatus = status === "FAILED" || isServerError || verdict === "FAILED" || verdict === "SERVER_ERROR";
    const isAccepted = verdict === "ACCEPTED";
    const hasError = Boolean(errorMessage) || isFailedStatus;

    const rawCases = Array.isArray(cases) ? cases : [];
    const selectedCase = rawCases[activeTab] || rawCases[0] || null;

    const actualCols = selectedCase?.actualOutput?.columns || [];
    const actualRows = selectedCase?.actualOutput?.rows || [];
    const expectedCols = selectedCase?.expectedOutput?.columns || [];
    const expectedRows = selectedCase?.expectedOutput?.rows || [];

    const headerBgColor = (theme) => {
        if (isRun) {
            return hasError ? alpha(theme.palette.error.main, 0.12) : alpha(theme.palette.primary.main, 0.12);
        }
        return isAccepted ? alpha(theme.palette.success.main, 0.12) : alpha(theme.palette.error.main, 0.12);
    };

    const headerTextColor = isRun
        ? (hasError ? "error.main" : "primary.main")
        : (isAccepted ? "success.main" : "error.main");

    const getVerdictTitle = (v) => {
        const uv = String(v || "").toUpperCase();
        if (uv === "ACCEPTED") return "Đạt";
        if (uv === "WRONG_ANSWER") return "Sai kết quả";
        if (uv === "RUNTIME_ERROR") return "Lỗi thực thi";
        if (uv === "TIME_LIMIT_EXCEEDED") return "Quá thời gian";
        if (uv === "MEMORY_LIMIT_EXCEEDED") return "Quá bộ nhớ";
        if (uv === "COMPILATION_ERROR") return "Lỗi biên dịch";
        if (uv === "FAILED" || uv === "SERVER_ERROR") return "Lỗi máy chủ";
        return v || "Kết quả chấm điểm";
    };

    const headerTitle = isRun
        ? (isFailedStatus ? "Lỗi máy chủ" : (hasError ? "Lỗi truy vấn SQL" : "Kết quả thực thi truy vấn"))
        : (isFailedStatus ? "Lỗi máy chủ" : getVerdictTitle(verdict));
    const canExplain = Boolean(diagnose) && !isFailedStatus && (isRun ? hasError : !isAccepted);

    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 1.5, minWidth: 0}}>
            <Box
                sx={(theme) => ({
                    px: 2,
                    py: 1.25,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: headerBgColor(theme),
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 1
                })}
            >
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    {!isRun && (isAccepted ? <CheckCircleOutlined color="success" /> : <ErrorOutlineOutlined color="error" />)}
                    {isRun && (hasError ? <ErrorOutlineOutlined color="error" /> : <CheckCircleOutlined color="primary" />)}
                    <Typography variant="subtitle2" sx={{fontWeight: 700, color: headerTextColor}}>
                        {headerTitle}
                    </Typography>
                    {!isRun && totalCount > 0 && (
                        <Chip size="small" label={`Vượt qua: ${passedCount || 0}/${totalCount}`} color={isAccepted ? "success" : "default"} />
                    )}
                </Box>
                {executionTimeMs !== undefined && (
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Thời gian: {executionTimeMs} ms
                    </Typography>
                )}
            </Box>

            {(errorMessage || isFailedStatus) && (
                <Box sx={{p: 2, borderRadius: 1, border: "1px solid", borderColor: "divider", backgroundColor: "action.hover"}}>
                    <Typography variant="body2" sx={{color: "error.main", fontFamily: "monospace"}}>
                        {errorMessage || "Máy chủ gặp sự cố trong quá trình thực thi."}
                    </Typography>
                </Box>
            )}

            {canExplain && <AiDiagnosePanel diagnose={diagnose} executionError={errorMessage || headerTitle} />}

            {!isRun && rawCases.length > 1 && (
                <Tabs
                    value={activeTab}
                    onChange={(e, val) => setActiveTab(val)}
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
                    {rawCases.map((c, idx) => (
                        <Tab key={idx} label={`Testcase ${idx + 1} (${c.verdict === "ACCEPTED" ? "Đúng" : "Sai"})`} />
                    ))}
                </Tabs>
            )}

            <Box sx={{display: "flex", flexDirection: "column", gap: 2, minWidth: 0}}>
                {!isRun && rawCases.length === 0 ? (
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        {isAccepted
                            ? "Bài nộp đã vượt qua toàn bộ các bộ kiểm thử của hệ thống."
                            : (errorMessage || "Bài nộp chưa đạt yêu cầu của bài toán.")}
                    </Typography>
                ) : actualCols.length > 0 ? (
                    <Box>
                        <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", mb: 1, display: "block"}}>
                            {isRun ? "Bảng dữ liệu trả về:" : "Kết quả của bạn:"}
                        </Typography>
                        <SqlResultTable
                            columns={actualCols}
                            rows={actualRows}
                            emptyMessage="Không có bản ghi nào được trả về."
                        />
                    </Box>
                ) : (
                    <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic"}}>
                        Truy vấn không trả về dòng dữ liệu nào.
                    </Typography>
                )}

                {!isRun && !isAccepted && expectedCols.length > 0 && (
                    <Box sx={{mt: 2}}>
                        <Divider sx={{mb: 2}} />
                        <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", mb: 1, display: "block"}}>
                            Kết quả mong muốn (Expected output):
                        </Typography>
                        <SqlResultTable
                            columns={expectedCols}
                            rows={expectedRows}
                            emptyMessage="Không có dữ liệu mong muốn."
                        />
                    </Box>
                )}
            </Box>
        </Box>
    );
};
