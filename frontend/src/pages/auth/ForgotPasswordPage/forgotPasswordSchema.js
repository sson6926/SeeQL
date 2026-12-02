import {z} from "zod";

export const COOLDOWNS_KEY = "forgot_password_cooldown_s";

export const verifySchema = z.object({
    email: z.email({message: "Email không đúng định dạng"})
        .trim()
        .toLowerCase()
        .min(1, "Vui lòng nhập email"),
    code: z.string().trim()
});

export const resetPasswordSchema = z.object({
    password: z.string()
        .trim()
        .min(8, "Mật khẩu phải tối thiểu 8 ký tự"),
    confirmPassword: z.string()
        .trim()
        .min(1, "Vui lòng xác nhận mật khẩu mới")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"]
});

export const initialForgotPasswordState = {
    step: 1,
    email: "",
    loading: false
};

export const forgotPasswordReducer = (state, action) => {
    switch (action.type) {
        case "START_SUBMIT":
            return {...state, loading: true};
        case "SUBMIT_FAILURE":
            return {...state, loading: false};
        case "SEND_CODE_SUCCESS":
            return {...state, loading: false, email: action.payload.email};
        case "RESTORE_SESSION":
            return {...state, email: action.payload.email};
        case "VERIFY_CODE_SUCCESS":
            return {...state, loading: false, step: 2, email: action.payload.email};
        case "RESET_PASSWORD_SUCCESS":
            return {...state, loading: false};
        default:
            return state;
    }
};
