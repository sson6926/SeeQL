import {Navigate, Outlet} from "react-router-dom";
import {useAuth} from "@hooks/auth/useAuth.js";
import {AUTH_PATHS, ERROR_PATHS} from "@constants/routePaths.js";

export const ProtectedRoute = ({allowedRoles = []}) => {
    const {isAuthenticated, isInitialized, hasAnyRole} = useAuth();

    if (!isInitialized) {
        return null;
    }

    if (!isAuthenticated) {
        return <Navigate to={AUTH_PATHS.SIGN_IN} replace />;
    }

    if (allowedRoles.length > 0 && !hasAnyRole(allowedRoles)) {
        return <Navigate to={ERROR_PATHS[403]} replace />;
    }

    return <Outlet />;
};
