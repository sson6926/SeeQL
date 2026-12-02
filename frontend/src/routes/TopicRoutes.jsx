import {Route} from "react-router-dom";
import {ADMIN_PATHS, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {ProtectedRoute} from "@routes/guards/ProtectedRoute.jsx";

const TopicListPage = lazyNamed(() => import("@pages/topic/TopicListPage/TopicListPage.jsx"), "TopicListPage");
const TopicDetailPage = lazyNamed(() => import("@pages/topic/TopicDetailPage/TopicDetailPage.jsx"), "TopicDetailPage");

export const TopicRoutes = () => (
    <>
        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]} />}>
            <Route
                key="admin-topic-routes"
                element={
                    <SidebarLayout
                        sidebarSections={ADMIN_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={ADMIN_PATHS.TOPICS} element={<TopicListPage />} />
                <Route path={ADMIN_PATHS.TOPICS_DETAIL} element={<TopicDetailPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.TEACHER]} />}>
            <Route
                key="teacher-topic-routes"
                element={
                    <SidebarLayout
                        sidebarSections={TEACHER_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={TEACHER_PATHS.TOPICS} element={<TopicListPage />} />
                <Route path={TEACHER_PATHS.TOPICS_DETAIL} element={<TopicDetailPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.USER]} />}>
            <Route
                key="student-topic-routes"
                element={
                    <SidebarLayout
                        sidebarSections={STUDENT_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={STUDENT_PATHS.TOPICS} element={<TopicListPage />} />
                <Route path={STUDENT_PATHS.TOPICS_DETAIL} element={<TopicDetailPage />} />
            </Route>
        </Route>
    </>
);