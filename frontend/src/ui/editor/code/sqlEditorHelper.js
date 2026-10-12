export const SQL_KEYWORDS = [
    "SELECT", "FROM", "WHERE", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET",
    "JOIN", "INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN", "CROSS JOIN", "ON", "AS",
    "DISTINCT", "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM",
    "CREATE TABLE", "DROP TABLE", "ALTER TABLE", "ADD CONSTRAINT", "PRIMARY KEY",
    "FOREIGN KEY", "REFERENCES", "CHECK", "UNIQUE", "NOT NULL", "DEFAULT",
    "AUTO_INCREMENT", "INDEX", "AND", "OR", "IN", "BETWEEN", "LIKE", "IS NULL", "IS NOT NULL",
    "EXISTS", "UNION ALL", "UNION", "CASE", "WHEN", "THEN", "ELSE", "END",
    "COUNT", "SUM", "AVG", "MIN", "MAX", "COALESCE", "CAST", "CONVERT", "IFNULL",
    "DATE", "NOW", "CURDATE", "TRIM", "UPPER", "LOWER", "SUBSTRING", "CONCAT"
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
        const transformedCode = codeBody.replace(/\b([a-zA-Z_]+)\b/g, (w) => {
            const upper = w.toUpperCase();
            return SQL_KEYWORD_SET.has(upper) ? upper : w;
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
    const lastWordMatch = textBeforeCursor.match(/([a-zA-Z_]+)\s*$/);

    if (!lastWordMatch) return;

    const word = lastWordMatch[1];
    const upper = word.toUpperCase();

    if (SQL_KEYWORD_SET.has(upper) && word !== upper) {
        const wordEndCol = position.column - (lastWordMatch[0].length - word.length);
        const wordStartCol = wordEndCol - word.length;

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
