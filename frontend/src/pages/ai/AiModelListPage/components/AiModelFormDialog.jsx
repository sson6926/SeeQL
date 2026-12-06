import {useState} from "react";
import {Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle} from "@mui/material";
import {SmartToyOutlined} from "@mui/icons-material";
import {AI_LIMITS, AI_MODEL_FORM_INITIAL_VALUES} from "@constants/aiConstants.js";
import {maskApiKey} from "@utils/ai/aiHelpers.js";
import {buildAiModelSchema, buildModelPayload, getFieldErrors, toFormValues} from "../aiModelFormSchema.js";
import {AiModelFormFields} from "./AiModelFormFields.jsx";

const buttonSx = {textTransform: "none", fontWeight: 600, borderRadius: 1.5};

export const AiModelFormDialog = ({open, model, status, onClose, actions}) => {
    const isEditing = Boolean(model);
    const {isSaving, isTesting} = status;
    const {onSave, onTestDraft} = actions;
    const [values, setValues] = useState(() => toFormValues(model, AI_MODEL_FORM_INITIAL_VALUES));
    const [errors, setErrors] = useState({});

    const handleChange = (key, value) => {
        setValues((prev) => ({...prev, [key]: value}));
        setErrors((prev) => ({...prev, [key]: ""}));
    };

    const validate = () => {
        const result = buildAiModelSchema(isEditing).safeParse(values);
        if (!result.success) {
            setErrors(getFieldErrors(result.error));
            return null;
        }
        return result.data;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const data = validate();
        if (data) onSave(model?.id, buildModelPayload(data, isEditing));
    };

    const handleTest = () => {
        const data = validate();
        if (!data) return;
        const {model_id: modelId, base_url: baseUrl, api_key: apiKey, token_parameter: tokenParameter} = data;
        onTestDraft({model_id: modelId, base_url: baseUrl, api_key: apiKey, token_parameter: tokenParameter}, model?.id);
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="ai-model-dialog-title"
            slotProps={{
                paper: {
                    component: "form",
                    onSubmit: handleSubmit,
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 520,
                        width: "100%",
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider"
                    }
                }
            }}
        >
            <DialogTitle
                id="ai-model-dialog-title"
                sx={{display: "flex", alignItems: "center", gap: 1.25, fontWeight: 700, fontSize: "1.125rem", p: 0, mb: 3, color: "text.primary"}}
            >
                <SmartToyOutlined sx={{color: "primary.main", fontSize: 24}} />
                {isEditing ? "Chỉnh sửa mô hình" : "Thêm mô hình"}
            </DialogTitle>
            <DialogContent sx={{p: 0, mb: 3}}>
                <AiModelFormFields
                    values={values}
                    errors={errors}
                    savedKeyHint={maskApiKey(model?.api_key, AI_LIMITS.API_KEY_VISIBLE_LENGTH)}
                    onChange={handleChange}
                />
            </DialogContent>
            <DialogActions sx={{p: 0, gap: 1, justifyContent: "flex-end", flexWrap: "wrap"}}>
                <Button
                    variant="outlined"
                    onClick={handleTest}
                    disabled={isTesting || isSaving}
                    startIcon={isTesting ? <CircularProgress size={14} /> : null}
                    sx={{...buttonSx, mr: "auto"}}
                >
                    Kiểm tra kết nối
                </Button>
                <Button color="inherit" onClick={onClose} disabled={isSaving} sx={buttonSx}>
                    Hủy
                </Button>
                <Button type="submit" variant="contained" color="primary" disabled={isSaving} sx={{...buttonSx, boxShadow: "none"}}>
                    {isSaving ? "Đang lưu..." : "Lưu mô hình"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};