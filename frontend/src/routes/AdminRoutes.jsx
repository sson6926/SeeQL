import {Route} from "react-router-dom";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {ProblemListPage} from "@pages/problems/ProblemListPage/ProblemListPage.jsx";
import {ProblemEditorPage} from "@pages/problems/ProblemEditorPage/ProblemEditorPage.jsx";
import {ProblemDetailPage} from "@pages/problems/ProblemDetailPage/ProblemDetailPage.jsx";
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
                <Route path={ADMIN_PATHS.PROBLEMS} element={<ProblemListPage />} />
                <Route path={ADMIN_PATHS.PROBLEMS_CREATE} element={<ProblemEditorPage />} />
                <Route path={ADMIN_PATHS.PROBLEMS_DETAIL} element={<ProblemDetailPage />} />
                <Route path={ADMIN_PATHS.PROBLEMS_EDIT} element={<ProblemEditorPage />} />
            </Route>
        </Route>
    );
};