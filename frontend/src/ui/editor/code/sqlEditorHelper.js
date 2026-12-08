export const SQL_KEYWORDS = [
    "SELECT", "FROM", "WHERE", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET",
    "FETCH NEXT", "ROWS ONLY", "TOP", "PERCENT", "WITH TIES", "DISTINCT", "ALL",
    "JOIN", "INNER JOIN", "LEFT JOIN", "LEFT OUTER JOIN", "RIGHT JOIN", "RIGHT OUTER JOIN",
    "FULL JOIN", "FULL OUTER JOIN", "CROSS JOIN", "CROSS APPLY", "OUTER APPLY", "ON", "AS",
    "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM", "TRUNCATE TABLE",
    "MERGE", "INTO", "USING", "WHEN MATCHED", "WHEN NOT MATCHED", "OUTPUT", "INSERTED", "DELETED",
    "CREATE TABLE", "DROP TABLE", "ALTER TABLE", "ADD", "ALTER COLUMN", "DROP COLUMN",
    "ADD CONSTRAINT", "PRIMARY KEY", "FOREIGN KEY", "REFERENCES", "CHECK", "UNIQUE",
    "NOT NULL", "NULL", "DEFAULT", "AUTO_INCREMENT", "IDENTITY", "SET IDENTITY_INSERT",
    "CLUSTERED", "NONCLUSTERED", "INDEX", "CREATE INDEX", "DROP INDEX", "VIEW", "CREATE VIEW",
    "WITH", "RECURSIVE", "OVER", "PARTITION BY", "ROWS", "RANGE",
    "UNBOUNDED PRECEDING", "CURRENT ROW", "UNBOUNDED FOLLOWING", "PRECEDING", "FOLLOWING",
    "WITHIN GROUP", "PIVOT", "UNPIVOT", "FOR", "ASC", "DESC",
    "AND", "OR", "NOT", "IN", "BETWEEN", "LIKE", "IS NULL", "IS NOT NULL", "EXISTS",
    "UNION ALL", "UNION", "INTERSECT", "EXCEPT", "CASE", "WHEN", "THEN", "ELSE", "END",
    "COUNT", "SUM", "AVG", "MIN", "MAX", "ROW_NUMBER", "RANK", "DENSE_RANK", "NTILE",
    "LAG", "LEAD", "FIRST_VALUE", "LAST_VALUE", "CUME_DIST", "PERCENT_RANK",
    "PERCENTILE_CONT", "PERCENTILE_DISC", "STDEV", "STDEVP", "VAR", "VARP",
    "COALESCE", "ISNULL", "IFNULL", "NULLIF", "IIF", "CHOOSE",
    "CAST", "CONVERT", "TRY_CAST", "TRY_CONVERT", "PARSE", "TRY_PARSE", "FORMAT", "STR",
    "GETDATE", "GETUTCDATE", "SYSDATETIME", "CURRENT_TIMESTAMP", "CURRENT_DATE", "NOW", "CURDATE",
    "DATEADD", "DATEDIFF", "DATEDIFF_BIG", "DATEPART", "DATENAME", "EOMONTH", "DATEFROMPARTS",
    "YEAR", "MONTH", "DAY", "HOUR", "MINUTE", "SECOND", "QUARTER", "WEEK", "WEEKDAY",
    "LEN", "LENGTH", "CHAR_LENGTH", "DATALENGTH", "CHARINDEX", "PATINDEX", "LOCATE", "INSTR",
    "LEFT", "RIGHT", "SUBSTRING", "SUBSTR", "STUFF", "REPLACE", "TRANSLATE", "REPLICATE", "REVERSE",
    "LTRIM", "RTRIM", "TRIM", "UPPER", "LOWER", "CONCAT", "CONCAT_WS",
    "STRING_AGG", "GROUP_CONCAT", "STRING_SPLIT", "QUOTENAME", "SPACE", "CHAR", "NCHAR", "ASCII", "UNICODE",
    "ROUND", "CEILING", "CEIL", "FLOOR", "ABS", "POWER", "SQRT", "EXP", "LOG", "LOG10", "SIGN", "RAND", "MOD",
    "INT", "INTEGER", "BIGINT", "SMALLINT", "TINYINT", "BIT", "BOOLEAN",
    "DECIMAL", "NUMERIC", "FLOAT", "REAL", "DOUBLE", "MONEY", "SMALLMONEY",
    "VARCHAR", "NVARCHAR", "TEXT", "NTEXT", "BINARY", "VARBINARY",
    "DATE", "DATETIME", "DATETIME2", "SMALLDATETIME", "DATETIMEOFFSET", "TIME", "TIMESTAMP",
    "UNIQUEIDENTIFIER", "XML", "JSON", "NEWID", "SCOPE_IDENTITY",
    "DECLARE", "BEGIN", "IF", "WHILE", "BREAK", "CONTINUE", "RETURN", "GOTO",
    "BEGIN TRY", "END TRY", "BEGIN CATCH", "END CATCH", "THROW", "RAISERROR",
    "EXEC", "EXECUTE", "PROCEDURE", "PROC", "FUNCTION", "RETURNS", "TABLE", "TRIGGER",
    "TRANSACTION", "TRAN", "COMMIT", "ROLLBACK", "SAVE",
    "SET NOCOUNT ON", "SET NOCOUNT OFF", "GO", "NOLOCK", "ROWLOCK", "UPDLOCK"
];

