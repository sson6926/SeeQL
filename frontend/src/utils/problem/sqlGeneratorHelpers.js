export const SQL_DATA_TYPES = [
    {value: "INT", label: "INT (Số nguyên 4 bytes)"},
    {value: "BIGINT", label: "BIGINT (Số nguyên lớn 8 bytes)"},
    {value: "VARCHAR(255)", label: "VARCHAR(255) (Chuỗi ký tự)"},
    {value: "VARCHAR(100)", label: "VARCHAR(100) (Chuỗi ký tự ngắn)"},
    {value: "TEXT", label: "TEXT (Văn bản dài)"},
    {value: "DECIMAL(10,2)", label: "DECIMAL(10,2) (Số thập phân, tiền tệ)"},
    {value: "FLOAT", label: "FLOAT (Số thực)"},
    {value: "BOOLEAN", label: "BOOLEAN (Đúng hoặc Sai)"},
    {value: "DATETIME", label: "DATETIME (Ngày và giờ)"},
    {value: "DATE", label: "DATE (Ngày tháng)"}
];

export const generateTableSql = (tables = [], dialect = "MYSQL") => {
    if (!Array.isArray(tables) || tables.length === 0) return "";

    const isMssql = dialect === "MSSQL";

    const statements = tables.map((table) => {
        const rawName = (table.name || "MyTable").trim();
        const tableName = isMssql ? `[${rawName}]` : `\`${rawName}\``;
        const columns = Array.isArray(table.columns) && table.columns.length > 0
            ? table.columns
            : [{name: "id", type: "INT", isPrimaryKey: true, isNotNull: true, isAutoIncrement: true}];

        const colDefs = columns.map((col) => {
            const rawColName = (col.name || "column").trim();
            const colName = isMssql ? `[${rawColName}]` : `\`${rawColName}\``;
            let type = (col.type || "VARCHAR(255)").toUpperCase().trim();

            if (isMssql) {
                if (type === "BOOLEAN") type = "BIT";
                else if (type === "TEXT") type = "NVARCHAR(MAX)";
                else if (type.startsWith("VARCHAR")) type = type.replace("VARCHAR", "NVARCHAR");
                else if (type === "DATETIME") type = "DATETIME2";
            } else {
                if (type === "BOOLEAN") type = "TINYINT(1)";
                else if (type.includes("NVARCHAR(MAX)")) type = "TEXT";
                else if (type.startsWith("NVARCHAR")) type = type.replace("NVARCHAR", "VARCHAR");
            }

            const parts = [colName, type];

            if (col.isPrimaryKey) {
                if (col.isAutoIncrement) {
                    if (isMssql) {
                        parts.push("IDENTITY(1,1)");
                    } else {
                        parts.push("AUTO_INCREMENT");
                    }
                }
                parts.push("PRIMARY KEY");
            } else {
                if (col.isNotNull) {
                    parts.push("NOT NULL");
                }
            }

            return `    ${parts.join(" ")}`;
        });

        const body = colDefs.join(",\n");
        if (isMssql) {
            return `IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = '${rawName}')\nCREATE TABLE ${tableName} (\n${body}\n);`;
        }
        return `CREATE TABLE IF NOT EXISTS ${tableName} (\n${body}\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`;
    });

    return statements.join("\n\n");
};

