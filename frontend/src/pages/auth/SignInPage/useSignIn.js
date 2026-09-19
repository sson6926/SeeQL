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
import {DefaultStrings} from "@constants/defaultStrings.js";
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

            const token = authData?.accessToken;

            if (!token) {
                showError(DefaultStrings.AUTH_FAILED);
                return;
            }

            const customUser = authData?.roles ? {
                id: authData.userId,
                roles: authData.roles.map((r) => {
                    const normalized = String(r).toLowerCase().replace(/^role_/, "");
                    return normalized === "user" ? USER_ROLES.STUDENT : normalized;
                }),
                activeRole: (() => {
                    const firstRole = String(authData.roles[0] || "").toLowerCase().replace(/^role_/, "");
                    return firstRole === "user" || !firstRole ? USER_ROLES.STUDENT : firstRole;
                })()
            } : null;

            const user = setAuth(token, customUser);

            if (!user) {
                showError(DefaultStrings.AUTH_FAILED);
                return;
            }

            showSuccess(DefaultStrings.AUTH_SUCCESS);

            const redirectPath = getRedirectPath(user.activeRole);
            navigate(redirectPath || ROOT_PATH, {replace: true});
        } catch (error) {
            const status = error.response?.status;

            if (status >= 500) {
                showError(DefaultStrings.SERVER_ERROR);
            } else {
                showError(DefaultStrings.AUTH_FAILED);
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
        handleSignInSubmit,
        errors,
        loading,
    };
};