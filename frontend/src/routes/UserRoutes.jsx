import {Route} from "react-router-dom";
import {PROFILE_PATH} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {ADMIN_NAVBAR_CONFIG} from "@configs/navbar/AdminNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {ProfilePage} from "@pages/user/ProfilePage/ProfilePage.jsx";
import {ProtectedRoute} from "@routes/guards/ProtectedRoute.jsx";
import {useAuth} from "@hooks/auth/useAuth.js";

const AuthenticatedSidebarLayout = () => {
    const {activeRole} = useAuth();
    let sidebarSections = STUDENT_SIDEBAR_SECTIONS;
    if (activeRole === USER_ROLES.ADMIN.toLowerCase()) {
        sidebarSections = ADMIN_SIDEBAR_SECTIONS;
    } else if (activeRole === USER_ROLES.TEACHER.toLowerCase()) {
        sidebarSections = TEACHER_SIDEBAR_SECTIONS;
    }

    return (
        <SidebarLayout
            sidebarSections={sidebarSections}
            navbarConfig={ADMIN_NAVBAR_CONFIG}
        />
    );
};

export const UserRoutes = () => (
    <Route element={<ProtectedRoute />}>
        <Route element={<AuthenticatedSidebarLayout />}>
            <Route path={PROFILE_PATH} element={<ProfilePage />} />
        </Route>
    </Route>
);
