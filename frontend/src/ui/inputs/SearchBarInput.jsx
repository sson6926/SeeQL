import {Box, Button, TextField} from "@mui/material";
import {Search} from "@mui/icons-material";

export const SearchBarInput = ({
    label = "Tìm kiếm bài viết",
    placeholder = "Nhập tiêu đề, nội dung, từ khóa...",
    value,
    onChange,
    onKeyDown,
    onSearch,
    buttonText = "Tìm kiếm",
    buttonVariant = "outlined",
    sx = {}
}) => {
    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            onSearch?.();
        }
        onKeyDown?.(e);
    };

    return (
        <Box sx={{display: "flex", flexGrow: 1, gap: 1, ...sx}}>
            <TextField
                fullWidth
                size="small"
                variant="outlined"
                label={label}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                onKeyDown={handleKeyDown}
                slotProps={{
                    input: {
                        sx: (theme) => ({
                            borderRadius: 1.5,
                            "&.Mui-focused fieldset": {
                                borderColor: theme.palette.input?.borderColor || theme.palette.divider,
                                borderWidth: "1px",
                                boxShadow: "none"
                            },
                            "&.Mui-focused:hover fieldset": {
                                borderColor: theme.palette.input?.hoverBorderColor || theme.palette.text.secondary,
                                boxShadow: "none"
                            }
                        })
                    },
                    inputLabel: {
                        sx: {
                            "&.Mui-focused": {
                                color: "text.secondary"
                            }
                        }
                    }
                }}
            />
            <Button
                variant={buttonVariant}
                color="primary"
                size="medium"
                onClick={onSearch}
                startIcon={<Search sx={{fontSize: 18}} />}
                sx={{
                    flexShrink: 0,
                    px: {xs: 1.75, sm: 2.25},
                    borderRadius: 1.5,
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                    boxShadow: "none"
                }}
            >
                {buttonText}
            </Button>
        </Box>
    );
};
