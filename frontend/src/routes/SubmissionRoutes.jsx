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

const SubmissionListPage = lazyNamed(() => import("@pages/submissions/SubmissionListPage/SubmissionListPage.jsx"), "SubmissionListPage");

export const SubmissionRoutes = () => (
    <>
        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]} />}>
            <Route
                key="admin-submission-routes"
                element={
                    <SidebarLayout
                        sidebarSections={ADMIN_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={ADMIN_PATHS.SUBMISSIONS} element={<SubmissionListPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.TEACHER, USER_ROLES.ADMIN]} />}>
            <Route
                key="teacher-submission-routes"
                element={
                    <SidebarLayout
                        sidebarSections={TEACHER_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={TEACHER_PATHS.SUBMISSIONS} element={<SubmissionListPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.USER, USER_ROLES.STUDENT, USER_ROLES.TEACHER, USER_ROLES.ADMIN]} />}>
            <Route
                key="student-submission-routes"
                element={
                    <SidebarLayout
                        sidebarSections={STUDENT_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={STUDENT_PATHS.SUBMISSIONS} element={<SubmissionListPage />} />
            </Route>
        </Route>
    </>
);
