import {Autocomplete, Box, TextField, Typography} from "@mui/material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";

export const FormTagInput = ({
    label,
    value = [],
    options = [],
    onChange,
    placeholder = "Chọn hoặc nhập thẻ mới...",
    description,
    descriptionPosition = "bottom",
    fullWidth = true,
    size = "small",
    borderRadius = 1,
    sx = {},
    ...props
}) => {
    const tagsArray = Array.isArray(value)
        ? value
        : typeof value === "string" && value.trim()
            ? value.split(",").map((t) => t.trim()).filter(Boolean)
            : [];

    return (
        <Box sx={{width: fullWidth ? "100%" : "auto", ...sx}}>
            {label && (
                <Typography variant="body2" sx={{fontWeight: 600, mb: 0.25, color: "text.primary"}}>
                    {label}
                </Typography>
            )}

            {description && descriptionPosition === "top" && (
                <Typography
                    variant="caption"
                    sx={{color: "text.secondary", display: "block", fontSize: "0.75rem", lineHeight: 1.4, mb: 0.75}}
                >
                    {description}
                </Typography>
            )}

            <Autocomplete
                multiple
                freeSolo
                openOnFocus
                size={size}
                options={options.filter((opt) => !tagsArray.includes(opt))}
                value={tagsArray}
                onChange={(_, newValue) => {
                    const cleanTags = newValue
                        .map((item) => (typeof item === "string" ? item.trim() : item?.value || item?.label || ""))
                        .filter(Boolean);
                    const uniqueTags = [...new Set(cleanTags)];
                    onChange?.(uniqueTags);
                }}
                renderTags={(tagValue, getTagProps) =>
                    tagValue.map((option, index) => {
                        const {key, ...tagProps} = getTagProps({index});
                        return (
                            <TagBadge
                                key={key}
                                size={size}
                                {...tagProps}
                                sx={{m: 0.25}}
                            >
                                {option}
                            </TagBadge>
                        );
                    })
                }
                renderInput={(params) => (
                    <TextField
                        {...params}
                        placeholder={tagsArray.length === 0 ? placeholder : ""}
                        slotProps={{
                            input: {
                                ...params.InputProps,
                                sx: {
                                    borderRadius,
                                    padding: "4px 8px"
                                }
                            }
                        }}
                    />
                )}
            />

            {description && descriptionPosition === "bottom" && (
                <Typography
                    variant="caption"
                    sx={{color: "text.secondary", display: "block", fontSize: "0.75rem", lineHeight: 1.4, mt: 0.5}}
                >
                    {description}
                </Typography>
            )}
        </Box>
    );
};
