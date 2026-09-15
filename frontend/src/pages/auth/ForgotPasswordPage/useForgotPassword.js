import {useEffect, useReducer, useRef} from "react";
import {useNavigate} from "react-router-dom";
import {useForm, useWatch} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {useAppSnackbar} from "@hooks/useAppSnackbar.js";
import {useLoadingBackdrop} from "@stores/useLoadingBackdropStore.js";
import {useEmailCooldown} from "@hooks/useEmailCooldown.js";
import {z} from "zod";

const COOLDOWNS_KEY = "forgot_password_cooldown_s";

const verifySchema = z.object({
    email: z.email({message: "Email không đúng định dạng"})
        .trim()
        .toLowerCase()
        .min(1, "Vui lòng nhập email"),
    code: z.string().trim(),
});

const resetPasswordSchema = z.object({
    password: z.string()
        .trim()
        .min(8, "Mật khẩu phải tối thiểu 8 ký tự"),
    confirmPassword: z.string()
        .trim()
        .min(1, "Vui lòng xác nhận mật khẩu mới"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Mật khẩu xác nhận không khớp",
    path: ["confirmPassword"],
});

const initialState = {
    step: 1,
    email: "",
    loading: false,
};

const forgotPasswordReducer = (state, action) => {
    switch (action.type) {
        case "START_SUBMIT":
            return {...state, loading: true,};
        case "SUBMIT_FAILURE":
            return {...state, loading: false,};
        case "SEND_CODE_SUCCESS":
            return {...state, loading: false, email: action.payload.email,};
        case "RESTORE_SESSION":
            return {...state, email: action.payload.email,};
        case "VERIFY_CODE_SUCCESS":
            return {...state, loading: false, step: 2, email: action.payload.email,};
        case "RESET_PASSWORD_SUCCESS":
            return {...state, loading: false,};
        default:
            return state;
    }
};

export const useForgotPassword = () => {
    const [state, dispatch] = useReducer(forgotPasswordReducer, initialState);
    const {step, email, loading} = state;
    const isSubmitting = useRef(false);

    const navigate = useNavigate();
    const {showError, showSuccess} = useAppSnackbar();
    const {showLoadingBackdrop, hideLoadingBackdrop} = useLoadingBackdrop();

    const {
        timeLeft: cooldown,
        activeEmail,
        setActiveEmail,
        startCooldown,
        clearCooldown,
        isCooldownActive,
        getEmailTimeLeft,
    } = useEmailCooldown(COOLDOWNS_KEY);

    const verifyForm = useForm({
        resolver: zodResolver(verifySchema),
        defaultValues: {email: "", code: "",},
    });

    const resetForm = useForm({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {password: "", confirmPassword: "",},
    });

    const currentEmailValue = useWatch({
        control: verifyForm.control,
        name: "email",
        defaultValue: "",
    });

    useEffect(() => {
        setActiveEmail(currentEmailValue);
    }, [currentEmailValue, setActiveEmail]);

    useEffect(() => {
        const cooldownsStr = sessionStorage.getItem(COOLDOWNS_KEY);
        if (cooldownsStr) {
            try {
                const cooldowns = JSON.parse(cooldownsStr);
                const active = Object.keys(cooldowns).find((mail) => cooldowns[mail] > Date.now());
                if (active) {
                    dispatch({type: "RESTORE_SESSION", payload: {email: active},});
                    verifyForm.setValue("email", active);
                }
            } catch {
            }
        }
    }, [verifyForm]);

    const isCodeSentToCurrentEmail = (email !== "" && email === currentEmailValue) || isCooldownActive(currentEmailValue);

    useEffect(() => {
        if (!isCodeSentToCurrentEmail) {
            verifyForm.setValue("code", "");
            verifyForm.clearErrors("code");
        }
    }, [isCodeSentToCurrentEmail, verifyForm]);

    const handleSendCodeSubmit = async (e) => {
        if (e) e.preventDefault();

        const isEmailValid = await verifyForm.trigger("email");
        if (!isEmailValid) return;

        const emailValue = verifyForm.getValues("email");

        if (isCooldownActive(emailValue)) {
            const timeLeft = getEmailTimeLeft(emailValue);
            showError(`Vui lòng đợi ${timeLeft} giây trước khi yêu cầu gửi lại mã.`);
            dispatch({
                type: "SEND_CODE_SUCCESS",
                payload: {email: emailValue},
            });
            return;
        }

        if (isSubmitting.current) return;
        isSubmitting.current = true;
        dispatch({type: "START_SUBMIT"});

        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));

            startCooldown(emailValue);
            dispatch({
                type: "SEND_CODE_SUCCESS",
                payload: {email: emailValue},
            });
            showSuccess("Mã xác thực đã được gửi tới email của bạn!");
        } catch (error) {
            const message = error.response?.data?.message || "Gửi mã xác thực thất bại";
            showError(message);
            dispatch({type: "SUBMIT_FAILURE"});
        } finally {
            isSubmitting.current = false;
        }
    };

    const handleResendCode = async () => {
        const targetEmail = currentEmailValue || email;
        if (!targetEmail) {
            showError("Thông tin email không hợp lệ");
            return;
        }

        if (isCooldownActive(targetEmail)) {
            showError("Yêu cầu gửi lại mã đang bị tạm khóa.");
            return;
        }

        if (isSubmitting.current) return;
        isSubmitting.current = true;
        dispatch({type: "START_SUBMIT"});

        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            startCooldown(targetEmail);
            dispatch({type: "SUBMIT_FAILURE"});
            showSuccess("Mã xác thực mới đã được gửi!");
        } catch (error) {
            showError("Gửi lại mã xác thực thất bại");
            dispatch({type: "SUBMIT_FAILURE"});
        } finally {
            isSubmitting.current = false;
        }
    };

    const handleVerifyCodeSubmit = async (data) => {
        if (!data.code || data.code.trim() === "") {
            verifyForm.setError("code", {type: "manual", message: "Vui lòng nhập mã xác thực"});
            return;
        }

        if (isSubmitting.current) return;
        isSubmitting.current = true;
        dispatch({type: "START_SUBMIT"});

        try {
            await new Promise((resolve) => setTimeout(resolve, 1200));

            clearCooldown(data.email);

            dispatch({
                type: "VERIFY_CODE_SUCCESS",
                payload: {email: data.email},
            });
            showSuccess("Xác thực mã thành công!");
        } catch (error) {
            showError("Mã xác thực không chính xác");
            dispatch({type: "SUBMIT_FAILURE"});
        } finally {
            isSubmitting.current = false;
        }
    };

    const handleResetPassword = async (data) => {
        if (isSubmitting.current) return;
        isSubmitting.current = true;
        dispatch({type: "START_SUBMIT"});

        try {
            showLoadingBackdrop();
            await new Promise((resolve) => setTimeout(resolve, 1500));

            dispatch({type: "RESET_PASSWORD_SUCCESS"});
            showSuccess("Đặt lại mật khẩu thành công!");

            setTimeout(() => {
                hideLoadingBackdrop();
                navigate("/auth/sign-in");
            }, 1000);
        } catch (error) {
            const message = error.response?.data?.message || "Đặt lại mật khẩu thất bại";
            showError(message);
            dispatch({type: "SUBMIT_FAILURE"});
        } finally {
            isSubmitting.current = false;
        }
    };

    const isSendDisabled = loading || isCooldownActive(currentEmailValue);

    return {
        step,
        isCodeSent: isCodeSentToCurrentEmail,
        email: email || currentEmailValue,
        cooldown,
        isSendDisabled,
        loading,
        verifyForm,
        resetForm,
        handleSendCodeSubmit,
        handleResendCode,
        handleVerifyCodeSubmit,
        handleResetPassword,
    };
};
