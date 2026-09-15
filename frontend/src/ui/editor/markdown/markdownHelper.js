const SQL_KEYWORDS = [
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

const SQL_KEYWORD_SET = new Set(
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

        editor.executeEdits("auto-uppercase", [
            {
                range,
                text: upper,
                forceMoveMarkers: true
            }
        ]);
    }
};

export const getSqlKeywordSuggestions = (range, monaco) => {
    return SQL_KEYWORDS.map((kw) => ({
        label: kw,
        kind: 14,
        insertText: kw,
        documentation: `Từ khóa SQL: ${kw}`,
        range
    }));
};

const alignSingleTable = (tableBlock) => {
    const lines = tableBlock.split("\n").filter((l) => l.trim().length > 0);
    if (lines.length === 0) return tableBlock;

    const rows = lines.map((line) => {
        const trimmed = line.trim();
        const noEdge = trimmed.replace(/^\|/, "").replace(/\|$/, "");
        return noEdge.split("|").map((cell) => cell.trim());
    });

    const colCount = Math.max(...rows.map((r) => r.length));
    const colWidths = Array(colCount).fill(0);

    rows.forEach((row, rowIdx) => {
        row.forEach((cell, colIdx) => {
            if (rowIdx !== 1) {
                colWidths[colIdx] = Math.max(colWidths[colIdx], cell.length);
            }
        });
    });

    colWidths.forEach((w, idx) => {
        colWidths[idx] = Math.max(w, 3);
    });

    const formattedLines = rows.map((row, rowIdx) => {
        if (rowIdx === 1) {
            const sepCells = colWidths.map((w) => ":---".padEnd(w, "-"));
            return `| ${sepCells.join(" | ")} |`;
        }
        const cells = colWidths.map((w, colIdx) => {
            const val = row[colIdx] || "";
            return val.padEnd(w, " ");
        });
        return `| ${cells.join(" | ")} |`;
    });

    return formattedLines.join("\n");
};

export const formatMarkdownTable = (rawText) => {
    if (!rawText || !rawText.includes("|")) return rawText;

    const lines = rawText.split("\n");
    const result = [];
    let currentTableLines = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.trim().startsWith("|") && line.trim().endsWith("|")) {
            currentTableLines.push(line);
        } else {
            if (currentTableLines.length > 0) {
                result.push(alignSingleTable(currentTableLines.join("\n")));
                currentTableLines = [];
            }
            result.push(line);
        }
    }

    if (currentTableLines.length > 0) {
        result.push(alignSingleTable(currentTableLines.join("\n")));
    }

    return result.join("\n");
};

