import {useState} from "react";
import {Box, Card, Chip, CircularProgress, Divider, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tabs, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {CheckCircleOutlined, ErrorOutlineOutlined, HelpOutlineOutlined} from "@mui/icons-material";

const SqlResultTable = ({columns = [], rows = [], emptyMessage = "Không có dòng dữ liệu nào."}) => {
    if (!columns.length) {
        return (
            <Typography variant="body2" sx={{color: "text.secondary", fontStyle: "italic", py: 1}}>
                {emptyMessage}
            </Typography>
        );
    }

    return (
        <Box sx={{width: "100%", overflow: "hidden", border: "1px solid", borderColor: "divider", borderRadius: 1}}>
            <TableContainer sx={{maxHeight: 280}}>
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

export const PracticeOutputPanel = ({result, isLoading}) => {
    const [activeTab, setActiveTab] = useState(0);

    if (isLoading) {
        return (
            <Card elevation={0} sx={{p: 4, borderRadius: 1.5, border: "1px solid", borderColor: "divider", textAlign: "center"}}>
                <CircularProgress size={28} sx={{mb: 1.5}} />
                <Typography variant="body2" sx={{color: "text.secondary"}}>Đang thực thi câu lệnh SQL trên sandbox...</Typography>
            </Card>
        );
    }

    if (!result) {
        return (
            <Card elevation={0} sx={{p: 3, borderRadius: 1.5, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper"}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <HelpOutlineOutlined sx={{color: "text.secondary", fontSize: 20}} />
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        Nhấn <b>Chạy (Ctrl+Enter)</b> để kiểm tra kết quả truy vấn hoặc <b>Nộp bài</b> để chấm điểm toàn bộ testcase.
                    </Typography>
                </Box>
            </Card>
        );
    }

    const {kind = "RUN", verdict, executionTimeMs, passedCount, totalCount, errorMessage, cases} = result;
    const isRun = kind === "RUN";
    const isAccepted = verdict === "ACCEPTED";
    const hasError = Boolean(errorMessage);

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

    const headerTitle = isRun
        ? (hasError ? "LỖI TRUY VẤN SQL" : "KẾT QUẢ THỰC THI TRUY VẤN")
        : (verdict || "KẾT QUẢ CHẤM ĐIỂM");

    return (
        <Card elevation={0} sx={{borderRadius: 1.5, border: "1px solid", borderColor: "divider", backgroundColor: "background.paper", overflow: "hidden"}}>
            <Box
                sx={(theme) => ({
                    px: 2.5,
                    py: 1.5,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: headerBgColor(theme),
                    borderBottom: "1px solid",
                    borderColor: "divider"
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
                        Thời gian: {executionTimeMs}ms
                    </Typography>
                )}
            </Box>

            {errorMessage && (
                <Box sx={{p: 2, backgroundColor: "action.hover"}}>
                    <Typography variant="body2" sx={{color: "error.main", fontFamily: "monospace"}}>
                        {errorMessage}
                    </Typography>
                </Box>
            )}

            {!isRun && rawCases.length > 1 && (
                <Tabs
                    value={activeTab}
                    onChange={(e, val) => setActiveTab(val)}
                    variant="scrollable"
                    allowScrollButtonsMobile
                    sx={{px: 2, borderBottom: "1px solid", borderColor: "divider"}}
                >
                    {rawCases.map((c, idx) => (
                        <Tab key={idx} label={`Testcase ${idx + 1} (${c.verdict === "ACCEPTED" ? "Đúng" : "Sai"})`} sx={{textTransform: "none", fontSize: "0.8125rem"}} />
                    ))}
                </Tabs>
            )}

            <Box sx={{p: 2}}>
                {!isRun && rawCases.length === 0 ? (
                    <Typography variant="body2" sx={{color: "text.secondary"}}>
                        {isAccepted
                            ? "Bài nộp đã vượt qua toàn bộ các bộ kiểm thử của hệ thống."
                            : (errorMessage || "Bài nộp chưa đạt yêu cầu của bài toán.")}
                    </Typography>
                ) : actualCols.length > 0 ? (
                    <Box>
                        <Typography variant="caption" sx={{fontWeight: 700, color: "text.secondary", mb: 1, display: "block"}}>
                            {isRun ? "BẢNG DỮ LIỆU TRẢ VỀ (OUTPUT):" : "KẾT QUẢ CỦA BẠN (ACTUAL OUTPUT):"}
                        </Typography>
                        <SqlResultTable
                            columns={actualCols}
                            rows={actualRows}
                            emptyMessage="Không có dòng nào được trả về."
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
                            KẾT QUẢ MONG MUỐN (EXPECTED OUTPUT):
                        </Typography>
                        <SqlResultTable
                            columns={expectedCols}
                            rows={expectedRows}
                            emptyMessage="Không có dữ liệu mong muốn."
                        />
                    </Box>
                )}
            </Box>
        </Card>
    );
};
