import {Route} from "react-router-dom";
import {AuthLayout} from "@pages/auth/AuthLayout.jsx";
import {AUTH_PATHS} from "@constants/routePaths.js";
import {SignInPage} from "@pages/auth/SignInPage/SignInPage.jsx";
import {SignUpPage} from "@pages/auth/SignUpPage/SignUpPage.jsx";
import {ForgotPasswordPage} from "@pages/auth/ForgotPasswordPage/ForgotPasswordPage.jsx";

export const AuthRoutes = () => (
    <Route element={<AuthLayout/>}>
        <Route key={"sign-in"} path={AUTH_PATHS.SIGN_IN} element={<SignInPage/>}/>
        <Route key={"sign-up"} path={AUTH_PATHS.SIGN_UP} element={<SignUpPage/>}/>
        <Route key={"forgot-password"} path={AUTH_PATHS.FORGOT_PASSWORD} element={<ForgotPasswordPage/>}/>
    </Route>
);