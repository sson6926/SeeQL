import {useState} from "react";
import {Avatar, Box, Button, Stack, Typography} from "@mui/material";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/vi";
import {formatDateTime} from "@utils/date/dateHelpers.js";
import {CommentForm} from "./CommentForm.jsx";

dayjs.extend(relativeTime);

const avatarColors = ["#3661ad", "#08756d", "#7652a2", "#a44b61", "#886224"];

export const CommentItem = ({comment, userId, disabled, onReply, onEdit, onDelete}) => {
    const [editing, setEditing] = useState(false);
    const name = comment.userName?.trim() || "Học viên";
    const initials = name.split(/\s+/).slice(-2).map((word) => word[0]).join("").toUpperCase();
    const isOwner = String(userId) === String(comment.userId);
    const size = comment.parentId ? 30 : 36;

    return (
        <Stack component="article" direction="row" sx={{gap: 1.5}}>
            <Avatar
                src={comment.userAvatarUrl || undefined}
                alt={name}
                sx={{width: size, height: size, fontSize: 13, fontWeight: 600, color: "#fff", bgcolor: avatarColors[comment.userId % avatarColors.length]}}
            >
                {initials}
            </Avatar>
            <Box sx={{flex: 1, minWidth: 0}}>
                <Stack direction="row" sx={{alignItems: "baseline", flexWrap: "wrap", columnGap: 1.5, mb: 0.5}}>
                    <Typography sx={{fontSize: 14, fontWeight: 600, overflowWrap: "anywhere"}}>{name}</Typography>
                    <Typography component="time" dateTime={comment.createdAt} title={formatDateTime(comment.createdAt)} variant="caption" color="text.secondary">
                        {dayjs(comment.createdAt).locale("vi").fromNow()}
                    </Typography>
                </Stack>
                {editing ? (
                    <CommentForm
                        placeholder="Sửa bình luận"
                        submitLabel="Lưu"
                        initialValue={comment.content}
                        onCancel={() => setEditing(false)}
                        disabled={disabled}
                        onSubmit={(content) => onEdit(comment.id, content, () => setEditing(false))}
                    />
                ) : (
                    <>
                        <Typography sx={{fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap", overflowWrap: "anywhere"}}>
                            {comment.content}
                        </Typography>
                        <Stack direction="row" sx={{
                            gap: 1.5,
                            color: "text.secondary",
                            "& .MuiButton-root": {minWidth: 0, px: 0, fontSize: 12, fontWeight: 500}
                        }}>
                            <Button size="small" color="inherit" disabled={disabled} onClick={() => onReply(comment)}>Trả lời</Button>
                            {isOwner && (
                                <>
                                    <Button size="small" color="inherit" disabled={disabled} onClick={() => setEditing(true)}>Sửa</Button>
                                    <Button size="small" color="inherit" disabled={disabled} onClick={() => onDelete(comment)} sx={{"&:hover": {color: "error.main"}}}>
                                        Xóa
                                    </Button>
                                </>
                            )}
                        </Stack>
                    </>
                )}
            </Box>
        </Stack>
    );
};
