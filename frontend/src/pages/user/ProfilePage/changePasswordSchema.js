import {z} from "zod";

export const changePasswordSchema = z.object({
    currentPassword: z.string()
        .trim()
        .min(1, "Vui lòng nhập mật khẩu hiện tại"),
    newPassword: z.string()
        .trim()
        .min(8, "Mật khẩu phải tối thiểu 8 ký tự")
        .regex(/[A-Z]/, "Mật khẩu phải chứa ít nhất 1 chữ cái in hoa")
        .regex(/[a-z]/, "Mật khẩu phải chứa ít nhất 1 chữ cái thường")
        .regex(/[0-9]/, "Mật khẩu phải chứa ít nhất 1 chữ số")
        .regex(/[^A-Za-z0-9]/, "Mật khẩu phải chứa ít nhất 1 ký tự đặc biệt"),
    confirmPassword: z.string()
        .trim()
        .min(1, "Vui lòng xác nhận mật khẩu mới")
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"]
}).refine((data) => data.currentPassword !== data.newPassword, {
    message: "Mật khẩu mới không được trùng với mật khẩu hiện tại",
    path: ["newPassword"]
});
