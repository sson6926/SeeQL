import {useState} from "react";
import {Box, Collapse, Divider, IconButton, Stack, Tooltip, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {
    DescriptionOutlined,
    KeyboardArrowRight,
    KeyOutlined,
    TableChartOutlined,
    VisibilityOutlined
} from "@mui/icons-material";
import {DatabaseBackupIcon} from "@animateicons/react/lucide/database-backup-icon";
import {NetworkIcon} from "@animateicons/react/lucide/network-icon";
import {quoteSqlIdentifier} from "@services/playgroundService.js";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {HoverAnimatedButton} from "./HoverAnimatedButton.jsx";

export const SchemaSidebar = ({
    isOpen,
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
    const [expandedOverrides, setExpandedOverrides] = useState({});

    const toggleTable = (tableName, currentlyOpen) => {
        setExpandedOverrides((prev) => ({
            ...prev,
            [tableName]: !currentlyOpen
        }));
    };

    return (
        <Box
            className={`pg-sidebar-shell${isOpen ? "" : " pg-sidebar-closed"}`}
            aria-hidden={!isOpen}
        >
            <Box component="aside" className="pg-pane-sidebar">
                <Box
                    sx={{
                        minHeight: 42,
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

                <Box sx={{flex: 1, overflowY: "auto", p: 1.5}}>
                    {canDiagram && (
                        <HoverAnimatedButton
                            fullWidth
                            size="small"
                            disabled={isBusy}
                            icon={NetworkIcon}
                            iconSize={16}
                            onClick={onOpenDiagram}
                            sx={(theme) => ({
                                mb: 1.75,
                                fontWeight: 600,
                                backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                color: "primary.main",
                                "&:hover": {
                                    backgroundColor: alpha(theme.palette.primary.main, 0.18)
                                }
                            })}
                        >
                            Diagram
                        </HoverAnimatedButton>
                    )}

                    <Typography
                        variant="caption"
                        sx={{
                            display: "block",
                            fontWeight: 700,
                            color: "text.secondary",
                            letterSpacing: "0.04em",
                            px: 0.5,
                            mb: 0.75
                        }}
                    >
                        BẢNG VÀ VIEW ({tables.length})
                    </Typography>

                    {tables.map((table, idx) => {
                        const isExpanded = Object.prototype.hasOwnProperty.call(expandedOverrides, table.name)
                            ? expandedOverrides[table.name]
                            : idx < 2;

                        return (
                            <Box key={table.name} sx={{mb: 0.5}}>
                                <Box
                                    role="button"
                                    tabIndex={isOpen ? 0 : -1}
                                    aria-expanded={isExpanded}
                                    onClick={() => toggleTable(table.name, isExpanded)}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter" || event.key === " ") {
                                            event.preventDefault();
                                            toggleTable(table.name, isExpanded);
                                        }
                                    }}
                                    sx={{
                                        cursor: "pointer",
                                        fontWeight: 600,
                                        minHeight: 32,
                                        px: 0.5,
                                        borderRadius: 1,
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.625,
                                        userSelect: "none",
                                        transition: "background-color 0.15s ease, color 0.15s ease",
                                        "&:hover": {
                                            backgroundColor: "var(--pg-tint)",
                                            color: "primary.main"
                                        }
                                    }}
                                >
                                    <KeyboardArrowRight
                                        sx={{
                                            fontSize: 16,
                                            color: "text.secondary",
                                            flexShrink: 0,
                                            transform: isExpanded ? "rotate(90deg)" : "rotate(0deg)",
                                            transition: "transform 180ms cubic-bezier(0.4, 0, 0.2, 1)"
                                        }}
                                    />
                                    {table.kind === "view" ? (
                                        <VisibilityOutlined sx={{fontSize: 15, color: "primary.main", flexShrink: 0}} />
                                    ) : (
                                        <TableChartOutlined sx={{fontSize: 15, color: "primary.main", flexShrink: 0}} />
                                    )}
                                    <Box
                                        component="span"
                                        title={table.name}
                                        sx={{
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                            whiteSpace: "nowrap",
                                            flex: 1,
                                            minWidth: 0
                                        }}
                                    >
                                        {table.name}
                                    </Box>
                                    <Tooltip title="Mở truy vấn xem dữ liệu">
                                        <IconButton
                                            size="small"
                                            tabIndex={isOpen ? 0 : -1}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                onQuickSelectTable(
                                                    `SELECT * FROM ${quoteSqlIdentifier(table.name, engineInfo.quoteChar)} LIMIT 100;`
                                                );
                                            }}
                                            sx={{p: 0.4}}
                                        >
                                            <DescriptionOutlined sx={{fontSize: 15}} />
                                        </IconButton>
                                    </Tooltip>
                                </Box>

                                <Collapse in={isExpanded} timeout={200}>
                                    <Stack spacing={0.25} sx={{pl: 3, pr: 0.75, py: 0.5}}>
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
                                </Collapse>
                            </Box>
                        );
                    })}

                    {!tables.length && (
                        <Typography variant="body2" sx={{color: "text.secondary", mt: 1, px: 0.5}}>
                            Chạy CREATE TABLE để tạo bảng đầu tiên.
                        </Typography>
                    )}
                </Box>

                {canReset && (
                    <>
                        <Divider />
                        <Box sx={{p: 1}}>
                            <HoverAnimatedButton
                                fullWidth
                                size="small"
                                color="inherit"
                                disabled={isBusy}
                                tabIndex={isOpen ? 0 : -1}
                                icon={DatabaseBackupIcon}
                                iconSize={16}
                                onClick={onRequestReset}
                                sx={{justifyContent: "flex-start", color: "text.secondary"}}
                            >
                                Khôi phục dữ liệu
                            </HoverAnimatedButton>
                        </Box>
                    </>
                )}
            </Box>
        </Box>
    );
};
