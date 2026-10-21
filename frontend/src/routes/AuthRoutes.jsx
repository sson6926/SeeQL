import {Route} from "react-router-dom";
import {AuthLayout} from "@pages/auth/AuthLayout.jsx";
import {AUTH_PATHS} from "@constants/routePaths.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";

const SignInPage = lazyNamed(() => import("@pages/auth/SignInPage/SignInPage.jsx"), "SignInPage");
const SignUpPage = lazyNamed(() => import("@pages/auth/SignUpPage/SignUpPage.jsx"), "SignUpPage");
const ForgotPasswordPage = lazyNamed(() => import("@pages/auth/ForgotPasswordPage/ForgotPasswordPage.jsx"), "ForgotPasswordPage");

export const AuthRoutes = () => (
    <Route element={<AuthLayout/>}>
        <Route key={"sign-in"} path={AUTH_PATHS.SIGN_IN} element={<SignInPage/>}/>
        <Route key={"sign-up"} path={AUTH_PATHS.SIGN_UP} element={<SignUpPage/>}/>
        <Route key={"forgot-password"} path={AUTH_PATHS.FORGOT_PASSWORD} element={<ForgotPasswordPage/>}/>
    </Route>
);