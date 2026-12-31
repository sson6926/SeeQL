import {useMemo, useRef, useState} from "react";
import {Box, IconButton, Stack, Tooltip, Typography} from "@mui/material";
import {
    Add,
    KeyOutlined,
    LinkOutlined,
    Remove,
    RestartAltOutlined,
    TableChartOutlined,
    VisibilityOutlined
} from "@mui/icons-material";

const CARD_WIDTH = 252;
const HEADER_HEIGHT = 42;
const ROW_HEIGHT = 34;
const COLUMN_GAP = 126;
const CANVAS_PADDING = 54;

const normalizeName = (name) => name.replace(/[A-Z]/g, (letter) => letter.toLowerCase());

const computeLayout = (tables, keys) => {
    const nodes = tables.map((table) => ({
        ...table,
        height: HEADER_HEIGHT + table.columns.length * ROW_HEIGHT,
        depth: 0
    }));
    const byName = new Map(nodes.map((table) => [normalizeName(table.name), table]));
    const edges = [];

    for (const [name, from, parent, to, seq] of keys) {
        const source = byName.get(normalizeName(name));
        const target = byName.get(normalizeName(parent));
        if (!source || !target) continue;
        const a = source.columns.findIndex(([col]) => normalizeName(col) === normalizeName(from));
        const b = target.columns.findIndex(([col, , pk]) => (
            to == null ? pk === seq + 1 : normalizeName(col) === normalizeName(to)
        ));
        if (a >= 0 && b >= 0) edges.push({source, target, a, b});
    }

    for (let pass = 0; pass < Math.min(nodes.length, 6); pass++) {
        for (const {source, target} of edges) {
            if (source !== target && target.depth >= source.depth && target.depth < 5) {
                source.depth = target.depth + 1;
            }
        }
    }

    const groups = new Map();
    for (const node of nodes) {
        const depth = edges.length
            ? node.depth
            : nodes.indexOf(node) % Math.ceil(Math.sqrt(nodes.length));
        if (!groups.has(depth)) groups.set(depth, []);
        groups.get(depth).push(node);
    }

    const columns = [...groups.keys()].sort((a, b) => a - b).map((depth) => groups.get(depth));
    const heights = columns.map((col) => col.reduce((sum, table) => sum + table.height + 54, -54));
    const maxHeight = Math.max(0, ...heights);

    columns.forEach((col, colIdx) => {
        let y = CANVAS_PADDING + (maxHeight - heights[colIdx]) / 2;
        for (const table of col) {
            table.x = CANVAS_PADDING + colIdx * (CARD_WIDTH + COLUMN_GAP);
            table.y = y;
            y += table.height + 54;
        }
    });

    return {
        nodes,
        edges,
        w: CANVAS_PADDING * 2 + columns.length * (CARD_WIDTH + COLUMN_GAP) - COLUMN_GAP,
        h: maxHeight + CANVAS_PADDING * 2
    };
};

const RelationPath = ({edge, getPosition}) => {
    const {source, target, a, b} = edge;
    const start = getPosition(source);
    const end = getPosition(target);
    const right = start.x <= end.x;
    const sameColumn = Math.abs(start.x - end.x) < CARD_WIDTH;
    const x = start.x + (right || sameColumn ? CARD_WIDTH : 0);
    const u = end.x + (!right || sameColumn ? CARD_WIDTH : 0);
    const y = start.y + HEADER_HEIGHT + ROW_HEIGHT * (a + 0.5);
    const v = end.y + HEADER_HEIGHT + ROW_HEIGHT * (b + 0.5);
    const mid = sameColumn ? Math.max(x, u) + 43 : (x + u) / 2;
    const strokeColor = "var(--pg-primary)";

    return (
        <g stroke={strokeColor} strokeWidth="1.8" fill="none">
            <title>{source.name}.{source.columns[a][0]} → {target.name}.{target.columns[b][0]}</title>
            <path d={`M ${x} ${y} C ${mid} ${y}, ${mid} ${v}, ${u} ${v}`} />
            <circle cx={x} cy={y} r="4" fill="var(--pg-paper)" />
            <circle cx={u} cy={v} r="4" fill={strokeColor} />
        </g>
    );
};

