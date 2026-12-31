import {useState} from "react";
import {
    Alert,
    Box,
    Button,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Stack,
    Typography
} from "@mui/material";
import {useTheme} from "@mui/material/styles";
import {Check, KeyboardArrowDown, TableChartOutlined} from "@mui/icons-material";
import {SqlResultTable} from "@ui/table/SqlResultTable.jsx";

const getResultMeta = (item) => (
    item.columns.length
        ? `${item.rows.length}${item.truncated ? "+" : ""} dòng`
        : `${item.changed} thay đổi`
);

export const WorkspaceOutputPanel = ({results, isBusy, ms, errorMessage}) => {
    const theme = useTheme();
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [menuAnchor, setMenuAnchor] = useState(null);
    const safeIndex = selectedIndex < results.length ? selectedIndex : 0;
    const result = results[safeIndex] || results[0];
    const isDark = theme.palette.mode === "dark";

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
                    gap: 1.25,
                    flexShrink: 0
                }}
            >
                <Typography variant="subtitle2" sx={{fontWeight: 700}}>
                    Kết quả
                </Typography>

                {results.length > 1 && (
                    <>
                        <Button
                            size="small"
                            variant="outlined"
                            color="inherit"
                            aria-label="Chọn câu truy vấn"
                            aria-haspopup="menu"
                            aria-expanded={Boolean(menuAnchor)}
                            endIcon={<KeyboardArrowDown sx={{fontSize: 16, ml: -0.5}} />}
                            onClick={(event) => setMenuAnchor(event.currentTarget)}
                            sx={{
                                height: 28,
                                minHeight: 28,
                                px: 1.1,
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                borderColor: menuAnchor ? "primary.main" : "divider",
                                backgroundColor: menuAnchor ? "var(--pg-tint)" : "transparent",
                                color: "text.primary",
                                "&:hover": {
                                    borderColor: "primary.main",
                                    color: "primary.main",
                                    backgroundColor: "var(--pg-tint)"
                                }
                            }}
                        >
                            Câu {safeIndex + 1} / {results.length}
                        </Button>

                        <Menu
                            anchorEl={menuAnchor}
                            open={Boolean(menuAnchor)}
                            onClose={() => setMenuAnchor(null)}
                            anchorOrigin={{vertical: "bottom", horizontal: "left"}}
                            transformOrigin={{vertical: "top", horizontal: "left"}}
                            slotProps={{
                                paper: {
                                    sx: {
                                        mt: 0.5,
                                        minWidth: 176,
                                        maxHeight: 260,
                                        borderRadius: 1.5,
                                        border: "1px solid",
                                        borderColor: "divider",
                                        boxShadow: isDark
                                            ? "0 8px 24px rgba(0, 0, 0, 0.42)"
                                            : "0 8px 24px rgba(15, 23, 42, 0.12)"
                                    }
                                }
                            }}
                        >
                            {results.map((item, idx) => {
                                const isSelected = idx === safeIndex;
                                return (
                                    <MenuItem
                                        key={idx}
                                        selected={isSelected}
                                        onClick={() => {
                                            setSelectedIndex(idx);
                                            setMenuAnchor(null);
                                        }}
                                        sx={{py: 0.65, px: 1.5, gap: 0.5}}
                                    >
                                        <ListItemIcon sx={{minWidth: 22, color: "primary.main"}}>
                                            {isSelected && <Check sx={{fontSize: 15}} />}
                                        </ListItemIcon>
                                        <ListItemText
                                            primary={`Câu ${idx + 1}`}
                                            secondary={getResultMeta(item)}
                                            slotProps={{
                                                primary: {sx: {fontSize: "0.8125rem", fontWeight: isSelected ? 600 : 500}},
                                                secondary: {sx: {fontSize: "0.7rem", lineHeight: 1.25}}
                                            }}
                                        />
                                    </MenuItem>
                                );
                            })}
                        </Menu>
                    </>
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
