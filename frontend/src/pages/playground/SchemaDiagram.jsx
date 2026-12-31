import {useMemo, useRef, useState} from "react";
import {Add, Remove, RestartAlt, Key as KeyIcon, LinkOutlined, TableChartOutlined, VisibilityOutlined} from "@mui/icons-material";
import "./diagram.css";

const width = 252;
const header = 42;
const row = 34;
const gap = 126;
const padding = 54;
const normalize = name => name.replace(/[A-Z]/g, letter => letter.toLowerCase());

function layout(tables, keys) {
    const nodes = tables.map(t => ({...t, height: header + t.columns.length * row, depth: 0}));
    const byName = new Map(nodes.map(t => [normalize(t.name), t]));
    const edges = [];
    for (const [name, from, parent, to, seq] of keys) {
        const source = byName.get(normalize(name));
        const target = byName.get(normalize(parent));
        if (!source || !target) continue;
        const a = source.columns.findIndex(([c]) => normalize(c) === normalize(from));
        // REFERENCES parent without column names follows the parent's PK order.
        const b = target.columns.findIndex(([c, , pk]) => to == null ? pk === seq + 1 : normalize(c) === normalize(to));
        if (a >= 0 && b >= 0) edges.push({source, target, a, b});
    }

    // Place referencing tables to the right. Bound depth for cyclic references.
    for (let pass = 0; pass < Math.min(nodes.length, 6); pass++) {
        for (const {source, target} of edges) {
            if (source !== target && target.depth >= source.depth && target.depth < 5) source.depth = target.depth + 1;
        }
    }
    const groups = new Map();
    for (const node of nodes) {
        const depth = edges.length ? node.depth : nodes.indexOf(node) % Math.ceil(Math.sqrt(nodes.length));
        if (!groups.has(depth)) groups.set(depth, []);
        groups.get(depth).push(node);
    }
    const columns = [...groups.keys()].sort((a, b) => a - b).map(d => groups.get(d));
    const heights = columns.map(col => col.reduce((sum, t) => sum + t.height + 54, -54));
    const height = Math.max(0, ...heights);
    columns.forEach((col, i) => {
        let y = padding + (height - heights[i]) / 2;
        for (const t of col) {
            t.x = padding + i * (width + gap);
            t.y = y;
            y += t.height + 54;
        }
    });
    return {nodes, edges, w: padding * 2 + columns.length * (width + gap) - gap, h: height + padding * 2};
}

function Relation({edge, position}) {
    const {source, target, a, b} = edge;
    const start = position(source), end = position(target);
    const right = start.x <= end.x;
    const same = Math.abs(start.x - end.x) < width;
    const x = start.x + (right || same ? width : 0);
    const u = end.x + (!right || same ? width : 0);
    const y = start.y + header + row * (a + .5);
    const v = end.y + header + row * (b + .5);
    const mid = same ? Math.max(x, u) + 43 : (x + u) / 2;
    const color = "var(--blue)";
    return <g stroke={color} strokeWidth="1.8" fill="none">
        <title>{source.name}.{source.columns[a][0]} → {target.name}.{target.columns[b][0]}</title>
        <path d={`M ${x} ${y} C ${mid} ${y}, ${mid} ${v}, ${u} ${v}`}/>
        <circle cx={x} cy={y} r="4" fill="var(--paper)"/>
        <circle cx={u} cy={v} r="4" fill={color}/>
    </g>;
}

export function SchemaDiagram({tables, keys}) {
    const {nodes, edges, w, h} = useMemo(() => layout(tables, keys), [tables, keys]);
    const [offsets, move] = useState(new Map());
    const [zoom, scale] = useState(1);
    const drag = useRef(null);
    const position = t => offsets.get(t.name) ?? t;
    const canvasWidth = Math.max(w, ...nodes.map(t => position(t).x + width + padding));
    const canvasHeight = Math.max(h, ...nodes.map(t => position(t).y + t.height + padding));
    if (!nodes.length) return <div className="pg-empty"><TableChartOutlined/>Chưa có bảng. Mở Query và chạy CREATE TABLE để bắt đầu.</div>;

    return <section className="pg-diagram" aria-label="Sơ đồ schema">
        <div className="pg-bar">
            <b>{nodes.length} bảng và view</b> · {edges.length} liên kết
            <span className="pg-spacer"/>
            <button title="Thu nhỏ" disabled={zoom <= .4} onClick={() => scale(z => Math.max(.4, z - .15))}><Remove fontSize="small"/></button>
            {Math.round(zoom * 100)}%
            <button title="Phóng to" disabled={zoom >= 2} onClick={() => scale(z => Math.min(2, z + .15))}><Add fontSize="small"/></button>
            <button title="Đặt lại bố cục" onClick={() => {
                move(new Map());
                scale(1);
            }}><RestartAlt fontSize="small"/></button>
        </div>
        <div className="pg-map-scroll">
            <div style={{width: canvasWidth * zoom, height: canvasHeight * zoom, margin: "auto", flex: "none", overflow: "hidden"}}>
                <div className="pg-map" style={{width: canvasWidth, height: canvasHeight, transform: "scale(" + zoom + ")"}}>
                    <svg width={canvasWidth} height={canvasHeight}>
                        {edges.map((edge, i) => <Relation key={i} edge={edge} position={position}/>)}
                    </svg>
                    {nodes.map(t => <article key={t.name} style={{left: position(t).x, top: position(t).y, width}}>
                        <div className="pg-map-head" style={{height: header}} onPointerDown={e => {
                            e.currentTarget.setPointerCapture(e.pointerId);
                            drag.current = {x: e.clientX, y: e.clientY, start: position(t)};
                        }} onPointerMove={e => {
                            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
                            const {start, x, y} = drag.current;
                            move(prev => new Map(prev).set(t.name, {
                                x: Math.max(10, start.x + (e.clientX - x) / zoom),
                                y: Math.max(10, start.y + (e.clientY - y) / zoom)
                            }));
                        }}>
                            {t.kind === "view" ? <VisibilityOutlined fontSize="small"/> : <TableChartOutlined fontSize="small"/>}
                            <b title={t.name}>{t.name}</b>
                        </div>
                        {t.columns.map(([name, type, pk], i) => {
                            const refs = edges.filter(e => e.source === t && e.a === i);
                            const targets = refs.map(e => e.target.name + "." + e.target.columns[e.b][0]);
                            return <div key={name} className="pg-map-field" style={{height: row}}
                                title={[name, type, ...targets].filter(Boolean).join(" · ")}>
                                {pk > 0 && <KeyIcon sx={{color:"#d99415", fontSize:16}}/>}
                                {refs.length > 0 && <LinkOutlined sx={{color:"var(--blue)", fontSize:17}}/>}
                                <b>{name}</b><small>{type}</small>
                            </div>;
                        })}
                    </article>)}
                </div>
            </div>
        </div>
        <div className="pg-bar pg-map-key"><KeyIcon sx={{color:"#d99415",fontSize:16}}/> Khóa chính
            <LinkOutlined sx={{color:"var(--blue)",fontSize:17}}/> Khóa ngoại
        </div>
    </section>;
}
