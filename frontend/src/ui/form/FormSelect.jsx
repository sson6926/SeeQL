import {Box, MenuItem, TextField, Typography} from "@mui/material";

export const FormSelect = ({
    label,
    required = false,
    options = [],
    fullWidth = true,
    size = "small",
    borderRadius = 1.5,
    placeholder,
    description,
    descriptionPosition = "bottom",
    value,
    variant = "outlined",
    sx = {},
    slotProps = {},
    ...props
}) => {
    if (variant === "standard") {
        return (
            <Box sx={{width: fullWidth ? "100%" : "auto", ...sx}}>
                <TextField
                    select
                    fullWidth={fullWidth}
                    size={size}
                    variant="standard"
                    label={label}
                    required={required}
                    value={value ?? ""}
                    slotProps={{
                        ...slotProps,
                        select: {
                            displayEmpty: true,
                            MenuProps: {
                                slotProps: {
                                    paper: {
                                        sx: {
                                            maxHeight: 280,
                                            overflowY: "auto",
                                            ...(slotProps?.select?.MenuProps?.slotProps?.paper?.sx || {})
                                        }
                                    }
                                },
                                ...(slotProps?.select?.MenuProps || {})
                            },
                            renderValue: (selected) => {
                                if (!selected || selected === "") {
                                    const placeholderOption = options.find((opt) => (typeof opt === "object" ? opt.value === "" : false));
                                    const displayText = placeholderOption ? placeholderOption.label : (placeholder || "Chọn...");
                                    return (
                                        <Box component="span" sx={{color: "text.secondary"}}>
                                            {displayText}
                                        </Box>
                                    );
                                }
                                const match = options.find((opt) => (typeof opt === "object" ? opt.value === selected : opt === selected));
                                return typeof match === "object" ? match.label : (match || selected);
                            },
                            ...(slotProps?.select || {})
                        }
                    }}
                    {...props}
                >
                    {options.map((opt) => {
                        const optValue = typeof opt === "object" ? opt.value : opt;
                        const text = typeof opt === "object" ? opt.label : opt;
                        const disabled = typeof opt === "object" ? opt.disabled : false;

                        return (
                            <MenuItem key={optValue} value={optValue} disabled={disabled}>
                                {optValue === "" ? (
                                    <Box component="span" sx={{color: "text.secondary"}}>
                                        {text}
                                    </Box>
                                ) : (
                                    text
                                )}
                            </MenuItem>
                        );
                    })}
                </TextField>
            </Box>
        );
    }

    return (
        <Box sx={{width: fullWidth ? "100%" : "auto", ...sx}}>
            {label && (
                <Typography variant="body2" sx={{fontWeight: 600, mb: description && descriptionPosition === "top" ? 0.25 : 0.5, color: "text.primary"}}>
                    {label}
                    {required && <Box component="span" sx={{color: "error.main", ml: 0.5}}>*</Box>}
                </Typography>
            )}

            {description && descriptionPosition === "top" && (
                <Typography variant="caption" sx={{color: "text.secondary", display: "block", fontSize: "0.75rem", lineHeight: 1.4, mb: 0.75}}>
                    {description}
                </Typography>
            )}

            <TextField
                select
                fullWidth={fullWidth}
                size={size}
                variant="outlined"
                value={value ?? ""}
                slotProps={{
                    ...slotProps,
                    input: {
                        sx: {
                            borderRadius,
                            ...(slotProps?.input?.sx || {})
                        },
                        ...(slotProps?.input || {})
                    },
                    select: {
                        displayEmpty: true,
                        MenuProps: {
                            slotProps: {
                                paper: {
                                    sx: {
                                        maxHeight: 280,
                                        overflowY: "auto",
                                        ...(slotProps?.select?.MenuProps?.slotProps?.paper?.sx || {})
                                    }
                                }
                            },
                            ...(slotProps?.select?.MenuProps || {})
                        },
                        renderValue: (selected) => {
                            if (!selected || selected === "") {
                                const placeholderOption = options.find((opt) => (typeof opt === "object" ? opt.value === "" : false));
                                const displayText = placeholderOption ? placeholderOption.label : (placeholder || "Chọn...");
                                return (
                                    <Box component="span" sx={{color: "text.secondary"}}>
                                        {displayText}
                                    </Box>
                                );
                            }
                            const match = options.find((opt) => (typeof opt === "object" ? opt.value === selected : opt === selected));
                            return typeof match === "object" ? match.label : (match || selected);
                        },
                        ...(slotProps?.select || {})
                    }
                }}
                {...props}
            >
                {options.map((opt) => {
                    const optValue = typeof opt === "object" ? opt.value : opt;
                    const text = typeof opt === "object" ? opt.label : opt;
                    const disabled = typeof opt === "object" ? opt.disabled : false;

                    return (
                        <MenuItem key={optValue} value={optValue} disabled={disabled}>
                            {optValue === "" ? (
                                <Box component="span" sx={{color: "text.secondary"}}>
                                    {text}
                                </Box>
                            ) : (
                                text
                            )}
                        </MenuItem>
                    );
                })}
            </TextField>

            {description && descriptionPosition === "bottom" && (
                <Typography variant="caption" sx={{color: "text.secondary", display: "block", fontSize: "0.75rem", lineHeight: 1.4, mt: 0.5}}>
                    {description}
                </Typography>
            )}
        </Box>
    );
};
