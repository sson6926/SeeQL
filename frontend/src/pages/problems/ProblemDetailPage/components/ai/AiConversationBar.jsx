import {Box, IconButton, MenuItem, Select, Tooltip, Typography} from "@mui/material";
import {AddOutlined, DeleteOutlined, EditOutlined} from "@mui/icons-material";

const NEW_CONVERSATION_LABEL = "Hội thoại mới";

export const AiConversationBar = ({conversation, isBusy, actions}) => {
    const {items, activeId, isLoading} = conversation;
    const {onSelect, onNewConversation, onOpenRename, onOpenDelete} = actions;
    const canManage = Boolean(activeId) && !isBusy;

    return (
        <Box sx={{display: "flex", alignItems: "center", gap: 0.5, px: 2, py: 1, borderBottom: "1px solid", borderColor: "divider"}}>
            <Select
                size="small"
                value={activeId || ""}
                onChange={(e) => onSelect(e.target.value)}
                displayEmpty
                disabled={isBusy || isLoading || items.length === 0}
                renderValue={(value) => items.find((item) => item.id === value)?.title || NEW_CONVERSATION_LABEL}
                aria-label="Chọn hội thoại"
                sx={{flex: 1, minWidth: 0, fontSize: "0.8125rem", borderRadius: 1.5}}
            >
                {items.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                        <Typography variant="body2" noWrap>{item.title}</Typography>
                    </MenuItem>
                ))}
            </Select>
            <Tooltip title="Hội thoại mới">
                <span>
                    <IconButton size="small" aria-label="Tạo hội thoại mới" onClick={onNewConversation} disabled={isBusy || !activeId}>
                        <AddOutlined fontSize="small" />
                    </IconButton>
                </span>
            </Tooltip>
            <Tooltip title="Đổi tên">
                <span>
                    <IconButton size="small" aria-label="Đổi tên hội thoại" onClick={onOpenRename} disabled={!canManage}>
                        <EditOutlined fontSize="small" />
                    </IconButton>
                </span>
            </Tooltip>
            <Tooltip title="Xóa hội thoại">
                <span>
                    <IconButton size="small" aria-label="Xóa hội thoại" onClick={onOpenDelete} disabled={!canManage}>
                        <DeleteOutlined fontSize="small" />
                    </IconButton>
                </span>
            </Tooltip>
        </Box>
    );
};