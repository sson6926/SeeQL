import {useMemo, useState} from "react";
import {Box, Checkbox, InputAdornment, ListItemText, ListSubheader, MenuItem, TextField, Typography} from "@mui/material";
import {SearchOutlined} from "@mui/icons-material";
import {TagBadge} from "@ui/badge/TagBadge.jsx";

export const FormMultiSelect = ({
    label,
    required = false,
    options = [],
    value = [],
    onChange,
    placeholder = "Chọn một hoặc nhiều mục...",
    searchPlaceholder = "Tìm kiếm chủ đề...",
    noOptionsText = "Không tìm thấy mục phù hợp",
    error = false,
    helperText,
    fullWidth = true,
    size = "small",
    borderRadius = 1.5,
    sx = {},
    slotProps = {},
    ...props
}) => {
    const [searchKeyword, setSearchKeyword] = useState("");
    const selectedValues = useMemo(() => {
        return Array.isArray(value) ? value.map((v) => String(v)) : [];
    }, [value]);

    const filteredOptions = useMemo(() => {
        const kw = searchKeyword.trim().toLowerCase();
        if (!kw) return options;
        return options.filter((opt) => {
            const text = String(typeof opt === "object" ? opt.label : opt).toLowerCase();
            return text.includes(kw);
        });
    }, [options, searchKeyword]);

    const handleChange = (event) => {
        const rawVal = event.target.value;
        const nextValues = (typeof rawVal === "string" ? rawVal.split(",") : rawVal)
            .filter((v) => v !== undefined && v !== null && v !== "");
        onChange?.(nextValues);
    };

    const handleDeleteChip = (valToRemove, event) => {
        event?.stopPropagation?.();
        const nextValues = selectedValues.filter((v) => String(v) !== String(valToRemove));
        onChange?.(nextValues);
    };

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
                value={selectedValues}
                onChange={handleChange}
                error={error}
                helperText={helperText}
                slotProps={{
                    ...slotProps,
                    input: {
                        sx: {
                            borderRadius,
                            "&.MuiInputBase-sizeSmall": {
                                height: "auto",
                                minHeight: 38
                            },
                            "& .MuiSelect-select.MuiInputBase-inputSizeSmall": {
                                height: "auto",
                                minHeight: 38,
                                py: 0.75
                            },
                            ...(slotProps?.input?.sx || {})
                        },
                        ...(slotProps?.input || {})
                    },
                    select: {
                        multiple: true,
                        displayEmpty: true,
                        onClose: () => setSearchKeyword(""),
                        MenuProps: {
                            autoFocus: false,
                            slotProps: {
                                paper: {
                                    sx: {
                                        maxHeight: 320,
                                        overflowY: "auto",
                                        "& .MuiList-root": {
                                            pt: 0
                                        },
                                        ...(slotProps?.select?.MenuProps?.slotProps?.paper?.sx || {})
                                    }
                                }
                            },
                            ...(slotProps?.select?.MenuProps || {})
                        },
                        renderValue: (selected) => {
                            if (!Array.isArray(selected) || selected.length === 0) {
                                return (
                                    <Box component="span" sx={{color: "text.secondary"}}>
                                        {placeholder}
                                    </Box>
                                );
                            }
                            return (
                                <Box sx={{display: "flex", flexWrap: "wrap", gap: 0.5}}>
                                    {selected.map((val) => {
                                        const match = options.find((opt) => (
                                            typeof opt === "object" ? String(opt.value) === String(val) : String(opt) === String(val)
                                        ));
                                        const text = typeof match === "object" ? match.label : (match || val);
                                        return (
                                            <TagBadge
                                                key={val}
                                                size="small"
                                                onDelete={(e) => handleDeleteChip(val, e)}
                                                onMouseDown={(e) => e.stopPropagation()}
                                            >
                                                {text}
                                            </TagBadge>
                                        );
                                    })}
                                </Box>
                            );
                        },
                        ...(slotProps?.select || {})
                    }
                }}
                {...props}
            >
                <ListSubheader
                    sx={{
                        position: "sticky",
                        top: 0,
                        zIndex: 2,
                        pt: 1.25,
                        pb: 1,
                        px: 1.5,
                        backgroundColor: "background.paper",
                        backgroundImage: "var(--Paper-overlay)",
                        borderBottom: "1px solid",
                        borderColor: "divider",
                        lineHeight: "normal"
                    }}
                    onKeyDown={(e) => e.stopPropagation()}
                    onClick={(e) => e.stopPropagation()}
                >
                    <TextField
                        size="small"
                        autoFocus
                        fullWidth
                        placeholder={searchPlaceholder}
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key !== "Escape") {
                                e.stopPropagation();
                            }
                        }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchOutlined sx={{fontSize: 18, color: "text.secondary"}} />
                                    </InputAdornment>
                                ),
                                sx: {borderRadius: 1, fontSize: "0.875rem"}
                            }
                        }}
                    />
                </ListSubheader>

                {filteredOptions.length === 0 ? (
                    <MenuItem disabled value="">
                        <Typography variant="body2" sx={{color: "text.secondary", py: 0.5}}>
                            {noOptionsText}
                        </Typography>
                    </MenuItem>
                ) : (
                    filteredOptions.map((opt) => {
                        const optValue = String(typeof opt === "object" ? opt.value : opt);
                        const text = typeof opt === "object" ? opt.label : opt;
                        const disabled = typeof opt === "object" ? opt.disabled : false;
                        const isChecked = selectedValues.includes(optValue);

                        return (
                            <MenuItem key={optValue} value={optValue} disabled={disabled} sx={{py: 0.5}}>
                                <Checkbox size="small" checked={isChecked} sx={{p: 0.5, mr: 1}} />
                                <ListItemText
                                    primary={text}
                                    slotProps={{primary: {sx: {fontSize: "0.875rem"}}}}
                                />
                            </MenuItem>
                        );
                    })
                )}
            </TextField>
        </Box>
    );
};