import {useState, useRef} from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@hooks/useLoadingBackdrop.js";
import {z} from "zod";

const signInSchema = z.object({
    email: z.email({message: "Email không đúng định dạng"})
        .trim()
        .toLowerCase()
        .min(1, "Vui lòng nhập email"),
    password: z.string()
        .trim()
        .min(8, "Mật khẩu phải tối thiểu 8 ký tự"),
});

export const useSignIn = () => {
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();
    const [loading, setLoading] = useState(false);
    const isSubmitting = useRef(false);
    const {showError, showSuccess} = useAppSnackbar();

    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const handleSignInSubmit = async (data) => {
        if (isSubmitting.current) return;

        isSubmitting.current = true;
        setLoading(true);

        try {
            showLoadingBackdrop();

            await new Promise((resolve) => setTimeout(resolve, 1500));

            showLoadingBackdrop();
            showSuccess("Đăng nhập thành công!");

            setTimeout(() => hideLoadingBackdrop(), 1000);
        } catch (error) {
            const message = error.response?.data?.message || "Đăng nhập thất bại";
            showError(message);
        } finally {
            setLoading(false);
            isSubmitting.current = false;
        }
    };

    return {
        register,
        handleSubmit,
        handleSignInSubmit,
        errors,
        loading,
    };
};