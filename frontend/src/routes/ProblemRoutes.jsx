import {Route} from "react-router-dom";
import {ADMIN_PATHS, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {FOCUSED_WORKSPACE_NAVBAR_CONFIG, WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {NavbarLayout} from "@layouts/NavbarLayout.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {ProtectedRoute} from "@routes/guards/ProtectedRoute.jsx";

const ProblemListPage = lazyNamed(() => import("@pages/problems/ProblemListPage/ProblemListPage.jsx"), "ProblemListPage");
const ProblemEditorPage = lazyNamed(() => import("@pages/problems/ProblemEditorPage/ProblemEditorPage.jsx"), "ProblemEditorPage");
const ProblemDetailPage = lazyNamed(() => import("@pages/problems/ProblemDetailPage/ProblemDetailPage.jsx"), "ProblemDetailPage");

export const ProblemRoutes = () => (
    <>
        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]} />}>
            <Route
                key="admin-problem-routes"
                element={
                    <SidebarLayout
                        sidebarSections={ADMIN_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={ADMIN_PATHS.PROBLEMS} element={<ProblemListPage />} />
                <Route path={ADMIN_PATHS.PROBLEMS_ARCHIVE} element={<ProblemListPage isArchivePage />} />
            </Route>
            <Route
                key="admin-problem-detail-route"
                element={
                    <NavbarLayout
                        navbarConfig={FOCUSED_WORKSPACE_NAVBAR_CONFIG}
                        containerProps={{maxWidth: false, disableGutters: true}}
                        mainSx={{flexGrow: 1, p: {xs: 2, md: 3}}}
                    />
                }
            >
                <Route path={ADMIN_PATHS.PROBLEMS_DETAIL} element={<ProblemDetailPage />} />
                <Route path={ADMIN_PATHS.PROBLEMS_CREATE} element={<ProblemEditorPage />} />
                <Route path={ADMIN_PATHS.PROBLEMS_EDIT} element={<ProblemEditorPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.TEACHER]} />}>
            <Route
                key="teacher-problem-routes"
                element={
                    <SidebarLayout
                        sidebarSections={TEACHER_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={TEACHER_PATHS.PROBLEMS} element={<ProblemListPage />} />
                <Route path={TEACHER_PATHS.PROBLEMS_ARCHIVE} element={<ProblemListPage isArchivePage />} />
            </Route>
            <Route
                key="teacher-problem-detail-route"
                element={
                    <NavbarLayout
                        navbarConfig={FOCUSED_WORKSPACE_NAVBAR_CONFIG}
                        containerProps={{maxWidth: false, disableGutters: true}}
                        mainSx={{flexGrow: 1, p: {xs: 2, md: 3}}}
                    />
                }
            >
                <Route path={TEACHER_PATHS.PROBLEMS_DETAIL} element={<ProblemDetailPage />} />
                <Route path={TEACHER_PATHS.PROBLEMS_CREATE} element={<ProblemEditorPage />} />
                <Route path={TEACHER_PATHS.PROBLEMS_EDIT} element={<ProblemEditorPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.USER]} />}>
            <Route
                key="student-problem-routes"
                element={
                    <SidebarLayout
                        sidebarSections={STUDENT_SIDEBAR_SECTIONS}
                        navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={STUDENT_PATHS.PROBLEMS} element={<ProblemListPage />} />
            </Route>
            <Route
                key="student-problem-detail-route"
                element={
                    <NavbarLayout
                        navbarConfig={FOCUSED_WORKSPACE_NAVBAR_CONFIG}
                        containerProps={{maxWidth: false, disableGutters: true}}
                        mainSx={{flexGrow: 1, p: {xs: 2, md: 3}}}
                    />
                }
            >
                <Route path={STUDENT_PATHS.PROBLEMS_DETAIL} element={<ProblemDetailPage showComments />} />
            </Route>
        </Route>
    </>
);
