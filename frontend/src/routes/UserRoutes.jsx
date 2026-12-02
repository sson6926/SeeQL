import {Route} from "react-router-dom";
import {PROFILE_PATH} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {ProtectedRoute} from "@routes/guards/ProtectedRoute.jsx";
import {useAuth} from "@hooks/auth/useAuth.js";

const ProfilePage = lazyNamed(() => import("@pages/user/ProfilePage/ProfilePage.jsx"), "ProfilePage");
const NotificationListPage = lazyNamed(() => import("@pages/notifications/NotificationListPage/NotificationListPage.jsx"), "NotificationListPage");
const NotificationDetailPage = lazyNamed(() => import("@pages/notifications/NotificationDetailPage/NotificationDetailPage.jsx"), "NotificationDetailPage");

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
            navbarConfig={WORKSPACE_NAVBAR_CONFIG}
        />
    );
};

export const UserRoutes = () => (
    <Route element={<ProtectedRoute />}>
        <Route element={<AuthenticatedSidebarLayout />}>
            <Route path={PROFILE_PATH} element={<ProfilePage />} />
            <Route path="/notifications" element={<NotificationListPage />} />
            <Route path="/notifications/:id" element={<NotificationDetailPage />} />
        </Route>
    </Route>
);
