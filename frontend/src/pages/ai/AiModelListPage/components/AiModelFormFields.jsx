import {useState} from "react";
import {FormControlLabel, FormHelperText, Stack, Switch} from "@mui/material";
import {FormInput} from "@ui/form/FormInput.jsx";
import {FormSelect} from "@ui/form/FormSelect.jsx";
import {AI_SAVED_KEY_MASK, AI_TOKEN_PARAMETER_OPTIONS} from "@constants/aiConstants.js";

const TEXT_FIELDS = [
    {key: "name", label: "Tên hiển thị", placeholder: "Tên dễ nhận biết cho quản trị viên"},
    {key: "model_id", label: "Mã mô hình", placeholder: "Mã mô hình theo nhà cung cấp"},
    {key: "base_url", label: "Địa chỉ API", placeholder: "https://api.openai.com/v1"}
];

const SWITCH_FIELDS = [
    {key: "include_usage", label: "Ghi nhận số token đã dùng"},
    {key: "is_active", label: "Cho phép sử dụng"},
    {key: "is_default", label: "Đặt làm mô hình mặc định"}
];

export const AiModelFormFields = ({values, errors, hasSavedKey, onChange}) => {
    const [isKeyFocused, setIsKeyFocused] = useState(false);
    const showSavedKeyMask = hasSavedKey && !isKeyFocused && !values.api_key;

    return (
        <Stack spacing={2}>
            {TEXT_FIELDS.map((field) => (
                <FormInput
                    key={field.key}
                    label={field.label}
                    required
                    value={values[field.key]}
                    onChange={(e) => onChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    error={Boolean(errors[field.key])}
                    helperText={errors[field.key]}
                />
            ))}
            <FormInput
                label="Khóa API"
                type="password"
                required={!hasSavedKey}
                value={showSavedKeyMask ? AI_SAVED_KEY_MASK : values.api_key}
                onChange={(e) => onChange("api_key", e.target.value)}
                onFocus={() => setIsKeyFocused(true)}
                onBlur={() => setIsKeyFocused(false)}
                error={Boolean(errors.api_key)}
                helperText={errors.api_key}
                autoComplete="new-password"
            />
            <FormSelect
                variant="standard"
                label="Tham số giới hạn token"
                options={AI_TOKEN_PARAMETER_OPTIONS}
                value={values.token_parameter}
                onChange={(e) => onChange("token_parameter", e.target.value)}
            />
            <Stack spacing={0.5}>
                {SWITCH_FIELDS.map((field) => (
                    <FormControlLabel
                        key={field.key}
                        control={<Switch size="small" checked={values[field.key]} onChange={(e) => onChange(field.key, e.target.checked)} />}
                        label={field.label}
                        slotProps={{typography: {variant: "body2"}}}
                    />
                ))}
                {errors.is_default && <FormHelperText error>{errors.is_default}</FormHelperText>}
            </Stack>
        </Stack>
    );
};