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
            : [{name: "id", type: "INT", isPrimaryKey: true, isNotNull: true, isAutoIncrement: false}];

        const pkCols = columns.filter((col) => Boolean(col.isPrimaryKey));
        const isCompositePk = pkCols.length > 1;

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

            if (col.isPrimaryKey && !isCompositePk) {
                if (col.isAutoIncrement) {
                    if (isMssql) {
                        parts.push("IDENTITY(1,1)");
                    } else {
                        parts.push("AUTO_INCREMENT");
                    }
                }
                parts.push("PRIMARY KEY");
            } else if (col.isPrimaryKey && isCompositePk) {
                parts.push("NOT NULL");
            } else {
                if (col.isNotNull) {
                    parts.push("NOT NULL");
                }
            }

            return `    ${parts.join(" ")}`;
        });

        if (isCompositePk) {
            const pkColNames = pkCols
                .map((c) => {
                    const name = (c.name || "column").trim();
                    return isMssql ? `[${name}]` : `\`${name}\``;
                })
                .join(", ");
            colDefs.push(`    PRIMARY KEY (${pkColNames})`);
        }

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

export const convertSchemaSql = (sourceSql = "", targetDialect = "MSSQL") => {
    if (!sourceSql || !sourceSql.trim()) return "";
    const parsedTables = parseTablesFromSql(sourceSql);
    if (Array.isArray(parsedTables) && parsedTables.length > 0) {
        return generateTableSql(parsedTables, targetDialect);
    }

    const sql = sourceSql.trim();
    if (targetDialect === "MSSQL") {
        return sql
            .replace(/`([^`]+)`/g, "[$1]")
            .replace(/\bAUTO_INCREMENT\b/gi, "IDENTITY(1,1)")
            .replace(/\bTINYINT\s*\(\s*1\s*\)/gi, "BIT")
            .replace(/\bBOOLEAN\b/gi, "BIT")
            .replace(/\bDATETIME\b/gi, "DATETIME2")
            .replace(/\bVARCHAR\b/gi, "NVARCHAR")
            .replace(/\)\s*ENGINE\s*=[^;]+;/gi, ");");
    }

    return sql
        .replace(/IF\s+NOT\s+EXISTS\s*\([^)]+\)\s*/gi, "")
        .replace(/\[([^\]]+)\]/g, "`$1`")
        .replace(/\bIDENTITY\s*\(\s*\d+\s*,\s*\d+\s*\)/gi, "AUTO_INCREMENT")
        .replace(/\bNVARCHAR\s*\(\s*MAX\s*\)/gi, "TEXT")
        .replace(/\bNVARCHAR\b/gi, "VARCHAR")
        .replace(/\bDATETIME2\b/gi, "DATETIME")
        .replace(/\bBIT\b/gi, "TINYINT(1)");
};

export const convertQuerySql = (sourceSql = "", targetDialect = "MSSQL") => {
    if (!sourceSql || !sourceSql.trim()) return "";
    let sql = sourceSql.trim();

    if (targetDialect === "MSSQL") {
        sql = sql.replace(/`([^`]+)`/g, "[$1]");
        sql = sql.replace(/\bIFNULL\s*\(/gi, "ISNULL(");
        sql = sql.replace(/\bNOW\s*\(\s*\)/gi, "GETDATE()");
        sql = sql.replace(/\bCURDATE\s*\(\s*\)/gi, "CAST(GETDATE() AS DATE)");
        sql = sql.replace(/\bCHAR_LENGTH\s*\(/gi, "LEN(");
        sql = sql.replace(/\bLENGTH\s*\(/gi, "LEN(");
        sql = sql.replace(/\bCEIL\s*\(/gi, "CEILING(");
        sql = sql.replace(/\bSUBSTR\s*\(/gi, "SUBSTRING(");

        const limitMatch = sql.match(/\bLIMIT\s+(\d+)\s*(;?\s*)$/i);
        if (limitMatch && !/\bOFFSET\b/i.test(sql) && !/\bSELECT\s+(?:DISTINCT\s+)?TOP\b/i.test(sql)) {
            const limitCount = limitMatch[1];
            const trailingSemi = limitMatch[2] || "";
            sql = sql.replace(/\bLIMIT\s+\d+\s*;?\s*$/i, trailingSemi);
            if (/^\s*SELECT\s+DISTINCT\b/i.test(sql)) {
                sql = sql.replace(/^(\s*SELECT\s+DISTINCT)\b/i, `$1 TOP ${limitCount}`);
            } else {
                sql = sql.replace(/^(\s*SELECT)\b/i, `$1 TOP ${limitCount}`);
            }
        }
        return sql.trim();
    }

    sql = sql.replace(/\[([^\]]+)\]/g, "`$1`");
    sql = sql.replace(/\bISNULL\s*\(/gi, "IFNULL(");
    sql = sql.replace(/\bGETDATE\s*\(\s*\)/gi, "NOW()");
    sql = sql.replace(/\bLEN\s*\(/gi, "CHAR_LENGTH(");

    const topMatch = sql.match(/^(\s*SELECT(?:\s+DISTINCT)?)\s+TOP\s+\(?(\d+)\)?\b/i);
    if (topMatch && !/\bLIMIT\s+\d+/i.test(sql)) {
        const topCount = topMatch[2];
        sql = sql.replace(/^(\s*SELECT(?:\s+DISTINCT)?)\s+TOP\s+\(?\d+\)?\b/i, "$1");
        const hasSemi = /;\s*$/.test(sql);
        sql = sql.replace(/;\s*$/, "").trim();
        sql = `${sql}\nLIMIT ${topCount}${hasSemi ? ";" : ""}`;
    }
    return sql.trim();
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

const formatSqlInsertValue = (rawValue, colType = "VARCHAR(255)", isMssql = false) => {
    if (rawValue === null || rawValue === undefined) return "NULL";
    const str = String(rawValue).trim();
    if (str === "" || str.toUpperCase() === "NULL") return "NULL";

    const upperType = (colType || "VARCHAR(255)").toUpperCase();
    const isNumeric = /\b(INT|BIGINT|SMALLINT|TINYINT|DECIMAL|NUMERIC|FLOAT|DOUBLE|REAL|MONEY)\b/.test(upperType);
    const isBoolean = /\b(BOOLEAN|BIT)\b/.test(upperType);

    if (isBoolean) {
        const lower = str.toLowerCase();
        if (lower === "true" || lower === "1") return isMssql ? "1" : "TRUE";
        if (lower === "false" || lower === "0") return isMssql ? "0" : "FALSE";
    }

    if (isNumeric && /^-?\d+(\.\d+)?$/.test(str)) {
        return str;
    }

    const escaped = str.replace(/'/g, "''");
    return `'${escaped}'`;
};

export const generateInsertSqlFromTableRows = (tablesWithRows = [], dialect = "MYSQL") => {
    if (!Array.isArray(tablesWithRows) || tablesWithRows.length === 0) return "";
    const isMssql = dialect === "MSSQL";
    const statements = [];

    tablesWithRows.forEach((table) => {
        const rawTableName = (table.name || "").trim();
        if (!rawTableName) return;

        const columns = Array.isArray(table.columns) ? table.columns : [];
        const rows = Array.isArray(table.rows) ? table.rows : [];
        if (columns.length === 0 || rows.length === 0) return;

        const validRows = rows.filter((row) =>
            columns.some((col) => {
                const val = row?.[col.name];
                return val !== undefined && val !== null && String(val).trim() !== "";
            })
        );
        if (validRows.length === 0) return;

        const tableName = isMssql ? `[${rawTableName}]` : `\`${rawTableName}\``;
        const colList = columns
            .map((col) => (isMssql ? `[${col.name}]` : `\`${col.name}\``))
            .join(", ");

        const hasIdentity = isMssql && columns.some((c) => Boolean(c.isAutoIncrement));
        if (hasIdentity) {
            statements.push(`SET IDENTITY_INSERT ${tableName} ON;`);
        }

        validRows.forEach((row) => {
            const valList = columns
                .map((col) => formatSqlInsertValue(row?.[col.name], col.type, isMssql))
                .join(", ");
            statements.push(`INSERT INTO ${tableName} (${colList}) VALUES (${valList});`);
        });

        if (hasIdentity) {
            statements.push(`SET IDENTITY_INSERT ${tableName} OFF;`);
        }
    });

    return statements.join("\n");
};
