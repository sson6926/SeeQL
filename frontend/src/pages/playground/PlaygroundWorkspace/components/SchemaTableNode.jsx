import {memo} from "react";
import {Handle, Position} from "@xyflow/react";
import {Box, Typography} from "@mui/material";
import {alpha, useTheme} from "@mui/material/styles";
import {KeyOutlined, LinkOutlined, TableChartOutlined, VisibilityOutlined} from "@mui/icons-material";
import {CARD_WIDTH, HEADER_HEIGHT, ROW_HEIGHT} from "./erdLayout.js";

const TableNodeContent = ({data}) => {
    const theme = useTheme();
    const {
        table,
        outgoingCols,
        incomingCols,
        activeColIndices,
        isHighlighted,
        isDimmed
    } = data;

    const isDark = theme.palette.mode === "dark";
    const headerBg = alpha(theme.palette.primary.main, isDark ? 0.16 : 0.08);
    const activeRowBg = alpha(theme.palette.primary.main, isDark ? 0.14 : 0.07);

    return (
        <Box
            sx={{
                width: CARD_WIDTH,
                borderRadius: "6px",
                backgroundColor: "background.paper",
                border: "1px solid",
                borderColor: isHighlighted ? "primary.main" : "divider",
                boxShadow: isHighlighted
                    ? `0 0 0 2px ${alpha(theme.palette.primary.main, 0.22)}, 0 10px 24px rgba(0, 0, 0, 0.16)`
                    : isDark
                        ? "0 4px 14px rgba(0, 0, 0, 0.32)"
                        : "0 4px 14px rgba(15, 23, 42, 0.07)",
                opacity: isDimmed ? 0.35 : 1,
                transition: "opacity 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease"
            }}
        >
            <Box
                className="pg-erd-drag-handle"
                sx={{
                    height: HEADER_HEIGHT,
                    px: 1.5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    backgroundColor: headerBg,
                    color: "primary.main",
                    borderTopLeftRadius: "5px",
                    borderTopRightRadius: "5px",
                    cursor: "grab",
                    userSelect: "none",
                    "&:active": {cursor: "grabbing"}
                }}
            >
                {table.kind === "view"
                    ? <VisibilityOutlined sx={{fontSize: 16, flexShrink: 0}} />
                    : <TableChartOutlined sx={{fontSize: 16, flexShrink: 0}} />}
                <Typography
                    variant="body2"
                    title={table.name}
                    sx={{
                        fontWeight: 700,
                        fontSize: "0.8125rem",
                        color: "primary.main",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        flex: 1,
                        minWidth: 0
                    }}
                >
                    {table.name}
                </Typography>
                <Typography
                    variant="caption"
                    sx={{
                        color: "text.secondary",
                        fontFamily: "\"JetBrains Mono\", monospace",
                        fontSize: "0.6875rem",
                        flexShrink: 0
                    }}
                >
                    {table.columns.length}
                </Typography>
            </Box>

            {table.columns.map(([colName, colType, pk], colIdx) => {
                const targets = outgoingCols.get(colIdx) || [];
                const hasOutgoing = targets.length > 0;
                const hasIncoming = incomingCols.has(colIdx);
                const isActiveRow = activeColIndices?.has(colIdx);
                const isLastRow = colIdx === table.columns.length - 1;
                const tooltipText = [colName, colType, ...targets.map((target) => `→ ${target}`)]
                    .filter(Boolean)
                    .join(" · ");

                return (
                    <Box
                        key={`${colName}-${colIdx}`}
                        title={tooltipText}
                        sx={{
                            position: "relative",
                            height: ROW_HEIGHT,
                            px: 1.5,
                            display: "flex",
                            alignItems: "center",
                            gap: 0.875,
                            borderTop: "1px solid",
                            borderColor: "divider",
                            fontFamily: "\"JetBrains Mono\", monospace",
                            fontSize: "0.75rem",
                            backgroundColor: isActiveRow ? activeRowBg : "transparent",
                            borderBottomLeftRadius: isLastRow ? "5px" : 0,
                            borderBottomRightRadius: isLastRow ? "5px" : 0,
                            "&:hover": {backgroundColor: isActiveRow ? activeRowBg : "action.hover"}
                        }}
                    >
                        {hasOutgoing && (
                            <>
                                <Handle
                                    type="source"
                                    position={Position.Left}
                                    id={`s-l-${colIdx}`}
                                    className="pg-erd-handle pg-erd-handle-source"
                                />
                                <Handle
                                    type="source"
                                    position={Position.Right}
                                    id={`s-r-${colIdx}`}
                                    className="pg-erd-handle pg-erd-handle-source"
                                />
                            </>
                        )}
                        {hasIncoming && (
                            <>
                                <Handle
                                    type="target"
                                    position={Position.Left}
                                    id={`t-l-${colIdx}`}
                                    className="pg-erd-handle pg-erd-handle-target"
                                />
                                <Handle
                                    type="target"
                                    position={Position.Right}
                                    id={`t-r-${colIdx}`}
                                    className="pg-erd-handle pg-erd-handle-target"
                                />
                            </>
                        )}

                        {pk > 0 && <KeyOutlined sx={{color: "warning.main", fontSize: 14, flexShrink: 0}} />}
                        {hasOutgoing && <LinkOutlined sx={{color: "primary.main", fontSize: 15, flexShrink: 0}} />}

                        <Box
                            component="span"
                            sx={{
                                fontWeight: pk > 0 ? 600 : 400,
                                color: "text.primary",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                minWidth: 0
                            }}
                        >
                            {colName}
                        </Box>

                        <Box
                            component="span"
                            sx={{
                                ml: "auto",
                                pl: 1,
                                color: "text.secondary",
                                fontSize: "0.6875rem",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "44%",
                                flexShrink: 0
                            }}
                        >
                            {colType}
                        </Box>
                    </Box>
                );
            })}
        </Box>
    );
};

export const SchemaTableNode = memo(TableNodeContent);
