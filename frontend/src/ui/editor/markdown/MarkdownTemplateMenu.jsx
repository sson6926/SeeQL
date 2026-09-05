import {useState} from "react";
import {
    Menu,
    MenuItem,
    ListItemIcon,
    Typography
} from "@mui/material";
import {
    AutoAwesome,
    KeyboardArrowDown
} from "@mui/icons-material";
import {TooltipButton} from "@ui/button/TooltipButton.jsx";
import {MARKDOWN_TEMPLATES} from "@ui/editor/markdown/MarkdownTemplates.jsx";

export const MarkdownTemplateMenu = ({
    onSelectTemplate,
    templates = MARKDOWN_TEMPLATES,
    sx = {},
    ...props
}) => {
    const [anchorEl, setAnchorEl] = useState(null);

    const handleOpen = (e) => {
        setAnchorEl(e.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleSelect = (tpl) => {
        onSelectTemplate?.(tpl.content);
        handleClose();
    };

    return (
        <>
            <TooltipButton
                title="Chọn mẫu cấu trúc đề bài có sẵn"
                variant="outlined"
                size="small"
                startIcon={<AutoAwesome sx={{fontSize: 16, color: "primary.main"}} />}
                endIcon={<KeyboardArrowDown sx={{fontSize: 16}} />}
                onClick={handleOpen}
                sx={{
                    textTransform: "none",
                    borderRadius: 1.5,
                    borderColor: "divider",
                    color: "text.primary",
                    fontSize: "0.8125rem",
                    fontWeight: 600,
                    px: 1.5,
                    height: 32,
                    ...sx
                }}
                {...props}
            >
                Mẫu đề bài
            </TooltipButton>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                sx={{zIndex: 2000}}
                slotProps={{
                    paper: {
                        sx: {
                            borderRadius: 1.5,
                            mt: 0.5,
                            width: 360,
                            maxWidth: "calc(100vw - 32px)",
                            boxShadow: "0 8px 24px rgba(0,0,0,0.25)"
                        }
                    }
                }}
            >
                {templates.map((tpl) => (
                    <MenuItem
                        key={tpl.id}
                        onClick={() => handleSelect(tpl)}
                        sx={{
                            py: 1.25,
                            px: 2,
                            whiteSpace: "normal",
                            alignItems: "flex-start"
                        }}
                    >
                        <ListItemIcon sx={{minWidth: 30, mt: 0.25}}>
                            <AutoAwesome sx={{fontSize: 16, color: "primary.main"}} />
                        </ListItemIcon>
                        <Typography component="div" sx={{flex: 1, minWidth: 0}}>
                            <Typography variant="body2" sx={{fontWeight: 600, color: "text.primary"}}>
                                {tpl.title}
                            </Typography>
                            <Typography
                                variant="caption"
                                sx={{
                                    display: "block",
                                    color: "text.secondary",
                                    mt: 0.25,
                                    lineHeight: 1.4,
                                    whiteSpace: "normal",
                                    wordBreak: "break-word"
                                }}
                            >
                                {tpl.description}
                            </Typography>
                        </Typography>
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
};