export const convertTestCaseSql = (sourceSql = "", targetDialect = "MSSQL", tableNames = []) => {
    if (!sourceSql || !sourceSql.trim()) return "";
    let sql = sourceSql.trim();

    if (targetDialect === "MSSQL") {
        sql = sql.replace(/SET\s+IDENTITY_INSERT\s+[^;]+;\s*/gi, "");
        sql = sql.replace(/`([^`]+)`/g, "[$1]");
        sql = sql.replace(/\bTRUE\b/gi, "1").replace(/\bFALSE\b/gi, "0");

        const identityTables = new Set();
        if (Array.isArray(tableNames)) {
            tableNames.forEach((t) => {
                if (typeof t === "object" && t?.name) {
                    const hasAutoInc = Array.isArray(t.columns) && t.columns.some((c) => Boolean(c.isAutoIncrement));
                    if (hasAutoInc) {
                        identityTables.add(t.name.trim());
                    }
                }
            });
        }

        if (identityTables.size === 0) {
            return sql.trim();
        }

        const lines = sql.split(/\r?\n/);
        const processed = [];

        for (const t of identityTables) {
            if (t && new RegExp(`INSERT\\s+INTO\\s+[\\[]?${t}[\\]]?`, "i").test(sql)) {
                processed.push(`SET IDENTITY_INSERT [${t}] ON;`);
            }
        }

        processed.push(...lines);

        for (const t of identityTables) {
            if (t && new RegExp(`INSERT\\s+INTO\\s+[\\[]?${t}[\\]]?`, "i").test(sql)) {
                processed.push(`SET IDENTITY_INSERT [${t}] OFF;`);
            }
        }

        return processed.join("\n").trim();
    }

    let mysqlSql = sql.replace(/SET\s+IDENTITY_INSERT\s+[^;]+;\s*/gi, "");
    mysqlSql = mysqlSql.replace(/\[([^\]]+)\]/g, "`$1`");
    mysqlSql = mysqlSql.replace(/N'([^']*)'/g, "'$1'");
    return mysqlSql.trim();
};

export const parseTablesFromSql = (sql = "") => {
    if (!sql || typeof sql !== "string") return [];

    const cleanSql = sql
        .replace(/--.*$/gm, "")
        .replace(/\/\*[\s\S]*?\*\//g, "");

    const tables = [];
    const createTableRegex = /CREATE\s+TABLE(?:\s+IF\s+NOT\s+EXISTS)?\s+([`[\]\w]+)\s*\(/gi;
    let match;

    while ((match = createTableRegex.exec(cleanSql)) !== null) {
        const rawTableName = match[1].replace(/[`[\]]/g, "").trim();
        const startParenIndex = match.index + match[0].length - 1;

        let depth = 1;
        let endParenIndex = -1;
        for (let i = startParenIndex + 1; i < cleanSql.length; i++) {
            const char = cleanSql[i];
            if (char === "(") depth++;
            else if (char === ")") {
                depth--;
                if (depth === 0) {
                    endParenIndex = i;
                    break;
                }
            }
        }

        if (endParenIndex === -1) break;

        const body = cleanSql.slice(startParenIndex + 1, endParenIndex).trim();

        const items = [];
        let currentItem = "";
        let itemDepth = 0;
        for (let i = 0; i < body.length; i++) {
            const char = body[i];
            if (char === "(") {
                itemDepth++;
                currentItem += char;
            } else if (char === ")") {
                itemDepth--;
                currentItem += char;
            } else if (char === "," && itemDepth === 0) {
                if (currentItem.trim()) items.push(currentItem.trim());
                currentItem = "";
            } else {
                currentItem += char;
            }
        }
        if (currentItem.trim()) items.push(currentItem.trim());

        const columns = [];
        const tablePrimaryKeys = new Set();

        for (const item of items) {
            const cleanItem = item.replace(/\s+/g, " ").trim();
            if (!cleanItem) continue;

            const pkMatch = cleanItem.match(/(?:CONSTRAINT\s+[`[\]\w]+\s+)?PRIMARY\s+KEY\s*\(([^)]+)\)/i);
            if (pkMatch) {
                const cols = pkMatch[1].split(",").map((c) => c.replace(/[`[\]]/g, "").trim());
                cols.forEach((c) => tablePrimaryKeys.add(c));
                continue;
            }

            if (/^(?:CONSTRAINT|KEY|UNIQUE\s+KEY|FOREIGN\s+KEY|INDEX)\b/i.test(cleanItem)) {
                continue;
            }

            const colParts = cleanItem.split(" ");
            if (colParts.length < 2) continue;

            const rawColName = colParts[0].replace(/[`[\]]/g, "").trim();
            if (!rawColName) continue;

            const upperRemaining = colParts.slice(1).join(" ").trim().toUpperCase();

            const isPrimaryKeyInline = /\bPRIMARY\s+KEY\b/i.test(upperRemaining);
            const isAutoIncrement = /\b(AUTO_INCREMENT|IDENTITY)\b/i.test(upperRemaining);
            const isNotNull = /\bNOT\s+NULL\b/i.test(upperRemaining);

            let detectedType = "VARCHAR(255)";
            if (/\bBIGINT\b/i.test(upperRemaining)) detectedType = "BIGINT";
            else if (/\bINT(EGER)?\b/i.test(upperRemaining)) detectedType = "INT";
            else if (/\b(BOOLEAN|BIT|TINYINT)\b/i.test(upperRemaining)) detectedType = "BOOLEAN";
            else if (/\b(TEXT|LONGTEXT|MEDIUMTEXT|NVARCHAR\(MAX\))\b/i.test(upperRemaining)) detectedType = "TEXT";
            else if (/\b(DECIMAL|NUMERIC|MONEY)\b/i.test(upperRemaining)) detectedType = "DECIMAL(10,2)";
            else if (/\b(FLOAT|DOUBLE|REAL)\b/i.test(upperRemaining)) detectedType = "FLOAT";
            else if (/\b(DATETIME|DATETIME2|TIMESTAMP)\b/i.test(upperRemaining)) detectedType = "DATETIME";
            else if (/\bDATE\b/i.test(upperRemaining)) detectedType = "DATE";
            else if (/\b(VARCHAR|NVARCHAR|CHAR)\s*\(\s*100\s*\)/i.test(upperRemaining)) detectedType = "VARCHAR(100)";
            else if (/\b(VARCHAR|NVARCHAR|CHAR)\b/i.test(upperRemaining)) detectedType = "VARCHAR(255)";

            columns.push({
                name: rawColName,
                type: detectedType,
                isPrimaryKey: isPrimaryKeyInline,
                isAutoIncrement,
                isNotNull
            });
        }

        if (tablePrimaryKeys.size > 0) {
            columns.forEach((col) => {
                if (tablePrimaryKeys.has(col.name)) {
                    col.isPrimaryKey = true;
                }
            });
        }

        if (columns.length > 0) {
            tables.push({
                name: rawTableName,
                columns
            });
        }
    }

    return tables;
};
