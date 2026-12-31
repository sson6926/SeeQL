import {useCallback, useMemo, useState} from "react";
import {
    Background,
    BackgroundVariant,
    MarkerType,
    MiniMap,
    ReactFlow,
    ReactFlowProvider,
    useNodesState,
    useReactFlow,
    useViewport
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
    Box,
    Button,
    Divider,
    IconButton,
    ListItemIcon,
    ListItemText,
    Menu,
    MenuItem,
    Stack,
    Tooltip,
    Typography
} from "@mui/material";
import {alpha, useTheme} from "@mui/material/styles";
import {
    Add,
    AutoFixHighOutlined,
    CenterFocusWeakOutlined,
    Check,
    KeyboardArrowDown,
    KeyOutlined,
    LinkOutlined,
    Remove,
    SwapHorizOutlined,
    SwapVertOutlined,
    TableChartOutlined
} from "@mui/icons-material";
import {
    EDGE_STYLE_OPTIONS,
    buildSchemaSignature,
    computeDagrePositions,
    parseSchemaRelations,
    pickRelationHandles
} from "./erdLayout.js";
import {SchemaTableNode} from "./SchemaTableNode.jsx";

const NODE_TYPES = {schemaTable: SchemaTableNode};
const FIT_VIEW_OPTIONS = {padding: 0.16, duration: 280};
const PRO_OPTIONS = {hideAttribution: true};

const buildInitialNodes = (tables, relations, tableMeta, direction) => {
    const positions = computeDagrePositions(tables, relations, direction);
    return tables.map((table) => {
        const meta = tableMeta.get(table.name);
        return {
            id: table.name,
            type: "schemaTable",
            dragHandle: ".pg-erd-drag-handle",
            position: positions.get(table.name) ?? {x: 0, y: 0},
            data: {
                table,
                outgoingCols: meta.outgoingCols,
                incomingCols: meta.incomingCols
            }
        };
    });
};