export const SchemaDiagram = ({tables, keys}) => {
    const {nodes, edges, w, h} = useMemo(() => computeLayout(tables, keys), [tables, keys]);
    const [offsets, setOffsets] = useState(() => new Map());
    const [zoom, setZoom] = useState(1);
    const dragRef = useRef(null);

    const getPosition = (table) => offsets.get(table.name) ?? table;

    if (!nodes.length) {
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

    const canvasWidth = Math.max(w, ...nodes.map((table) => getPosition(table).x + CARD_WIDTH + CANVAS_PADDING));
    const canvasHeight = Math.max(h, ...nodes.map((table) => getPosition(table).y + table.height + CANVAS_PADDING));

    return (
        <Box component="section" className="pg-diagram" aria-label="Sơ đồ schema">
            <Box
                sx={{
                    minHeight: 42,
                    px: 2,
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    flexShrink: 0
                }}
            >
                <Typography variant="body2" sx={{fontWeight: 700}}>
                    {nodes.length} bảng và view
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    · {edges.length} liên kết
                </Typography>
                <Box sx={{flex: 1}} />

                <Tooltip title="Thu nhỏ">
                    <span>
                        <IconButton size="small" disabled={zoom <= 0.4} onClick={() => setZoom((z) => Math.max(0.4, z - 0.15))}>
                            <Remove fontSize="small" />
                        </IconButton>
                    </span>
                </Tooltip>
                <Typography variant="caption" sx={{minWidth: 38, textAlign: "center", fontVariantNumeric: "tabular-nums"}}>
                    {Math.round(zoom * 100)}%
                </Typography>
                <Tooltip title="Phóng to">
                    <span>
                        <IconButton size="small" disabled={zoom >= 2} onClick={() => setZoom((z) => Math.min(2, z + 0.15))}>
                            <Add fontSize="small" />
                        </IconButton>
                    </span>
                </Tooltip>
                <Tooltip title="Đặt lại bố cục">
                    <IconButton
                        size="small"
                        onClick={() => {
                            setOffsets(new Map());
                            setZoom(1);
                        }}
                    >
                        <RestartAltOutlined fontSize="small" />
                    </IconButton>
                </Tooltip>
            </Box>

            <div className="pg-map-scroll">
                <div style={{width: canvasWidth * zoom, height: canvasHeight * zoom, margin: "auto", flex: "none", overflow: "hidden"}}>
                    <div className="pg-map" style={{width: canvasWidth, height: canvasHeight, transform: `scale(${zoom})`}}>
                        <svg width={canvasWidth} height={canvasHeight}>
                            {edges.map((edge, idx) => (
                                <RelationPath key={idx} edge={edge} getPosition={getPosition} />
                            ))}
                        </svg>

                        {nodes.map((table) => {
                            const pos = getPosition(table);
                            return (
                                <article key={table.name} style={{left: pos.x, top: pos.y, width: CARD_WIDTH}}>
                                    <div
                                        className="pg-map-head"
                                        style={{height: HEADER_HEIGHT}}
                                        onPointerDown={(event) => {
                                            event.currentTarget.setPointerCapture(event.pointerId);
                                            dragRef.current = {x: event.clientX, y: event.clientY, start: getPosition(table)};
                                        }}
                                        onPointerMove={(event) => {
                                            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                                            const {start, x, y} = dragRef.current;
                                            setOffsets((prev) => new Map(prev).set(table.name, {
                                                x: Math.max(10, start.x + (event.clientX - x) / zoom),
                                                y: Math.max(10, start.y + (event.clientY - y) / zoom)
                                            }));
                                        }}
                                    >
                                        {table.kind === "view"
                                            ? <VisibilityOutlined fontSize="small" />
                                            : <TableChartOutlined fontSize="small" />}
                                        <b title={table.name}>{table.name}</b>
                                    </div>

                                    {table.columns.map(([colName, colType, pk], colIdx) => {
                                        const refs = edges.filter((edge) => edge.source === table && edge.a === colIdx);
                                        const targets = refs.map((edge) => `${edge.target.name}.${edge.target.columns[edge.b][0]}`);
                                        return (
                                            <div
                                                key={colName}
                                                className="pg-map-field"
                                                style={{height: ROW_HEIGHT}}
                                                title={[colName, colType, ...targets].filter(Boolean).join(" · ")}
                                            >
                                                {pk > 0 && <KeyOutlined sx={{color: "warning.main", fontSize: 15}} />}
                                                {refs.length > 0 && <LinkOutlined sx={{color: "primary.main", fontSize: 16}} />}
                                                <b>{colName}</b>
                                                <small>{colType}</small>
                                            </div>
                                        );
                                    })}
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>

            <Stack
                direction="row"
                spacing={2.5}
                sx={{
                    minHeight: 38,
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
            </Stack>
        </Box>
    );
};
