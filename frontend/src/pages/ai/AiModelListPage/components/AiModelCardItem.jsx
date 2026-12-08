import {Box, Button, CircularProgress, IconButton, Tooltip, Typography} from "@mui/material";
import {DeleteOutlined, EditOutlined, NetworkCheckOutlined, StarBorderOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";

const actionButtonSx = {textTransform: "none", fontWeight: 600, borderRadius: 1.5};

export const AiModelCardItem = ({model, isTesting, isBusy, actions}) => {
    const {name, model_id: modelId, base_url: baseUrl, is_active: isActive, is_default: isDefault} = model;
    const {onTest, onSetDefault, onEdit, onDelete} = actions;

    return (
        <Box
            sx={{
                p: {xs: 2, sm: 2.5},
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: isDefault ? "primary.main" : "divider",
                backgroundColor: "background.paper",
                display: "flex",
                flexDirection: {xs: "column", md: "row"},
                alignItems: {xs: "stretch", md: "center"},
                gap: 2
            }}
        >
            <Box sx={{flex: 1, minWidth: 0}}>
                <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mb: 0.5}}>
                    <Typography variant="subtitle1" sx={{fontWeight: 700, wordBreak: "break-word"}}>{name}</Typography>
                    {isDefault && <TagBadge color="info" size="small">Mặc định</TagBadge>}
                    <TagBadge color={isActive ? "success" : "default"} size="small">{isActive ? "Đang bật" : "Đã tắt"}</TagBadge>
                </Box>
                <Typography variant="body2" sx={{color: "text.secondary", fontFamily: "monospace", wordBreak: "break-all"}}>
                    {modelId}
                </Typography>
                <Typography variant="caption" sx={{color: "text.secondary", wordBreak: "break-all"}}>{baseUrl}</Typography>
            </Box>

            <Box sx={{display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap"}}>
                <Button
                    size="small"
                    variant="outlined"
                    startIcon={isTesting ? <CircularProgress size={14} /> : <NetworkCheckOutlined />}
                    onClick={onTest}
                    disabled={isTesting}
                    sx={actionButtonSx}
                >
                    Kiểm tra kết nối
                </Button>
                {!isDefault && isActive && (
                    <Button size="small" startIcon={<StarBorderOutlined />} onClick={onSetDefault} disabled={isBusy} sx={actionButtonSx}>
                        Đặt mặc định
                    </Button>
                )}
                <Tooltip title="Chỉnh sửa">
                    <IconButton size="small" aria-label={`Chỉnh sửa ${name}`} onClick={onEdit}>
                        <EditOutlined fontSize="small" />
                    </IconButton>
                </Tooltip>
                <Tooltip title={isDefault ? "Hãy đặt mô hình khác làm mặc định trước khi xóa" : "Xóa"}>
                    <span>
                        <IconButton size="small" aria-label={`Xóa ${name}`} onClick={onDelete} disabled={isDefault}>
                            <DeleteOutlined fontSize="small" />
                        </IconButton>
                    </span>
                </Tooltip>
            </Box>
        </Box>
    );
};