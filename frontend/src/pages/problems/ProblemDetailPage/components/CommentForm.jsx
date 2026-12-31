import {useState} from "react";
import {Box, Button, Stack, TextareaAutosize, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";

const MAX_COMMENT_LENGTH = 2000;

export const CommentForm = ({initialValue = "", onSubmit, onCancel, disabled, submitLabel, placeholder}) => {
    const [value, setValue] = useState(initialValue);
    const content = value.trim();
    const canSubmit = content && value.length <= MAX_COMMENT_LENGTH && !disabled;

    const handleSubmit = (event) => {
        event.preventDefault();
        if (canSubmit) onSubmit(content, () => setValue(""));
    };

    return (
        <Box component="form" onSubmit={handleSubmit}>
            <Box
                sx={(theme) => ({
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: "8px",
                    minHeight: 100,
                    p: 1.5,
                    "&:focus-within": {
                        borderColor: "primary.main",
                        boxShadow: `0 0 0 2px ${alpha(theme.palette.primary.main, 0.16)}`
                    },
                    "& textarea": {
                        display: "block",
                        width: "100%",
                        font: "inherit",
                        fontSize: 14,
                        lineHeight: 1.6,
                        border: 0,
                        outline: 0,
                        p: 0,
                        color: "text.primary",
                        background: "transparent",
                        resize: "none",
                        "&::placeholder": {color: "text.secondary", opacity: 1}
                    }
                })}
            >
                <TextareaAutosize
                    aria-label={placeholder}
                    placeholder={placeholder}
                    minRows={3}
                    maxRows={10}
                    maxLength={MAX_COMMENT_LENGTH}
                    autoFocus={Boolean(onCancel)}
                    value={value}
                    readOnly={disabled}
                    onChange={(event) => setValue(event.target.value)}
                />
            </Box>
            <Stack direction="row" sx={{alignItems: "center", gap: 1, mt: 1, flexWrap: "wrap"}}>
                <Typography variant="caption" color="text.secondary" sx={{mr: "auto"}}>
                    {value.length}/{MAX_COMMENT_LENGTH}
                </Typography>
                {onCancel && <Button size="small" onClick={onCancel} disabled={disabled}>Hủy</Button>}
                <Button type="submit" variant="contained" size="small" disabled={!canSubmit}>
                    {submitLabel}
                </Button>
            </Stack>
        </Box>
    );
};
