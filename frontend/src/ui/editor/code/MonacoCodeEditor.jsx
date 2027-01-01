import {forwardRef, useEffect, useRef} from "react";
import Editor from "@monaco-editor/react";
import {Box} from "@mui/material";
import {useIsDarkMode} from "@stores/useThemeStore.js";
import {useEditorPreferences} from "@stores/useUserPreferencesStore.js";
import {MARKDOWN_SNIPPETS} from "@ui/editor/markdown/MarkdownTemplates.jsx";
import {formatMarkdownTable, toggleFormatting} from "@ui/editor/markdown/markdownHelper.js";
import {autoUppercaseSqlKeywords, getSqlKeywordSuggestions, isCursorInsideSqlBlock} from "@ui/editor/code/sqlEditorHelper.js";
import {handleImagePasteOrDrop} from "@ui/editor/markdown/imageHelper.js";

let isCustomProvidersRegistered = false;

if (typeof window !== "undefined") {
    const handleUnhandledRejection = (event) => {
        if (event?.reason?.name === "Canceled" || event?.reason?.message === "Canceled" || event?.reason === "Canceled") {
            event.preventDefault();
        }
    };
    window.addEventListener("unhandledrejection", handleUnhandledRejection);
}

export const MonacoCodeEditor = forwardRef(({
    value = "",
    onChange,
    language = "markdown",
    height = 480,
    fontSize,
    readOnly = false,
    fontFamily = '"JetBrains Mono", monospace',
    loading,
    onMount,
    editorSettings,
    options = {},
    sx = {},
    ...props
}, ref) => {
    const isDarkMode = useIsDarkMode();
    const storedEditorPrefs = useEditorPreferences();
    const editorInstanceRef = useRef(null);
    const cleanupListenersRef = useRef(null);

    const isSql = language === "sql";
    const isMarkdown = language === "markdown";

    const effectivePrefs = isSql
        ? {...storedEditorPrefs, ...(editorSettings || {})}
        : storedEditorPrefs;
    const effectiveFontSize = fontSize ?? (isSql ? effectivePrefs.fontSize : 14);
    const effectiveTabSize = isSql ? effectivePrefs.tabSize : 4;
    const effectiveWordWrap = isSql ? (effectivePrefs.wordWrap ? "on" : "off") : "on";
    const effectiveAutocomplete = isSql ? Boolean(effectivePrefs.autocomplete) : false;
    const effectiveAutoUppercase = isSql ? Boolean(effectivePrefs.autoUppercase) : true;
    const effectiveMinimap = isSql ? Boolean(effectivePrefs.minimap) : false;

    const isProgrammaticUpdateRef = useRef(false);
    const pendingLocalValuesRef = useRef([]);
    const onChangeRef = useRef(onChange);
    const autoUppercaseRef = useRef(effectiveAutoUppercase);

    useEffect(() => {
        onChangeRef.current = onChange;
    }, [onChange]);

    useEffect(() => {
        autoUppercaseRef.current = effectiveAutoUppercase;
    }, [effectiveAutoUppercase]);

    useEffect(() => {
        return () => {
            cleanupListenersRef.current?.();
            cleanupListenersRef.current = null;
        };
    }, []);

    useEffect(() => {
        const editor = editorInstanceRef.current;
        if (!editor) return;

        const echoIdx = pendingLocalValuesRef.current.lastIndexOf(value);
        if (echoIdx !== -1) {
            pendingLocalValuesRef.current = pendingLocalValuesRef.current.slice(echoIdx + 1);
            return;
        }

        pendingLocalValuesRef.current = [];
        const currentValue = editor.getValue();
        if (value !== currentValue) {
            isProgrammaticUpdateRef.current = true;
            editor.setValue(value ?? "");
            isProgrammaticUpdateRef.current = false;
        }
    }, [value]);

    const handleEditorMount = (editor, monaco) => {
        editorInstanceRef.current = editor;

        if (ref) {
            if (typeof ref === "function") ref(editor);
            else ref.current = editor;
        }

        const insertImageAtCurrentPosition = (imageMarkdown) => {
            if (readOnly) return;
            const selection = editor.getSelection();
            editor.executeEdits("image-paste", [
                {
                    range: selection,
                    text: imageMarkdown,
                    forceMoveMarkers: true
                }
            ]);
            editor.focus();
        };

        const domNode = editor.getDomNode();
        if (domNode && !readOnly && isMarkdown) {
            const handlePaste = (e) => {
                handleImagePasteOrDrop(e, insertImageAtCurrentPosition);
            };

            const handleDrop = (e) => {
                handleImagePasteOrDrop(e, (imageMarkdown) => {
                    const target = editor.getTargetAtClientPoint(e.clientX, e.clientY);
                    const position = target?.position || editor.getPosition();
                    const range = new monaco.Range(
                        position.lineNumber,
                        position.column,
                        position.lineNumber,
                        position.column
                    );
                    editor.executeEdits("image-drop", [
                        {
                            range,
                            text: imageMarkdown,
                            forceMoveMarkers: true
                        }
                    ]);
                    editor.focus();
                });
            };

            const handleWindowPaste = (e) => {
                if (editor.hasTextFocus()) {
                    handleImagePasteOrDrop(e, insertImageAtCurrentPosition);
                }
            };

            domNode.addEventListener("paste", handlePaste, true);
            domNode.addEventListener("drop", handleDrop, true);
            window.addEventListener("paste", handleWindowPaste, true);

            cleanupListenersRef.current = () => {
                domNode.removeEventListener("paste", handlePaste, true);
                domNode.removeEventListener("drop", handleDrop, true);
                window.removeEventListener("paste", handleWindowPaste, true);
            };
        }

        if (!isCustomProvidersRegistered && monaco?.languages) {
            monaco.languages.registerCompletionItemProvider("markdown", {
                triggerCharacters: [],
                provideCompletionItems: (model, position) => {
                    const word = model.getWordUntilPosition(position);
                    const range = {
                        startLineNumber: position.lineNumber,
                        endLineNumber: position.lineNumber,
                        startColumn: word.startColumn,
                        endColumn: word.endColumn
                    };

                    const insideSql = isCursorInsideSqlBlock(model, position);

                    if (insideSql) {
                        return {
                            suggestions: getSqlKeywordSuggestions(range, monaco)
                        };
                    }

                    const snippetSuggestions = MARKDOWN_SNIPPETS.map((snippet) => ({
                        label: snippet.label,
                        kind: 27,
                        insertText: snippet.insertText,
                        insertTextRules: 4,
                        documentation: snippet.documentation,
                        range
                    }));

                    return {
                        suggestions: snippetSuggestions
                    };
                }
            });

            monaco.languages.registerCompletionItemProvider("sql", {
                triggerCharacters: [],
                provideCompletionItems: (model, position) => {
                    const word = model.getWordUntilPosition(position);
                    const range = {
                        startLineNumber: position.lineNumber,
                        endLineNumber: position.lineNumber,
                        startColumn: word.startColumn,
                        endColumn: word.endColumn
                    };

                    return {
                        suggestions: getSqlKeywordSuggestions(range, monaco)
                    };
                }
            });

            monaco.languages.registerDocumentFormattingEditProvider("markdown", {
                provideDocumentFormattingEdits: (model) => {
                    const fullText = model.getValue();
                    const formatted = formatMarkdownTable(fullText);
                    return [
                        {
                            range: model.getFullModelRange(),
                            text: formatted
                        }
                    ];
                }
            });

            isCustomProvidersRegistered = true;
        }

        if (!readOnly) {
            if (isMarkdown) {
                editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyB, () => {
                    toggleFormatting(editor, "bold");
                });

                editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyI, () => {
                    toggleFormatting(editor, "italic");
                });

                editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.KeyK, () => {
                    toggleFormatting(editor, "code");
                });
            }

            editor.addCommand(monaco.KeyMod.Shift | monaco.KeyMod.Alt | monaco.KeyCode.KeyF, () => {
                editor.getAction("editor.action.formatDocument")?.run();
            });

            editor.onKeyUp((e) => {
                if (!autoUppercaseRef.current) return;
                const triggerKeys = [
                    monaco.KeyCode.Space,
                    monaco.KeyCode.Enter,
                    monaco.KeyCode.Comma,
                    monaco.KeyCode.Semicolon,
                    monaco.KeyCode.Digit9,
                    monaco.KeyCode.Digit0
                ];
                if (triggerKeys.includes(e.keyCode)) {
                    autoUppercaseSqlKeywords(editor, monaco, isSql);
                }
            });
        }

        editor.onDidChangeModelContent(() => {
            if (!readOnly && !isProgrammaticUpdateRef.current) {
                const nextValue = editor.getValue();
                pendingLocalValuesRef.current.push(nextValue);
                if (pendingLocalValuesRef.current.length > 30) {
                    pendingLocalValuesRef.current.shift();
                }
                onChangeRef.current?.(nextValue);
            }
        });

        if (onMount) onMount(editor, monaco);
    };

    return (
        <Box sx={{height, overflow: "hidden", ...sx}} {...props}>
            <Editor
                height="100%"
                defaultLanguage={language}
                language={language}
                defaultValue={value}
                loading={loading}
                onMount={handleEditorMount}
                theme={isDarkMode ? "vs-dark" : "light"}
                options={{
                    readOnly,
                    domReadOnly: readOnly,
                    minimap: {enabled: effectiveMinimap},
                    fontSize: effectiveFontSize,
                    tabSize: effectiveTabSize,
                    fontFamily: fontFamily,
                    fontWeight: "500",
                    fontLigatures: true,
                    lineNumbers: "on",
                    wordWrap: effectiveWordWrap,
                    folding: false,
                    showFoldingControls: "never",
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    quickSuggestions: isSql && effectiveAutocomplete
                        ? {other: true, comments: false, strings: false}
                        : false,
                    suggestOnTriggerCharacters: isSql && effectiveAutocomplete,
                    acceptSuggestionOnEnter: "on",
                    snippetSuggestions: "top",
                    tabCompletion: "off",
                    renderIndentGuides: false,
                    guides: {
                        indentation: false,
                        bracketPairs: false
                    },
                    padding: {top: 16, bottom: 16},
                    ...options
                }}
            />
        </Box>
    );
});
