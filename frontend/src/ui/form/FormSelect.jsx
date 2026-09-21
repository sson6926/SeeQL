import {Box, MenuItem, TextField, Typography} from "@mui/material";

export const FormSelect = ({
    label,
    required = false,
    options = [],
    fullWidth = true,
    size = "small",
    borderRadius = 1.5,
    placeholder,
    value,
    variant = "outlined",
    sx = {},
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
                        select: {
                            displayEmpty: true,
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
                            }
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
                <Typography variant="body2" sx={{fontWeight: 600, mb: 0.5, color: "text.primary"}}>
                    {label}
                    {required && <Box component="span" sx={{color: "error.main", ml: 0.5}}>*</Box>}
                </Typography>
            )}

            <TextField
                select
                fullWidth={fullWidth}
                size={size}
                variant="outlined"
                value={value ?? ""}
                slotProps={{
                    input: {sx: {borderRadius}},
                    select: {
                        displayEmpty: true,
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
                        }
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
};
