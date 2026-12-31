import {useState} from "react";
import {Alert, Box, MenuItem, Select, Stack, Typography} from "@mui/material";
import {TableChartOutlined} from "@mui/icons-material";
import {SqlResultTable} from "@ui/table/SqlResultTable.jsx";

export const WorkspaceOutputPanel = ({results, isBusy, ms, errorMessage}) => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const safeIndex = selectedIndex < results.length ? selectedIndex : 0;
    const result = results[safeIndex] || results[0];

    const summaryLabel = result && !errorMessage
        ? `${result.columns.length
            ? `${result.rows.length}${result.truncated ? "+ dòng (giới hạn hiển thị)" : " dòng"}`
            : `${result.changed} dòng thay đổi`} · ${ms} ms`
        : "";

    return (
        <Box
            component="section"
            className="pg-output-section"
            sx={{display: "flex", flexDirection: "column", minHeight: 0, flex: 1}}
        >
            <Box
                sx={{
                    minHeight: 42,
                    px: 2,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    flexShrink: 0
                }}
            >
                <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                    Kết quả
                </Typography>

                {results.length > 1 && (
                    <Select
                        size="small"
                        value={safeIndex}
                        onChange={(e) => setSelectedIndex(Number(e.target.value))}
                        sx={{height: 28, fontSize: "0.8125rem", minWidth: 96}}
                    >
                        {results.map((_, idx) => (
                            <MenuItem key={idx} value={idx}>
                                Câu {idx + 1}
                            </MenuItem>
                        ))}
                    </Select>
                )}

                <Box sx={{flex: 1}} />

                {isBusy ? (
                    <Typography variant="caption" sx={{color: "text.secondary"}}>
                        Đang chạy…
                    </Typography>
                ) : summaryLabel ? (
                    <Typography variant="caption" sx={{color: "success.main", fontWeight: 700}}>
                        {summaryLabel}
                    </Typography>
                ) : null}
            </Box>

            {errorMessage && (
                <Alert
                    severity="error"
                    sx={{
                        borderRadius: 0,
                        py: 0.75,
                        maxHeight: 110,
                        overflowY: "auto",
                        flexShrink: 0
                    }}
                >
                    {errorMessage}
                </Alert>
            )}

            <Box sx={{flex: 1, minHeight: 0, overflow: "auto", p: result?.columns.length ? 1.5 : 0}}>
                {result?.columns.length ? (
                    <SqlResultTable
                        columns={result.columns}
                        rows={result.rows}
                        showRowIndex
                        emptyMessage="Truy vấn không trả về dòng nào."
                    />
                ) : !errorMessage && !isBusy ? (
                    <Stack
                        spacing={1}
                        sx={{
                            height: "100%",
                            minHeight: 120,
                            alignItems: "center",
                            justifyContent: "center",
                            color: "text.secondary"
                        }}
                    >
                        <TableChartOutlined sx={{fontSize: 28, opacity: 0.7}} />
                        <Typography variant="body2" sx={{color: "text.secondary"}}>
                            {result ? "Thực thi thành công" : "Chạy SQL để xem kết quả"}
                        </Typography>
                    </Stack>
                ) : null}
            </Box>
        </Box>
    );
};
