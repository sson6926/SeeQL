import {useState, useRef} from "react";
import {useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {register as registerUser} from "@services/authService.js";
import {AUTH_PATHS} from "@constants/routePaths.js";
import {z} from "zod";

const signUpSchema = z.object({
    name: z.string()
        .trim()
        .min(1, "Vui lòng nhập họ và tên"),
    email: z.email({message: "Email không đúng định dạng"})
        .trim()
        .toLowerCase()
        .min(1, "Vui lòng nhập email"),
    password: z.string()
        .trim()
        .min(8, "Mật khẩu phải tối thiểu 8 ký tự")
        .regex(/[A-Z]/, "Mật khẩu phải chứa ít nhất 1 chữ cái in hoa")
        .regex(/[a-z]/, "Mật khẩu phải chứa ít nhất 1 chữ cái thường")
        .regex(/[0-9]/, "Mật khẩu phải chứa ít nhất 1 chữ số")
        .regex(/[^A-Za-z0-9]/, "Mật khẩu phải chứa ít nhất 1 ký tự đặc biệt"),
    role: z.string()
        .trim()
        .toUpperCase()
        .min(1, "Vui lòng chọn vai trò"),
});

export const useSignUp = () => {
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const [loading, setLoading] = useState(false);
    const isSubmitting = useRef(false);
    const navigate = useNavigate();
    const {showError, showSuccess} = useAppSnackbar();

    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: "",
        },
    });

    const handleSignUpSubmit = async (formData) => {
        if (isSubmitting.current) return;

        isSubmitting.current = true;
        setLoading(true);

        try {
            showLoadingBackdrop();

            const payload = {
                name: formData.name,
                email: formData.email,
                password: formData.password
            };

            await registerUser(payload);

            showSuccess("Đăng ký tài khoản thành công! Vui lòng đăng nhập để tiếp tục.");
            navigate(AUTH_PATHS.SIGN_IN, {replace: true});
        } catch (error) {
            const status = error.response?.status;
            const resCode = error.response?.data?.code;

            if (status === 409 || resCode === 409) {
                showError("Thông tin tài khoản không hợp lệ. Vui lòng kiểm tra lại.");
            } else if (status >= 500) {
                showError("Hệ thống máy chủ đang gặp sự cố. Vui lòng thử lại sau ít phút.");
            } else {
                showError("Đăng ký không thành công. Vui lòng kiểm tra lại thông tin và thử lại.");
            }
        } finally {
            hideLoadingBackdrop();
            setLoading(false);
            isSubmitting.current = false;
        }
    };

    return {
        register,
        handleSubmit,
        handleSignUpSubmit,
        errors,
        loading,
    };
};
