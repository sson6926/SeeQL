import {useMemo} from "react";
import {Box} from "@mui/material";
import {alpha} from "@mui/material/styles";
import hljs from "highlight.js/lib/core";
import sql from "highlight.js/lib/languages/sql";
import {useThemeMode} from "@hooks/useThemeMode.js";
import {uppercaseSqlInMarkdown} from "@ui/editor/markdown/markdownHelper.js";

hljs.registerLanguage("sql", sql);

const extractRawText = (node) => {
    if (node === null || node === undefined) return "";
    if (typeof node === "string" || typeof node === "number") return String(node);
    if (Array.isArray(node)) return node.map(extractRawText).join("");
    if (node?.props?.children) return extractRawText(node.props.children);
    return "";
};

export const CodeViewerMockup = ({children, code = "", language = "sql", sx = {}, ...props}) => {
    const {isDarkMode} = useThemeMode();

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
                mt: 3,
                backgroundColor: isDarkMode ? alpha(theme.palette.common.white, 0.03) : "#f8fafc",
                borderRadius: 2.5,
                border: "1px solid",
                borderColor: "divider",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                boxShadow: isDarkMode ? "none" : "0 10px 25px -5px rgba(0, 0, 0, 0.05)",
                transition: "background-color 0.2s ease, border-color 0.2s ease",
                ...sx
            })}
            {...props}
        >
            <Box
                sx={(theme) => ({
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    px: 2,
                    py: 1.25,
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

            <Box
                sx={{
                    p: 2.5,
                    backgroundColor: "transparent",
                    fontFamily: '"Consolas", "Courier New", monospace',
                    fontSize: "0.875rem",
                    lineHeight: 1.65,
                    overflowX: "auto",
                    color: isDarkMode ? "#abb2bf" : "#334155",
                    "& code, & pre": {
                        fontFamily: '"Consolas", "Courier New", monospace !important',
                        margin: 0,
                        padding: 0,
                        backgroundColor: "transparent !important",
                        color: "inherit"
                    },
                    "& .hljs": {
                        backgroundColor: "transparent !important"
                    },
                    "& .hljs-keyword, & .hljs-selector-tag, & .hljs-built_in": {
                        color: isDarkMode ? "#c678dd" : "#7c3aed !important",
                        fontWeight: 700
                    },
                    "& .hljs-string, & .hljs-title, & .hljs-section, & .hljs-attribute": {
                        color: isDarkMode ? "#98c379" : "#059669 !important"
                    },
                    "& .hljs-number, & .hljs-literal": {
                        color: isDarkMode ? "#d19a66" : "#d97706 !important",
                        fontWeight: 600
                    },
                    "& .hljs-comment": {
                        color: isDarkMode ? "#5c6370" : "#94a3b8 !important",
                        fontStyle: "italic"
                    },
                    "& .hljs-function": {
                        color: isDarkMode ? "#61afef" : "#2563eb !important"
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
