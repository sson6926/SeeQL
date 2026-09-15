import {useState, useRef} from "react";
import {useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {z} from "zod";

const signUpSchema = z.object({
    firstName: z.string()
        .trim()
        .min(1, "Vui lòng nhập tên"),
    lastName: z.string()
        .trim()
        .min(1, "Vui lòng nhập họ"),
    email: z.email({message: "Email không đúng định dạng"})
        .trim()
        .toLowerCase()
        .min(1, "Vui lòng nhập email"),
    password: z.string()
        .trim()
        .min(8, "Mật khẩu phải tối thiểu 8 ký tự"),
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
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            role: "",
        },
    });

    const handleSignUpSubmit = async (data) => {
        if (isSubmitting.current) return;

        isSubmitting.current = true;
        setLoading(true);

        try {
            showLoadingBackdrop();

            await new Promise((resolve) => setTimeout(resolve, 1500));

            showSuccess("Đăng ký tài khoản thành công!");

            setTimeout(() => {
                hideLoadingBackdrop();
            }, 1000);
        } catch (error) {
            const message = error.response?.data?.message || "Đăng ký thất bại";
            showError(message);
        } finally {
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
