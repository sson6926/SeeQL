import {useMemo} from "react";
import {Box} from "@mui/material";
import {alpha} from "@mui/material/styles";
import hljs from "highlight.js/lib/core";
import sql from "highlight.js/lib/languages/sql";
import {useIsDarkMode} from "@stores/useThemeStore.js";
import {SQL_KEYWORDS} from "@ui/editor/code/sqlEditorHelper.js";
import {uppercaseSqlInMarkdown} from "@ui/editor/markdown/markdownHelper.js";

const customSqlLanguage = (hljsInstance) => {
    const baseSql = sql(hljsInstance);
    const extraKeywords = SQL_KEYWORDS.flatMap((kw) => kw.toLowerCase().split(" "));
    if (baseSql?.keywords) {
        if (Array.isArray(baseSql.keywords.keyword)) {
            baseSql.keywords.keyword = Array.from(new Set([...baseSql.keywords.keyword, ...extraKeywords]));
        } else if (typeof baseSql.keywords.keyword === "string") {
            baseSql.keywords.keyword = `${baseSql.keywords.keyword} ${extraKeywords.join(" ")}`;
        }
    }
    return baseSql;
};

hljs.registerLanguage("sql", customSqlLanguage);

const extractRawText = (node) => {
    if (node === null || node === undefined) return "";
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(extractRawText).join("");
    if (node?.props?.children) return extractRawText(node.props.children);
    return "";
};

export const CodeViewerMockup = ({
    children,
    code = "",
    language = "sql",
    showDecorators = false,
    sx = {},
    ...props
}) => {
    const isDarkMode = useIsDarkMode();

    const rawCode = useMemo(() => {
        const text = code || extractRawText(children);
        const wrappedMarkdown = `\`\`\`sql\n${text}\n\`\`\``;
        const normalizedMarkdown = uppercaseSqlInMarkdown(wrappedMarkdown);
        const match = normalizedMarkdown.match(/```sql\s*([\s\S]*?)```/i);
        return match ? match[1].trim() : text.trim();
    }, [children, code]);

    const highlightedHtml = useMemo(() => {
        try {
            return hljs.highlight(rawCode, {language}).value;
        } catch {
            return rawCode;
        }
    }, [rawCode, language]);

    return (
        <Box
            sx={(theme) => ({
                mt: 1.5,
                backgroundColor: isDarkMode ? alpha(theme.palette.common.white, 0.03) : "#f8fafc",
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                boxShadow: isDarkMode ? "none" : "0 4px 12px rgba(0, 0, 0, 0.03)",
                transition: "background-color 0.2s ease, border-color 0.2s ease",
                ...sx
            })}
            {...props}
        >
            {showDecorators && (
                <Box
                    sx={(theme) => ({
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        px: 2,
                        py: 1,
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        backgroundColor: isDarkMode ? alpha(theme.palette.common.white, 0.02) : "#f1f5f9"
                    })}
                >
                    <Box sx={{width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FF5F56"}} />
                    <Box sx={{width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FFBD2E"}} />
                    <Box sx={{width: 10, height: 10, borderRadius: "50%", backgroundColor: "#27C93F"}} />
                    <Box sx={{flex: 1}} />
                    <Box
                        sx={{
                            fontSize: "0.6875rem",
                            fontWeight: 700,
                            color: "text.secondary",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px"
                        }}
                    >
                        {language}
                    </Box>
                </Box>
            )}

            <Box
                sx={{
                    p: 2,
                    backgroundColor: "transparent",
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: "0.875rem",
                    lineHeight: 1.65,
                    overflowX: "auto",
                    color: isDarkMode ? "#e2e8f0" : "#334155",
                    "& code, & pre": {
                        fontFamily: '"JetBrains Mono", monospace !important',
                        margin: 0,
                        padding: 0,
                        backgroundColor: "transparent !important",
                        color: "inherit"
                    },
                    "& .hljs": {
                        backgroundColor: "transparent !important"
                    },
                    "& .hljs-keyword, & .hljs-selector-tag, & .hljs-built_in": {
                        color: isDarkMode ? "#60a5fa" : "#2563eb !important",
                        fontWeight: 700
                    },
                    "& .hljs-string, & .hljs-title, & .hljs-section, & .hljs-attribute": {
                        color: isDarkMode ? "#4ade80" : "#059669 !important"
                    },
                    "& .hljs-number, & .hljs-literal": {
                        color: isDarkMode ? "#fb923c" : "#d97706 !important",
                        fontWeight: 600
                    },
                    "& .hljs-comment": {
                        color: isDarkMode ? "#94a3b8" : "#64748b !important",
                        fontStyle: "italic",
                        fontWeight: 500
                    },
                    "& .hljs-function": {
                        color: isDarkMode ? "#38bdf8" : "#0284c7 !important"
                    }
                }}
            >
                <pre>
                    <code
                        className={`hljs language-${language}`}
                        dangerouslySetInnerHTML={{__html: highlightedHtml}}
                    />
                </pre>
            </Box>
        </Box>
    );
};