const SchemaDiagramCanvas = ({tables, keys}) => {
    const theme = useTheme();
    const {fitView, zoomIn, zoomOut, zoomTo} = useReactFlow();
    const {zoom} = useViewport();

    const {relations, tableMeta} = useMemo(() => parseSchemaRelations(tables, keys), [tables, keys]);
    const [direction, setDirection] = useState("LR");
    const [edgeStyle, setEdgeStyle] = useState("smoothstep");
    const [edgeMenuAnchor, setEdgeMenuAnchor] = useState(null);
    const [hoveredTable, setHoveredTable] = useState(null);
    const [hoveredEdgeId, setHoveredEdgeId] = useState(null);
    const [nodes, setNodes, handleNodesChange] = useNodesState(() => (
        buildInitialNodes(tables, relations, tableMeta, "LR")
    ));

    const runAutoLayout = useCallback((nextDirection) => {
        const positions = computeDagrePositions(tables, relations, nextDirection);
        setDirection(nextDirection);
        setNodes((prev) => prev.map((node) => ({
            ...node,
            position: positions.get(node.id) ?? node.position
        })));
        requestAnimationFrame(() => {
            fitView(FIT_VIEW_OPTIONS);
        });
    }, [tables, relations, fitView, setNodes]);

    const handleBeautify = useCallback(() => {
        runAutoLayout(direction);
    }, [direction, runAutoLayout]);

    const handleToggleDirection = useCallback(() => {
        runAutoLayout(direction === "LR" ? "TB" : "LR");
    }, [direction, runAutoLayout]);

    const hoveredEdge = useMemo(
        () => (hoveredEdgeId ? relations.find((rel) => rel.id === hoveredEdgeId) || null : null),
        [hoveredEdgeId, relations]
    );

    const hasHighlight = Boolean(hoveredTable || hoveredEdge);

    const displayNodes = useMemo(() => {
        const activeColsByTable = new Map();
        const addActiveCol = (tableName, colIdx) => {
            if (!activeColsByTable.has(tableName)) {
                activeColsByTable.set(tableName, new Set());
            }
            activeColsByTable.get(tableName).add(colIdx);
        };

        if (hoveredEdge) {
            addActiveCol(hoveredEdge.sourceTable, hoveredEdge.sourceColIdx);
            addActiveCol(hoveredEdge.targetTable, hoveredEdge.targetColIdx);
        } else if (hoveredTable) {
            for (const rel of relations) {
                if (rel.sourceTable === hoveredTable || rel.targetTable === hoveredTable) {
                    addActiveCol(rel.sourceTable, rel.sourceColIdx);
                    addActiveCol(rel.targetTable, rel.targetColIdx);
                }
            }
        }

        const highlightedTables = new Set();
        if (hoveredEdge) {
            highlightedTables.add(hoveredEdge.sourceTable);
            highlightedTables.add(hoveredEdge.targetTable);
        } else if (hoveredTable) {
            highlightedTables.add(hoveredTable);
            const meta = tableMeta.get(hoveredTable);
            if (meta) {
                for (const neighbor of meta.neighbors) {
                    highlightedTables.add(neighbor);
                }
            }
        }

        return nodes.map((node) => {
            const isHighlighted = hasHighlight && highlightedTables.has(node.id);
            const isDimmed = hasHighlight && !isHighlighted;
            return {
                ...node,
                data: {
                    ...node.data,
                    isHighlighted,
                    isDimmed,
                    activeColIndices: activeColsByTable.get(node.id)
                }
            };
        });
    }, [nodes, hoveredTable, hoveredEdge, hasHighlight, relations, tableMeta]);

    const displayEdges = useMemo(() => {
        const posById = new Map(nodes.map((node) => [node.id, node.position]));
        const isDark = theme.palette.mode === "dark";
        const idleColor = alpha(theme.palette.primary.main, isDark ? 0.58 : 0.65);
        const activeColor = theme.palette.primary.main;
        const dimmedColor = alpha(theme.palette.text.secondary, isDark ? 0.18 : 0.22);

        return relations.map((rel) => {
            const sourcePos = posById.get(rel.sourceTable) ?? {x: 0, y: 0};
            const targetPos = posById.get(rel.targetTable) ?? {x: 0, y: 0};
            const {sourceHandle, targetHandle} = pickRelationHandles(sourcePos, targetPos, rel);

            const isEdgeHovered = hoveredEdgeId === rel.id;
            const isRelatedToHoveredTable = Boolean(
                hoveredTable && (rel.sourceTable === hoveredTable || rel.targetTable === hoveredTable)
            );
            const isHighlighted = isEdgeHovered || isRelatedToHoveredTable;
            const isDimmed = hasHighlight && !isHighlighted;
            const strokeColor = isHighlighted ? activeColor : isDimmed ? dimmedColor : idleColor;

            return {
                id: rel.id,
                source: rel.sourceTable,
                target: rel.targetTable,
                sourceHandle,
                targetHandle,
                type: edgeStyle,
                pathOptions: edgeStyle === "smoothstep" ? {borderRadius: 12, offset: 22} : undefined,
                animated: isHighlighted,
                zIndex: isHighlighted ? 10 : 0,
                interactionWidth: 16,
                style: {
                    stroke: strokeColor,
                    strokeWidth: isHighlighted ? 2.2 : 1.6,
                    transition: "stroke 0.15s ease, stroke-width 0.15s ease"
                },
                markerEnd: {
                    type: MarkerType.ArrowClosed,
                    width: 15,
                    height: 15,
                    color: strokeColor
                },
                label: isEdgeHovered ? `${rel.sourceCol} → ${rel.targetCol}` : undefined,
                labelStyle: {
                    fill: theme.palette.text.primary,
                    fontSize: 11,
                    fontWeight: 600,
                    fontFamily: "\"JetBrains Mono\", monospace"
                },
                labelBgStyle: {
                    fill: theme.palette.background.paper,
                    stroke: theme.palette.primary.main,
                    strokeWidth: 1
                },
                labelBgPadding: [6, 3],
                labelBgBorderRadius: 4
            };
        });
    }, [nodes, relations, edgeStyle, hoveredTable, hoveredEdgeId, hasHighlight, theme]);

    const isDark = theme.palette.mode === "dark";
    const canvasBg = isDark
        ? theme.palette.background.default
        : (theme.palette.background.paper2 || "#f6f6f6");
    const currentEdgeOption = EDGE_STYLE_OPTIONS.find((opt) => opt.value === edgeStyle) || EDGE_STYLE_OPTIONS[0];
    const toolbarButtonSx = {
        height: 30,
        minHeight: 30,
        px: 1.15,
        fontSize: "0.75rem",
        fontWeight: 600,
        borderColor: "divider",
        "&:hover": {
            borderColor: "primary.main",
            color: "primary.main",
            backgroundColor: "var(--pg-tint)"
        }
    };

    return (
        <Box component="section" className="pg-diagram" aria-label="Sơ đồ schema">
            <Box
                sx={{
                    minHeight: 44,
                    px: 1.5,
                    py: 0.5,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 0.75,
                    flexShrink: 0
                }}
            >
                <Typography variant="body2" sx={{fontWeight: 700}}>
                    {tables.length} bảng và view
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    · {relations.length} liên kết
                </Typography>

                <Box sx={{flex: 1, minWidth: 8}} />

                <Tooltip title="Tự động sắp xếp lại sơ đồ (Dagre)">
                    <Button
                        size="small"
                        variant="outlined"
                        color="inherit"
                        startIcon={<AutoFixHighOutlined sx={{fontSize: 15}} />}
                        onClick={handleBeautify}
                        sx={{...toolbarButtonSx, color: "text.primary"}}
                    >
                        Beautify
                    </Button>
                </Tooltip>

                <Tooltip title={direction === "LR" ? "Đổi sang hướng dọc (Top → Bottom)" : "Đổi sang hướng ngang (Left → Right)"}>
                    <Button
                        size="small"
                        variant="outlined"
                        color="inherit"
                        startIcon={direction === "LR"
                            ? <SwapHorizOutlined sx={{fontSize: 16}} />
                            : <SwapVertOutlined sx={{fontSize: 16}} />}
                        onClick={handleToggleDirection}
                        sx={{...toolbarButtonSx, color: "text.secondary"}}
                    >
                        {direction === "LR" ? "Ngang" : "Dọc"}
                    </Button>
                </Tooltip>

                <Tooltip title="Kiểu đường nối">
                    <Button
                        size="small"
                        variant="outlined"
                        color="inherit"
                        aria-label="Kiểu đường nối"
                        aria-haspopup="menu"
                        aria-expanded={Boolean(edgeMenuAnchor)}
                        endIcon={<KeyboardArrowDown sx={{fontSize: 16, ml: -0.5}} />}
                        onClick={(event) => setEdgeMenuAnchor(event.currentTarget)}
                        sx={{
                            ...toolbarButtonSx,
                            color: "text.primary",
                            borderColor: edgeMenuAnchor ? "primary.main" : "divider",
                            backgroundColor: edgeMenuAnchor ? "var(--pg-tint)" : "transparent"
                        }}
                    >
                        {currentEdgeOption.label}
                    </Button>
                </Tooltip>

                <Menu
                    anchorEl={edgeMenuAnchor}
                    open={Boolean(edgeMenuAnchor)}
                    onClose={() => setEdgeMenuAnchor(null)}
                    anchorOrigin={{vertical: "bottom", horizontal: "right"}}
                    transformOrigin={{vertical: "top", horizontal: "right"}}
                    slotProps={{
                        paper: {
                            sx: {
                                mt: 0.5,
                                minWidth: 184,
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
                    {EDGE_STYLE_OPTIONS.map((option) => {
                        const isSelected = option.value === edgeStyle;
                        return (
                            <MenuItem
                                key={option.value}
                                selected={isSelected}
                                onClick={() => {
                                    setEdgeStyle(option.value);
                                    setEdgeMenuAnchor(null);
                                }}
                                sx={{py: 0.75, px: 1.5, gap: 0.5}}
                            >
                                <ListItemIcon sx={{minWidth: 24, color: "primary.main"}}>
                                    {isSelected && <Check sx={{fontSize: 16}} />}
                                </ListItemIcon>
                                <ListItemText
                                    primary={option.label}
                                    secondary={option.hint}
                                    slotProps={{
                                        primary: {sx: {fontSize: "0.8125rem", fontWeight: isSelected ? 600 : 500}},
                                        secondary: {sx: {fontSize: "0.7rem", lineHeight: 1.3}}
                                    }}
                                />
                            </MenuItem>
                        );
                    })}
                </Menu>

                <Divider orientation="vertical" flexItem sx={{my: 0.5, mx: 0.25}} />

                <Tooltip title="Thu nhỏ">
                    <span>
                        <IconButton size="small" disabled={zoom <= 0.26} onClick={() => zoomOut({duration: 180})}>
                            <Remove fontSize="small" />
                        </IconButton>
                    </span>
                </Tooltip>

                <Tooltip title="Đặt về 100%">
                    <Button
                        size="small"
                        color="inherit"
                        onClick={() => zoomTo(1, {duration: 180})}
                        sx={{
                            minWidth: 44,
                            height: 26,
                            px: 0.5,
                            fontSize: "0.75rem",
                            fontVariantNumeric: "tabular-nums",
                            color: "text.secondary"
                        }}
                    >
                        {Math.round(zoom * 100)}%
                    </Button>
                </Tooltip>

                <Tooltip title="Phóng to">
                    <span>
                        <IconButton size="small" disabled={zoom >= 1.99} onClick={() => zoomIn({duration: 180})}>
                            <Add fontSize="small" />
                        </IconButton>
                    </span>
                </Tooltip>

                <Tooltip title="Vừa khung nhìn (Fit View)">
                    <IconButton size="small" onClick={() => fitView(FIT_VIEW_OPTIONS)}>
                        <CenterFocusWeakOutlined fontSize="small" />
                    </IconButton>
                </Tooltip>
            </Box>

            <Box
                className="pg-erd-canvas"
                style={{"--pg-erd-bg": canvasBg}}
                sx={{flex: 1, minHeight: 0, position: "relative"}}
            >
                <ReactFlow
                    className={theme.palette.mode}
                    nodes={displayNodes}
                    edges={displayEdges}
                    nodeTypes={NODE_TYPES}
                    onNodesChange={handleNodesChange}
                    onNodeMouseEnter={(_, node) => setHoveredTable(node.id)}
                    onNodeMouseLeave={() => setHoveredTable(null)}
                    onEdgeMouseEnter={(_, edge) => setHoveredEdgeId(edge.id)}
                    onEdgeMouseLeave={() => setHoveredEdgeId(null)}
                    nodesConnectable={false}
                    elementsSelectable={false}
                    fitView
                    fitViewOptions={{padding: 0.16}}
                    minZoom={0.25}
                    maxZoom={2}
                    proOptions={PRO_OPTIONS}
                    onlyRenderVisibleElements
                >
                    <Background
                        variant={BackgroundVariant.Dots}
                        gap={18}
                        size={1.2}
                        bgColor={canvasBg}
                        color={alpha(theme.palette.text.secondary, isDark ? 0.28 : 0.34)}
                    />
                    <MiniMap
                        className="pg-erd-minimap"
                        bgColor={theme.palette.background.paper}
                        pannable
                        zoomable
                        nodeBorderRadius={4}
                        nodeColor={(node) => (
                            node.data?.isHighlighted
                                ? theme.palette.primary.main
                                : alpha(theme.palette.primary.main, isDark ? 0.45 : 0.35)
                        )}
                        maskColor={alpha(canvasBg, isDark ? 0.72 : 0.65)}
                    />
                </ReactFlow>
            </Box>

            <Stack
                direction="row"
                spacing={2.5}
                sx={{
                    minHeight: 36,
                    px: 2,
                    borderTop: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    alignItems: "center",
                    color: "text.secondary",
                    flexShrink: 0
                }}
            >
                <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                    <KeyOutlined sx={{color: "warning.main", fontSize: 15}} />
                    <Typography variant="caption">Khóa chính</Typography>
                </Stack>
                <Stack direction="row" spacing={0.75} sx={{alignItems: "center"}}>
                    <LinkOutlined sx={{color: "primary.main", fontSize: 16}} />
                    <Typography variant="caption">Khóa ngoại</Typography>
                </Stack>
                <Box sx={{flex: 1}} />
                <Typography
                    variant="caption"
                    sx={{color: "text.disabled", display: {xs: "none", sm: "inline"}}}
                >
                    Di chuột vào bảng hoặc đường nối để làm nổi bật quan hệ · Cuộn để thu phóng
                </Typography>
            </Stack>
        </Box>
    );
};

export const SchemaDiagram = ({tables, keys}) => {
    const schemaSignature = useMemo(() => buildSchemaSignature(tables, keys), [tables, keys]);

    if (!tables.length) {
        return (
            <Stack
                spacing={1}
                sx={{flex: 1, alignItems: "center", justifyContent: "center", color: "text.secondary"}}
            >
                <TableChartOutlined />
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    Chưa có bảng. Mở Query và chạy CREATE TABLE để bắt đầu.
                </Typography>
            </Stack>
        );
    }

    return (
        <ReactFlowProvider>
            <SchemaDiagramCanvas key={schemaSignature} tables={tables} keys={keys} />
        </ReactFlowProvider>
    );
};
