import {Route} from "react-router-dom";
import {ADMIN_PATHS, STUDENT_PATHS, TEACHER_PATHS} from "@constants/routePaths.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {ContestListPage} from "@pages/contests/ContestListPage/ContestListPage.jsx";
import {ContestDetailPage} from "@pages/contests/ContestDetailPage/ContestDetailPage.jsx";

export const ContestRoutes = () => (
    <>
        <Route
            key="admin-contest-routes"
            element={
                <SidebarLayout
                    sidebarSections={ADMIN_SIDEBAR_SECTIONS}
                    navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                />
            }
        >
            <Route path={ADMIN_PATHS.CONTESTS} element={<ContestListPage />} />
            <Route path={ADMIN_PATHS.CONTESTS_DETAIL} element={<ContestDetailPage />} />
        </Route>

        <Route
            key="teacher-contest-routes"
            element={
                <SidebarLayout
                    sidebarSections={TEACHER_SIDEBAR_SECTIONS}
                    navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                />
            }
        >
            <Route path={TEACHER_PATHS.CONTESTS} element={<ContestListPage />} />
            <Route path={TEACHER_PATHS.CONTESTS_DETAIL} element={<ContestDetailPage />} />
        </Route>

        <Route
            key="student-contest-routes"
            element={
                <SidebarLayout
                    sidebarSections={STUDENT_SIDEBAR_SECTIONS}
                    navbarConfig={WORKSPACE_NAVBAR_CONFIG}
                />
            }
        >
            <Route path={STUDENT_PATHS.CONTESTS} element={<ContestListPage />} />
            <Route path={STUDENT_PATHS.CONTESTS_DETAIL} element={<ContestDetailPage />} />
        </Route>
    </>
);
