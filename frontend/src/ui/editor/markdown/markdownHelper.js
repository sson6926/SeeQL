export {
    SQL_KEYWORDS,
    isCursorInsideSqlBlock,
    uppercaseSqlInMarkdown,
    autoUppercaseSqlKeywords,
    getSqlKeywordSuggestions
} from "@ui/editor/code/sqlEditorHelper.js";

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

            const rangeToReplace = {
                startLineNumber: startLine,
                startColumn: 1,
                endLineNumber: endLine,
                endColumn: model.getLineMaxColumn(endLine)
            };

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

            const rangeToReplace = {
                startLineNumber: startLine,
                startColumn: 1,
                endLineNumber: endLine,
                endColumn: model.getLineMaxColumn(endLine)
            };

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
