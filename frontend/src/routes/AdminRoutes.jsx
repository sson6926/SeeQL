import {Route} from "react-router-dom";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {UserListPage} from "@pages/user/UserListPage/UserListPage.jsx";
import {TopicListPage} from "@pages/admin/TopicListPage/TopicListPage.jsx";
import {TopicDetailPage} from "@pages/admin/TopicDetailPage/TopicDetailPage.jsx";
import {ProfilePage} from "@pages/user/ProfilePage/ProfilePage.jsx";
import {ProtectedRoute} from "@routes/guards/ProtectedRoute.jsx";

export const AdminRoutes = () => {
    return (
        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]} />}>
            <Route
                element={
                    <SidebarLayout
                        sidebarSections={ADMIN_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={ADMIN_PATHS.USERS} element={<UserListPage />} />
                <Route path={ADMIN_PATHS.USERS_DETAIL} element={<ProfilePage />} />
                <Route path={ADMIN_PATHS.TOPICS} element={<TopicListPage />} />
                <Route path={ADMIN_PATHS.TOPICS_DETAIL} element={<TopicDetailPage />} />
            </Route>
        </Route>
    );
};