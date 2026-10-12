import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import {Box, Alert, AlertTitle} from "@mui/material";
import {useIsDarkMode} from "@stores/useThemeStore.js";
import {uppercaseSqlInMarkdown} from "@ui/editor/markdown/markdownHelper.js";

const extractText = (node) => {
    if (!node) return "";
    if (typeof node === "string") return node;
    if (Array.isArray(node)) return node.map(extractText).join("");
    if (node.props && node.props.children) return extractText(node.props.children);
    return "";
};

const normalizeImageMarkdown = (rawText) => {
    if (!rawText) return rawText;
    return rawText.replace(/!\[(.*?)\]\(\s*\n([\s\S]*?)\n\s*\)/g, (match, alt, base64) => {
        const cleanedBase64 = base64.replace(/\s+/g, "");
        return `![${alt}](${cleanedBase64})`;
    });
};

const safeUrlTransform = (url) => {
    if (!url) return "";
    const cleanUrl = url.trim();

    if (/^(https?:\/\/|\/|#|data:image\/)/i.test(cleanUrl)) {
        return cleanUrl;
    }

    return "";
};

const CustomBlockquote = ({children}) => {
    const fullText = extractText(children).trim();
    const match = fullText.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*([\s\S]*)$/i);

    if (match) {
        const type = match[1].toUpperCase();
        const bodyContent = match[2];

        let severity;
        let title;

        switch (type) {
            case "NOTE":
                severity = "info";
                title = "GHI CHÚ";
                break;
            case "TIP":
                severity = "success";
                title = "MẸO";
                break;
            case "IMPORTANT":
                severity = "warning";
                title = "QUAN TRỌNG";
                break;
            case "WARNING":
                severity = "warning";
                title = "CẢNH BÁO";
                break;
            case "CAUTION":
                severity = "error";
                title = "CHÚ Ý";
                break;
            default:
                severity = "info";
                title = "GHI CHÚ";
                break;
        }

        return (
            <Alert
                severity={severity}
                sx={{
                    my: 2,
                    borderRadius: 1.5,
                    "& .MuiAlert-message": {
                        width: "100%"
                    }
                }}
            >
                <AlertTitle sx={{fontWeight: 700, fontSize: "0.85rem", mb: 0.5}}>{title}</AlertTitle>
                <Box sx={{fontSize: "0.85rem", "& p": {m: 0}}}>
                    {bodyContent || children}
                </Box>
            </Alert>
        );
    }

    return (
        <Box
            component="blockquote"
            sx={{
                borderLeft: "4px solid",
                borderColor: "primary.main",
                pl: 2,
                py: 0.5,
                my: 2,
                color: "text.secondary",
                backgroundColor: "action.hover",
                borderRadius: "0 8px 8px 0"
            }}
        >
            {children}
        </Box>
    );
};

const CustomLink = ({href, children, ...props}) => {
    const isExternal = href?.startsWith("http://") || href?.startsWith("https://");
    return (
        <a
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            {...props}
        >
            {children}
        </a>
    );
};

export const MarkdownPreview = ({content = "", sx = {}, ...props}) => {
    const isDarkMode = useIsDarkMode();
    const normalizedContent = uppercaseSqlInMarkdown(normalizeImageMarkdown(content));

    return (
        <Box
            sx={{
                p: 3,
                minHeight: 480,
                maxHeight: 600,
                overflowY: "auto",
                color: "text.primary",
                fontSize: "0.85rem",
                lineHeight: 1.8,
                "& p": {
                    textAlign: "justify"
                },
                "& h1, & h2, & h3, & h4": {
                    color: "text.primary",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                    pb: 0.5,
                    mt: 2,
                    mb: 1.5
                },
                "& table": {
                    width: "100%",
                    borderCollapse: "collapse",
                    my: 2
                },
                "& th, & td": {
                    border: "1px solid",
                    borderColor: "divider",
                    px: 1.5,
                    py: 1,
                    textAlign: "left",
                    fontSize: "0.85rem"
                },
                "& th": {
                    backgroundColor: "action.hover",
                    fontWeight: 700
                },
                "& img": {
                    maxWidth: "100%",
                    height: "auto",
                    borderRadius: 2,
                    my: 2,
                    display: "block",
                    border: "1px solid",
                    borderColor: "divider",
                    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
                },
                "& code": {
                    backgroundColor: "action.hover",
                    px: 0.85,
                    py: 0.25,
                    borderRadius: 1,
                    fontFamily: '"Consolas", "Courier New", monospace',
                    fontSize: "0.875em"
                },
                "& pre": {
                    backgroundColor: isDarkMode ? "#1e1e1e" : "#f8fafc",
                    p: 2,
                    borderRadius: 1.5,
                    overflowX: "auto",
                    border: "1px solid",
                    borderColor: "divider",
                    my: 2,
                    "& code": {
                        backgroundColor: "transparent !important",
                        p: 0,
                        fontFamily: '"Consolas", "Courier New", monospace',
                        fontSize: "0.85rem",
                        lineHeight: 1.65,
                        color: isDarkMode ? "#abb2bf" : "#334155"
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
                },
                ...sx
            }}
            {...props}
        >
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                urlTransform={safeUrlTransform}
                components={{
                    blockquote: CustomBlockquote,
                    a: CustomLink
                }}
            >
                {normalizedContent}
            </ReactMarkdown>
        </Box>
    );
};
