import dagre from "@dagrejs/dagre";

export const CARD_WIDTH = 260;
export const HEADER_HEIGHT = 40;
export const ROW_HEIGHT = 32;

export const EDGE_STYLE_OPTIONS = [
    {value: "smoothstep", label: "Smooth Step", hint: "Vuông góc, bo tròn"},
    {value: "default", label: "Bezier", hint: "Đường cong mềm"},
    {value: "step", label: "Step", hint: "Vuông góc 90°"},
    {value: "straight", label: "Straight", hint: "Đường thẳng"}
];

const normalizeName = (name) => name.replace(/[A-Z]/g, (letter) => letter.toLowerCase());

export const getTableHeight = (table) => (
    HEADER_HEIGHT + Math.max(1, table.columns.length) * ROW_HEIGHT + 2
);

export const buildSchemaSignature = (tables, keys) => {
    const tablePart = tables
        .map((table) => `${table.name}:${table.kind}:${table.columns.map(([c, t, pk]) => `${c}|${t}|${pk}`).join(",")}`)
        .join(";");
    const keyPart = keys
        .map(([name, from, parent, to, seq]) => `${name}.${from}->${parent}.${to ?? ""}:${seq}`)
        .join(";");
    return `${tablePart}#${keyPart}`;
};

export const parseSchemaRelations = (tables, keys) => {
    const byName = new Map(tables.map((table) => [normalizeName(table.name), table]));
    const relations = [];
    const tableMeta = new Map(
        tables.map((table) => [
            table.name,
            {
                outgoingCols: new Map(),
                incomingCols: new Set(),
                neighbors: new Set()
            }
        ])
    );

    keys.forEach(([name, from, parent, to, seq], idx) => {
        const source = byName.get(normalizeName(name));
        const target = byName.get(normalizeName(parent));
        if (!source || !target) return;

        const sourceColIdx = source.columns.findIndex(([col]) => normalizeName(col) === normalizeName(from));
        const targetColIdx = target.columns.findIndex(([col, , pk]) => (
            to == null ? pk === seq + 1 : normalizeName(col) === normalizeName(to)
        ));
        if (sourceColIdx < 0 || targetColIdx < 0) return;

        const sourceCol = source.columns[sourceColIdx][0];
        const targetCol = target.columns[targetColIdx][0];

        relations.push({
            id: `${source.name}.${sourceCol}->${target.name}.${targetCol}-${idx}`,
            sourceTable: source.name,
            sourceCol,
            sourceColIdx,
            targetTable: target.name,
            targetCol,
            targetColIdx
        });

        const sourceMeta = tableMeta.get(source.name);
        const targetMeta = tableMeta.get(target.name);
        if (!sourceMeta.outgoingCols.has(sourceColIdx)) {
            sourceMeta.outgoingCols.set(sourceColIdx, []);
        }
        sourceMeta.outgoingCols.get(sourceColIdx).push(`${target.name}.${targetCol}`);
        targetMeta.incomingCols.add(targetColIdx);

        sourceMeta.neighbors.add(target.name);
        targetMeta.neighbors.add(source.name);
    });

    return {relations, tableMeta};
};

export const computeDagrePositions = (tables, relations, direction = "LR") => {
    const graph = new dagre.graphlib.Graph({compound: false});
    graph.setDefaultEdgeLabel(() => ({}));
    graph.setGraph({
        rankdir: direction,
        nodesep: direction === "LR" ? 48 : 64,
        ranksep: direction === "LR" ? 130 : 96,
        marginx: 36,
        marginy: 36,
        align: "UL"
    });

    const heights = new Map();
    for (const table of tables) {
        const height = getTableHeight(table);
        heights.set(table.name, height);
        graph.setNode(table.name, {width: CARD_WIDTH, height});
    }

    const seenEdges = new Set();
    for (const rel of relations) {
        if (rel.sourceTable === rel.targetTable) continue;
        const pairKey = `${rel.targetTable}=>${rel.sourceTable}`;
        if (seenEdges.has(pairKey)) continue;
        seenEdges.add(pairKey);
        graph.setEdge(rel.targetTable, rel.sourceTable);
    }

    dagre.layout(graph);

    const positions = new Map();
    for (const table of tables) {
        const layoutNode = graph.node(table.name);
        const height = heights.get(table.name);
        positions.set(table.name, {
            x: Math.round((layoutNode?.x ?? CARD_WIDTH / 2) - CARD_WIDTH / 2),
            y: Math.round((layoutNode?.y ?? height / 2) - height / 2)
        });
    }

    return positions;
};

export const pickRelationHandles = (sourcePos, targetPos, rel) => {
    if (rel.sourceTable === rel.targetTable) {
        return {
            sourceHandle: `s-r-${rel.sourceColIdx}`,
            targetHandle: `t-r-${rel.targetColIdx}`
        };
    }

    if (sourcePos.x + CARD_WIDTH + 20 < targetPos.x) {
        return {
            sourceHandle: `s-r-${rel.sourceColIdx}`,
            targetHandle: `t-l-${rel.targetColIdx}`
        };
    }

    if (targetPos.x + CARD_WIDTH + 20 < sourcePos.x) {
        return {
            sourceHandle: `s-l-${rel.sourceColIdx}`,
            targetHandle: `t-r-${rel.targetColIdx}`
        };
    }

    return {
        sourceHandle: `s-r-${rel.sourceColIdx}`,
        targetHandle: `t-r-${rel.targetColIdx}`
    };
};
