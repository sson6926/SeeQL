import {Route} from "react-router-dom";
import {ADMIN_PATHS, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {USER_ROLES} from "@constants/userRoles.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {ADMIN_NAVBAR_CONFIG} from "@configs/navbar/AdminNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {DashboardPage} from "@pages/dashboard/DashboardPage/DashboardPage.jsx";
import {ProtectedRoute} from "@routes/guards/ProtectedRoute.jsx";

export const DashboardRoutes = () => (
    <>
        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]} />}>
            <Route
                element={
                    <SidebarLayout
                        sidebarSections={ADMIN_SIDEBAR_SECTIONS}
                        navbarConfig={ADMIN_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={ADMIN_PATHS.DASHBOARD} element={<DashboardPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.TEACHER]} />}>
            <Route
                element={
                    <SidebarLayout
                        sidebarSections={TEACHER_SIDEBAR_SECTIONS}
                        navbarConfig={ADMIN_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={TEACHER_PATHS.DASHBOARD} element={<DashboardPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.STUDENT]} />}>
            <Route
                element={
                    <SidebarLayout
                        sidebarSections={STUDENT_SIDEBAR_SECTIONS}
                        navbarConfig={ADMIN_NAVBAR_CONFIG}
                    />
                }
            >
                <Route path={STUDENT_PATHS.DASHBOARD} element={<DashboardPage />} />
            </Route>
        </Route>
    </>
);
