import {Box, Divider} from "@mui/material";
import {
    Code, FormatBold, FormatItalic, FormatListBulleted,
    FormatListNumbered, FormatUnderlined, GridOn, Image, Link, Redo, StrikethroughS, Undo
} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {ShortcutTooltip} from "@ui/tooltip/ShortcutTooltip.jsx";
import {EditorZoomControls} from "@ui/editor/markdown/EditorZoomControls.jsx";

const MACRO_BUTTONS = [
    {
        group: 1,
        items: [
            {type: "bold", icon: <FormatBold sx={{fontSize: 18}} />, title: "In đậm", shortcut: "Ctrl + B"},
            {type: "italic", icon: <FormatItalic sx={{fontSize: 18}} />, title: "In nghiêng", shortcut: "Ctrl + I"},
            {type: "underlined", icon: <FormatUnderlined sx={{fontSize: 18}} />, title: "Gạch chân", shortcut: ""},
            {type: "strikethrough", icon: <StrikethroughS sx={{fontSize: 18}} />, title: "Gạch ngang", shortcut: ""}
        ]
    },
    {
        group: 2,
        items: [
            {type: "code", icon: <Code sx={{fontSize: 18}} />, title: "Khối mã SQL", shortcut: "Ctrl + Shift + K"},
            {type: "link", icon: <Link sx={{fontSize: 18}} />, title: "Chèn liên kết", shortcut: ""},
            {type: "image", icon: <Image sx={{fontSize: 18}} />, title: "Chèn hình ảnh", shortcut: ""}
        ]
    },
    {
        group: 3,
        items: [
            {type: "bullet", icon: <FormatListBulleted sx={{fontSize: 18}} />, title: "Danh sách dấu chấm", shortcut: ""},
            {type: "number", icon: <FormatListNumbered sx={{fontSize: 18}} />, title: "Danh sách số thứ tự", shortcut: ""},
            {type: "table", icon: <GridOn sx={{fontSize: 18}} />, title: "Chèn bảng & Tự căn lề", shortcut: ""}
        ]
    }
];

export const MarkdownEditorToolbar = ({
    onFormat,
    onUndo,
    onRedo,
    fontSize = 14,
    onZoomIn,
    onZoomOut,
    onResetZoom,
    sx = {},
    ...props
}) => {
    return (
        <Box
            sx={{
                px: 1.5,
                py: 1,
                borderBottom: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 0.75,
                ...sx
            }}
            {...props}
        >
            {MACRO_BUTTONS.map((grp, gIdx) => (
                <Box key={gIdx} sx={{display: "flex", alignItems: "center", gap: 0.5}}>
                    {gIdx > 0 && (
                        <Divider orientation="vertical" flexItem sx={{mx: 0.25, height: 20, alignSelf: "center"}} />
                    )}
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            backgroundColor: "action.hover",
                            borderRadius: 1.5,
                            p: 0.25,
                            gap: 0.25
                        }}
                    >
                        {grp.items.map((btn) => {
                            const tooltipText = btn.shortcut ? `${btn.title} (${btn.shortcut})` : btn.title;
                            return (
                                <TooltipButton
                                    key={btn.type}
                                    title={tooltipText}
                                    onClick={() => onFormat?.(btn.type)}
                                    sx={{
                                        minWidth: 28,
                                        width: 28,
                                        height: 28,
                                        p: 0,
                                        borderRadius: 1,
                                        color: "text.primary",
                                        "&:hover": {
                                            backgroundColor: "background.paper",
                                            boxShadow: "0 1px 3px rgba(0,0,0,0.15)"
                                        }
                                    }}
                                >
                                    {btn.icon}
                                </TooltipButton>
                            );
                        })}
                    </Box>
                </Box>
            ))}

            <Divider orientation="vertical" flexItem sx={{mx: 0.25, height: 20, alignSelf: "center"}} />

            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "action.hover",
                    borderRadius: 1.5,
                    p: 0.25,
                    gap: 0.25
                }}
            >
                <TooltipButton
                    title="Hoàn tác (Ctrl + Z)"
                    onClick={onUndo}
                    sx={{
                        minWidth: 28,
                        width: 28,
                        height: 28,
                        p: 0,
                        borderRadius: 1,
                        color: "text.primary",
                        "&:hover": {
                            backgroundColor: "background.paper",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.15)"
                        }
                    }}
                >
                    <Undo sx={{fontSize: 18}} />
                </TooltipButton>
                <TooltipButton
                    title="Làm lại (Ctrl + Y)"
                    onClick={onRedo}
                    sx={{
                        minWidth: 28,
                        width: 28,
                        height: 28,
                        p: 0,
                        borderRadius: 1,
                        color: "text.primary",
                        "&:hover": {
                            backgroundColor: "background.paper",
                            boxShadow: "0 1px 3px rgba(0,0,0,0.15)"
                        }
                    }}
                >
                    <Redo sx={{fontSize: 18}} />
                </TooltipButton>
            </Box>

            <Divider orientation="vertical" flexItem sx={{mx: 0.25, height: 20, alignSelf: "center"}} />

            <EditorZoomControls
                fontSize={fontSize}
                onZoomIn={onZoomIn}
                onZoomOut={onZoomOut}
                onResetZoom={onResetZoom}
            />

            <Divider orientation="vertical" flexItem sx={{mx: 0.25, height: 20, alignSelf: "center"}} />

            <ShortcutTooltip
                title="Phím tắt khác"
                items={[
                    {keys: ["Shift", "+", "Alt", "+", "F"], label: "Căn lề bảng Markdown"},
                    {keys: ["Esc"], label: "Thoát toàn màn hình"}
                ]}
            />
        </Box>
    );
};
