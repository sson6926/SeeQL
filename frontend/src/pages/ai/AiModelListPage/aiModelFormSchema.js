import {z} from "zod";
import {AI_LIMITS, AI_TOKEN_PARAMETER_OPTIONS} from "@constants/aiConstants.js";

const HTTP_URL_PATTERN = /^https?:\/\/[^\s/?#@]+[^\s?#]*$/;

export const buildAiModelSchema = (isEditing) => z.object({
    name: z.string()
        .trim()
        .min(1, "Tên hiển thị không được để trống")
        .max(AI_LIMITS.MODEL_TEXT_MAX_LENGTH, "Tên hiển thị quá dài"),
    model_id: z.string()
        .trim()
        .min(1, "Mã mô hình không được để trống")
        .max(AI_LIMITS.MODEL_TEXT_MAX_LENGTH, "Mã mô hình quá dài"),
    base_url: z.string()
        .trim()
        .max(AI_LIMITS.MODEL_URL_MAX_LENGTH, "Địa chỉ API quá dài")
        .regex(HTTP_URL_PATTERN, "Địa chỉ API phải bắt đầu bằng http hoặc https và không chứa tham số"),
    api_key: isEditing
        ? z.string().trim().max(AI_LIMITS.MODEL_URL_MAX_LENGTH, "Khóa API quá dài")
        : z.string().trim().min(1, "Khóa API không được để trống").max(AI_LIMITS.MODEL_URL_MAX_LENGTH, "Khóa API quá dài"),
    token_parameter: z.enum(AI_TOKEN_PARAMETER_OPTIONS.map((option) => option.value)),
    include_usage: z.boolean(),
    is_active: z.boolean(),
    is_default: z.boolean()
}).refine((values) => !values.is_default || values.is_active, {
    message: "Mô hình mặc định phải đang được bật",
    path: ["is_default"]
});

export const getFieldErrors = (zodError) => Object.fromEntries(
    zodError.issues.map((issue) => [issue.path[0], issue.message])
);

export const buildModelPayload = (values, isEditing) => {
    const {api_key: apiKey, ...rest} = values;
    return isEditing && !apiKey ? rest : values;
};

export const toFormValues = (model, initialValues) => (model ? {
    name: model.name,
    model_id: model.model_id,
    base_url: model.base_url,
    api_key: "",
    token_parameter: model.token_parameter,
    include_usage: model.include_usage,
    is_active: model.is_active,
    is_default: model.is_default
} : initialValues);