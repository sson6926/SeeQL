export const parseSqlInsertToTables = (sqlText) => {
    if (!sqlText || typeof sqlText !== "string") return [];

    const tablesMap = new Map();
    const insertRegex = /INSERT\s+INTO\s+[`"\[]?([a-zA-Z0-9_]+)[`"\]]?\s*(?:\(([^)]+)\))?\s*VALUES\s*([\s\S]+?)(?:;|\r?\n\s*(?=INSERT\s+INTO|SET\s+IDENTITY_INSERT)|$)/gi;
    let match;

    while ((match = insertRegex.exec(sqlText)) !== null) {
        const tableName = match[1];
        const cols = match[2]
            ? match[2].split(",").map((c) => c.trim().replace(/^[`'"\[]+|[`'"\]]+$/g, ""))
            : [];
        const valuesSection = match[3];

        const tupleRegex = /\(([^)]+)\)/g;
        let tupleMatch;

        while ((tupleMatch = tupleRegex.exec(valuesSection)) !== null) {
            const rawTuple = tupleMatch[1];
            const rowValues = [];
            let current = "";
            let inQuote = false;
            let quoteChar = "";

            for (let i = 0; i < rawTuple.length; i++) {
                const char = rawTuple[i];
                if ((char === "'" || char === '"') && (i === 0 || rawTuple[i - 1] !== "\\")) {
                    if (inQuote && char === quoteChar) {
                        inQuote = false;
                        quoteChar = "";
                    } else if (!inQuote) {
                        inQuote = true;
                        quoteChar = char;
                    } else {
                        current += char;
                    }
                } else if (char === "," && !inQuote) {
                    rowValues.push(current.trim().replace(/^['"]|['"]$/g, ""));
                    current = "";
                } else {
                    current += char;
                }
            }
            if (current.trim().length > 0) {
                rowValues.push(current.trim().replace(/^['"]|['"]$/g, ""));
            }

            if (!tablesMap.has(tableName)) {
                tablesMap.set(tableName, {
                    tableName,
                    columns: cols.length ? cols : rowValues.map((_, idx) => `col_${idx + 1}`),
                    rows: []
                });
            }

            const table = tablesMap.get(tableName);
            if (!table.columns.length && cols.length) {
                table.columns = cols;
            }
            table.rows.push(rowValues);
        }
    }

    return Array.from(tablesMap.values());
};
