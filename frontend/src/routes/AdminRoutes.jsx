import {Route} from "react-router-dom";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {ProtectedRoute} from "@routes/guards/ProtectedRoute.jsx";

const PlaygroundAdminPage = lazyNamed(
    () => import("@pages/playground/PlaygroundAdminPage/PlaygroundAdminPage.jsx"),
    "PlaygroundAdminPage"
);
const PlaygroundDatasetEditorPage = lazyNamed(
    () => import("@pages/playground/PlaygroundDatasetEditorPage/PlaygroundDatasetEditorPage.jsx"),
    "PlaygroundDatasetEditorPage"
);
const UserListPage = lazyNamed(() => import("@pages/user/UserListPage/UserListPage.jsx"), "UserListPage");
const AdminStudentPage = lazyNamed(() => import("@pages/user/AdminStudentPage/AdminStudentPage.jsx"), "AdminStudentPage");
const AiModelListPage = lazyNamed(() => import("@pages/ai/AiModelListPage/AiModelListPage.jsx"), "AiModelListPage");
const AiRecommendationPage = lazyNamed(() => import("@pages/ai/AiRecommendationPage/AiRecommendationPage.jsx"), "AiRecommendationPage");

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
                <Route path={ADMIN_PATHS.PLAYGROUND} element={<PlaygroundAdminPage />} />
                <Route path={ADMIN_PATHS.PLAYGROUND_DATASETS_CREATE} element={<PlaygroundDatasetEditorPage />} />
                <Route path={ADMIN_PATHS.PLAYGROUND_DATASETS_EDIT} element={<PlaygroundDatasetEditorPage />} />
                <Route path={ADMIN_PATHS.USERS} element={<UserListPage />} />
                <Route path={ADMIN_PATHS.USERS_DETAIL} element={<AdminStudentPage />} />
                <Route path={ADMIN_PATHS.AI_MODELS} element={<AiModelListPage />} />
                <Route path={ADMIN_PATHS.AI_RECOMMENDATION} element={<AiRecommendationPage />} />
            </Route>
        </Route>
    );
};
