import {Box, Button, Divider, IconButton, Stack, Tooltip, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    AccountTreeOutlined,
    DescriptionOutlined,
    KeyOutlined,
    RestartAltOutlined,
    TableChartOutlined
} from "@mui/icons-material";
import {quoteSqlIdentifier} from "@services/playgroundService.js";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";

export const SchemaSidebar = ({
    engineInfo,
    info,
    isBusy,
    canDiagram,
    canReset,
    onOpenDiagram,
    onQuickSelectTable,
    onRequestReset
}) => {
    const tables = info.tables || [];

    return (
        <Box component="aside" className="pg-pane-sidebar">
            <Box
                sx={{
                    minHeight: 44,
                    px: 1.75,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    flexShrink: 0
                }}
            >
                <DatabaseEngineIcon engine={engineInfo.id} label={engineInfo.displayName} size={20} />
                <Typography variant="subtitle2" sx={{fontWeight: 700}} noWrap>
                    {engineInfo.displayName}
                </Typography>
                <Box sx={{flex: 1}} />
                <Typography variant="caption" sx={{color: "text.secondary", fontVariantNumeric: "tabular-nums"}}>
                    {Math.ceil(info.size / 1024) || 0} KB
                </Typography>
            </Box>

            <Box sx={{flex: 1, overflowY: "auto", p: 1.75}}>
                {canDiagram && (
                    <Button
                        fullWidth
                        size="small"
                        disabled={isBusy}
                        startIcon={<AccountTreeOutlined sx={{fontSize: 17}} />}
                        onClick={onOpenDiagram}
                        sx={(theme) => ({
                            mb: 2,
                            fontWeight: 600,
                            backgroundColor: alpha(theme.palette.primary.main, 0.1),
                            color: "primary.main",
                            "&:hover": {
                                backgroundColor: alpha(theme.palette.primary.main, 0.18)
                            }
                        })}
                    >
                        Diagram
                    </Button>
                )}

                <Typography
                    variant="caption"
                    sx={{
                        display: "block",
                        fontWeight: 700,
                        color: "text.secondary",
                        letterSpacing: "0.04em",
                        mb: 1
                    }}
                >
                    BẢNG VÀ VIEW ({tables.length})
                </Typography>

                {tables.map((table, idx) => (
                    <Box key={table.name} component="details" open={idx < 2} className="pg-tree-details" sx={{mb: 0.75}}>
                        <summary>
                            <TableChartOutlined sx={{fontSize: 15, color: "primary.main", flexShrink: 0}} />
                            <Box component="span" sx={{overflow: "hidden", textOverflow: "ellipsis", flex: 1}}>
                                {table.name}
                            </Box>
                            <Tooltip title="Mở truy vấn xem dữ liệu">
                                <IconButton
                                    size="small"
                                    onClick={(event) => {
                                        event.preventDefault();
                                        onQuickSelectTable(
                                            `SELECT * FROM ${quoteSqlIdentifier(table.name, engineInfo.quoteChar)} LIMIT 100;`
                                        );
                                    }}
                                    sx={{p: 0.4}}
                                >
                                    <DescriptionOutlined sx={{fontSize: 15}} />
                                </IconButton>
                            </Tooltip>
                        </summary>

                        <Stack spacing={0.25} sx={{pl: 2.5, pr: 0.75, py: 0.5}}>
                            {table.columns.map(([colName, colType, isPk]) => (
                                <Box
                                    key={colName}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.75,
                                        py: 0.25,
                                        color: "text.secondary",
                                        fontSize: "0.8rem"
                                    }}
                                >
                                    {isPk ? (
                                        <KeyOutlined sx={{color: "warning.main", fontSize: 14, flexShrink: 0}} />
                                    ) : (
                                        <Box component="span" sx={{width: 14, textAlign: "center", flexShrink: 0}}>
                                            ‣
                                        </Box>
                                    )}
                                    <Typography
                                        variant="body2"
                                        noWrap
                                        sx={{
                                            fontSize: "0.8rem",
                                            color: "text.primary",
                                            fontFamily: '"JetBrains Mono", monospace'
                                        }}
                                    >
                                        {colName}
                                    </Typography>
                                    <Box sx={{flex: 1}} />
                                    <Typography
                                        variant="caption"
                                        noWrap
                                        sx={{
                                            color: "text.secondary",
                                            fontFamily: '"JetBrains Mono", monospace',
                                            maxWidth: "42%"
                                        }}
                                    >
                                        {colType}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>
                    </Box>
                ))}

                {!tables.length && (
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 1}}>
                        Chạy CREATE TABLE để tạo bảng đầu tiên.
                    </Typography>
                )}
            </Box>

            {canReset && (
                <>
                    <Divider />
                    <Box sx={{p: 1}}>
                        <Button
                            fullWidth
                            size="small"
                            color="inherit"
                            disabled={isBusy}
                            startIcon={<RestartAltOutlined sx={{fontSize: 16}} />}
                            onClick={onRequestReset}
                            sx={{justifyContent: "flex-start", color: "text.secondary"}}
                        >
                            Khôi phục dữ liệu
                        </Button>
                    </Box>
                </>
            )}
        </Box>
    );
};