export const SQL_KEYWORD_SET = new Set(
    SQL_KEYWORDS.flatMap((k) => k.split(" "))
);

export const isCursorInsideSqlBlock = (model, position) => {
    if (!model || !position) return false;
    const fullContent = model.getValue();
    const cursorOffset = model.getOffsetAt(position);

    const codeBlockRegex = /```\s*([\s\S]*?)```/gi;
    let match;

    while ((match = codeBlockRegex.exec(fullContent)) !== null) {
        const startIdx = match.index;
        const endIdx = startIdx + match[0].length;
        if (cursorOffset >= startIdx && cursorOffset <= endIdx) {
            return true;
        }
    }

    return false;
};

export const uppercaseSqlInMarkdown = (text) => {
    if (!text) return text;
    return text.replace(/(```sql\s*)([\s\S]*?)(```)/gi, (match, openTag, codeBody, closeTag) => {
        const transformedCode = codeBody.replace(/(\[[^\]]*\]|'[^']*'|"[^"]*"|`[^`]*`)|\b([a-zA-Z_][a-zA-Z0-9_]*)\b/g, (full, quoted, word) => {
            if (quoted) return quoted;
            const upper = word.toUpperCase();
            return SQL_KEYWORD_SET.has(upper) ? upper : word;
        });
        return `${openTag}${transformedCode}${closeTag}`;
    });
};

export const autoUppercaseSqlKeywords = (editor, monaco, isSqlLanguage = false) => {
    if (!editor) return;
    const model = editor.getModel();
    if (!model) return;

    const position = editor.getPosition();
    if (!position) return;

    if (!isSqlLanguage && !isCursorInsideSqlBlock(model, position)) return;

    const lineContent = model.getLineContent(position.lineNumber);
    const textBeforeCursor = lineContent.substring(0, position.column - 1);
    const lastWordMatch = textBeforeCursor.match(/(?:^|[^a-zA-Z0-9_\[@])([a-zA-Z_][a-zA-Z0-9_]*)[\s(,;)]*$/);

    if (!lastWordMatch) return;

    const word = lastWordMatch[1];
    const upper = word.toUpperCase();

    if (SQL_KEYWORD_SET.has(upper) && word !== upper) {
        const matchEndOffset = textBeforeCursor.lastIndexOf(word);
        if (matchEndOffset === -1) return;

        const wordStartCol = matchEndOffset + 1;
        const wordEndCol = wordStartCol + word.length;

        const range = new monaco.Range(
            position.lineNumber,
            wordStartCol,
            position.lineNumber,
            wordEndCol
        );

        const currentPos = editor.getPosition();
        editor.executeEdits("auto-uppercase", [
            {
                range,
                text: upper,
                forceMoveMarkers: true
            }
        ]);
        if (currentPos) {
            editor.setPosition(currentPos);
        }
    }
};

export const getSqlKeywordSuggestions = (range) => {
    return SQL_KEYWORDS.map((kw) => ({
        label: kw,
        kind: 14,
        insertText: kw,
        documentation: `Từ khóa SQL: ${kw}`,
        range
    }));
};

export const EDITOR_MARKER_OWNER = "seeql-ai";

export const EDITOR_MARKER_SEVERITY = {
    error: "Error",
    warning: "Warning",
    info: "Info"
};

export const toMonacoMarkers = (markers, monaco) => markers.map((marker) => ({
    startLineNumber: marker.line,
    endLineNumber: marker.line,
    startColumn: marker.startColumn,
    endColumn: marker.endColumn,
    message: marker.message,
    severity: monaco.MarkerSeverity[EDITOR_MARKER_SEVERITY[marker.severity]]
}));