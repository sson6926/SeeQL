import {useState, useRef} from "react";
import {useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {login} from "@services/authService.js";
import {useAuthStore} from "@stores/useAuthStore.js";
import {ADMIN_PATHS, ROOT_PATH, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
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
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);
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

    const getRedirectPath = (role) => {
        const normalizedRole = String(role).toLowerCase().replace(/^role_/, "");
        if (normalizedRole === USER_ROLES.ADMIN) {
            return ADMIN_PATHS.DASHBOARD;
        }
        if (normalizedRole === USER_ROLES.TEACHER) {
            return TEACHER_PATHS.DASHBOARD;
        }
        return STUDENT_PATHS.DASHBOARD;
    };

    const handleSignInSubmit = async (formData) => {
        if (isSubmitting.current) return;

        isSubmitting.current = true;
        setLoading(true);

        try {
            showLoadingBackdrop();

            const response = await login(formData);
            const authData = response?.data;

            if (!authData?.accessToken) {
                showError("Có lỗi xảy ra trong quá trình đăng nhập");
                return;
            }

            const user = setAuth(authData.accessToken);

            if (!user || !user.activeRole) {
                showError("Có lỗi xảy ra trong quá trình đăng nhập");
                navigate(ROOT_PATH, {replace: true});
                return;
            }

            showSuccess("Đăng nhập thành công!");

            const redirectPath = getRedirectPath(user.activeRole);
            navigate(redirectPath || ROOT_PATH, {replace: true});
        } catch (_error) {
            showError("Có lỗi xảy ra trong quá trình đăng nhập");
            navigate(ROOT_PATH, {replace: true});
        } finally {
            hideLoadingBackdrop();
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