export const toggleFormatting = (editor, formatType) => {
    if (!editor) return;
    const model = editor.getModel();
    const selection = editor.getSelection();
    if (!model || !selection) return;

    const selectedText = model.getValueInRange(selection);

    const toggleWrapper = (wrapper, emptyPlaceholder) => {
        if (selectedText.startsWith(wrapper) && selectedText.endsWith(wrapper) && selectedText.length >= wrapper.length * 2) {
            const unwrapped = selectedText.slice(wrapper.length, selectedText.length - wrapper.length);
            editor.executeEdits("format-toggle", [
                {
                    range: selection,
                    text: unwrapped,
                    forceMoveMarkers: true
                }
            ]);
        } else {
            const textToInsert = selectedText ? `${wrapper}${selectedText}${wrapper}` : `${wrapper}${emptyPlaceholder}${wrapper}`;
            editor.executeEdits("format", [
                {
                    range: selection,
                    text: textToInsert,
                    forceMoveMarkers: true
                }
            ]);
        }
    };

    switch (formatType) {
        case "bold":
            toggleWrapper("**", "nội dung in đậm");
            break;
        case "italic":
            toggleWrapper("*", "nội dung in nghiêng");
            break;
        case "underlined":
            if (selectedText.startsWith("<u>") && selectedText.endsWith("</u>")) {
                const unwrapped = selectedText.slice(3, selectedText.length - 4);
                editor.executeEdits("format-toggle", [{range: selection, text: unwrapped, forceMoveMarkers: true}]);
            } else {
                const textToInsert = selectedText ? `<u>${selectedText}</u>` : "<u>nội dung gạch chân</u>";
                editor.executeEdits("format", [{range: selection, text: textToInsert, forceMoveMarkers: true}]);
            }
            break;
        case "strikethrough":
            toggleWrapper("~~", "nội dung gạch ngang");
            break;
        case "code":
            if (selectedText.startsWith("```sql\n") && selectedText.endsWith("\n```")) {
                const unwrapped = selectedText.slice(7, selectedText.length - 4);
                editor.executeEdits("format-toggle", [{range: selection, text: unwrapped, forceMoveMarkers: true}]);
            } else {
                const textToInsert = selectedText
                    ? `\n\`\`\`sql\n${selectedText}\n\`\`\`\n`
                    : "\n```sql\nSELECT * FROM table_name;\n```\n";
                editor.executeEdits("format", [{range: selection, text: textToInsert, forceMoveMarkers: true}]);
            }
            break;
        case "link":
            if (selectedText.startsWith("[") && selectedText.includes("](") && selectedText.endsWith(")")) {
                const match = selectedText.match(/^\[(.*?)\]\((.*?)\)$/);
                const unwrapped = match ? match[1] : selectedText;
                editor.executeEdits("format-toggle", [{range: selection, text: unwrapped, forceMoveMarkers: true}]);
            } else {
                const textToInsert = selectedText ? `[${selectedText}](https://example.com)` : "[Tiêu đề liên kết](https://example.com)";
                editor.executeEdits("format", [{range: selection, text: textToInsert, forceMoveMarkers: true}]);
            }
            break;
        case "image":
            if (selectedText.startsWith("![") && selectedText.includes("](") && selectedText.endsWith(")")) {
                const match = selectedText.match(/^!\[(.*?)\]\((.*?)\)$/);
                const unwrapped = match ? match[1] : selectedText;
                editor.executeEdits("format-toggle", [{range: selection, text: unwrapped, forceMoveMarkers: true}]);
            } else {
                const textToInsert = selectedText ? `![${selectedText}](https://example.com/image.png)` : "![Mô tả hình ảnh](https://example.com/image.png)";
                editor.executeEdits("format", [{range: selection, text: textToInsert, forceMoveMarkers: true}]);
            }
            break;
        case "bullet": {
            const startLine = selection.startLineNumber;
            const endLine = selection.endLineNumber;
            const lines = [];
            let allHaveBullets = true;

            for (let i = startLine; i <= endLine; i++) {
                const lineContent = model.getLineContent(i);
                if (!lineContent.trim().startsWith("- ")) {
                    allHaveBullets = false;
                }
            }

            for (let i = startLine; i <= endLine; i++) {
                const lineContent = model.getLineContent(i);
                if (allHaveBullets) {
                    lines.push(lineContent.replace(/^(\s*)-\s/, "$1"));
                } else {
                    lines.push(lineContent.startsWith("- ") ? lineContent : `- ${lineContent}`);
                }
            }

            const rangeToReplace = new monaco.Range(
                startLine,
                1,
                endLine,
                model.getLineMaxColumn(endLine)
            );

            editor.executeEdits("bullet", [
                {
                    range: rangeToReplace,
                    text: lines.join("\n"),
                    forceMoveMarkers: true
                }
            ]);
            break;
        }
        case "number": {
            const startLine = selection.startLineNumber;
            const endLine = selection.endLineNumber;
            const lines = [];
            let allHaveNumbers = true;

            for (let i = startLine; i <= endLine; i++) {
                const lineContent = model.getLineContent(i);
                if (!/^\s*\d+\.\s/.test(lineContent)) {
                    allHaveNumbers = false;
                }
            }

            for (let i = startLine; i <= endLine; i++) {
                const lineContent = model.getLineContent(i);
                if (allHaveNumbers) {
                    lines.push(lineContent.replace(/^(\s*)\d+\.\s/, "$1"));
                } else {
                    const lineIdx = i - startLine + 1;
                    lines.push(/^\s*\d+\.\s/.test(lineContent) ? lineContent : `${lineIdx}. ${lineContent}`);
                }
            }

            const rangeToReplace = new monaco.Range(
                startLine,
                1,
                endLine,
                model.getLineMaxColumn(endLine)
            );

            editor.executeEdits("number", [
                {
                    range: rangeToReplace,
                    text: lines.join("\n"),
                    forceMoveMarkers: true
                }
            ]);
            break;
        }
        case "table": {
            if (selectedText && selectedText.includes("|")) {
                const aligned = formatMarkdownTable(selectedText);
                editor.executeEdits("table-align", [
                    {
                        range: selection,
                        text: aligned,
                        forceMoveMarkers: true
                    }
                ]);
            } else {
                const sampleTable = [
                    "| Cột 1 | Cột 2 | Cột 3 |",
                    "| :--- | :--- | :--- |",
                    "| Dữ liệu 1 | Dữ liệu 2 | Dữ liệu 3 |",
                    "| Dữ liệu 4 | Dữ liệu 5 | Dữ liệu 6 |"
                ].join("\n");

                editor.executeEdits("table", [
                    {
                        range: selection,
                        text: `\n${formatMarkdownTable(sampleTable)}\n`,
                        forceMoveMarkers: true
                    }
                ]);
            }
            break;
        }
        default:
            break;
    }
    editor.focus();
};
