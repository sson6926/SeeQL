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

const ContestListPage = lazyNamed(() => import("@pages/contests/ContestListPage/ContestListPage.jsx"), "ContestListPage");
const ContestDetailPage = lazyNamed(() => import("@pages/contests/ContestDetailPage/ContestDetailPage.jsx"), "ContestDetailPage");
const ContestLeaderboardPage = lazyNamed(() => import("@pages/contests/ContestLeaderboardPage/ContestLeaderboardPage.jsx"), "ContestLeaderboardPage");
const ContestProblemsManagePage = lazyNamed(() => import("@pages/contests/ContestProblemsManagePage/ContestProblemsManagePage.jsx"), "ContestProblemsManagePage");
const ContestParticipantsManagePage = lazyNamed(() => import("@pages/contests/ContestParticipantsManagePage/ContestParticipantsManagePage.jsx"), "ContestParticipantsManagePage");
const ContestParticipantLogsPage = lazyNamed(() => import("@pages/contests/ContestParticipantLogsPage/ContestParticipantLogsPage.jsx"), "ContestParticipantLogsPage");
const ContestProblemAdminViewPage = lazyNamed(() => import("@pages/contests/ContestProblemAdminViewPage/ContestProblemAdminViewPage.jsx"), "ContestProblemAdminViewPage");
const ContestArenaPage = lazyNamed(() => import("@pages/contests/ContestArenaPage/ContestArenaPage.jsx"), "ContestArenaPage");

export const ContestRoutes = () => (
    <>
        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.ADMIN]} />}>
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
            </Route>
            <Route
                key="admin-contest-focused-routes"
                element={
                    <NavbarLayout
                        navbarConfig={FOCUSED_WORKSPACE_NAVBAR_CONFIG}
                        containerProps={{maxWidth: false, disableGutters: true}}
                        mainSx={{flexGrow: 1, p: {xs: 2, md: 3}}}
                    />
                }
            >
                <Route path={ADMIN_PATHS.CONTESTS_DETAIL} element={<ContestDetailPage />} />
                <Route path={ADMIN_PATHS.CONTESTS_PROBLEMS_MANAGE} element={<ContestProblemsManagePage />} />
                <Route path={ADMIN_PATHS.CONTESTS_PARTICIPANTS_MANAGE} element={<ContestParticipantsManagePage />} />
                <Route path={ADMIN_PATHS.CONTESTS_PARTICIPANT_LOGS} element={<ContestParticipantLogsPage />} />
                <Route path={ADMIN_PATHS.CONTESTS_PROBLEMS_VIEW} element={<ContestProblemAdminViewPage />} />
            </Route>
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.TEACHER]} />}>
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
            </Route>
            <Route
                key="teacher-contest-focused-routes"
                element={
                    <NavbarLayout
                        navbarConfig={FOCUSED_WORKSPACE_NAVBAR_CONFIG}
                        containerProps={{maxWidth: false, disableGutters: true}}
                        mainSx={{flexGrow: 1, p: {xs: 2, md: 3}}}
                    />
                }
            >
                <Route path={TEACHER_PATHS.CONTESTS_DETAIL} element={<ContestDetailPage />} />
                <Route path={TEACHER_PATHS.CONTESTS_PROBLEMS_MANAGE} element={<ContestProblemsManagePage />} />
                <Route path={TEACHER_PATHS.CONTESTS_PARTICIPANTS_MANAGE} element={<ContestParticipantsManagePage />} />
                <Route path={TEACHER_PATHS.CONTESTS_PARTICIPANT_LOGS} element={<ContestParticipantLogsPage />} />
                <Route path={TEACHER_PATHS.CONTESTS_PROBLEMS_VIEW} element={<ContestProblemAdminViewPage />} />
            </Route>
        </Route>

        <Route
            key="public-contest-routes"
            element={
                <NavbarLayout
                    navbarConfig={FOCUSED_WORKSPACE_NAVBAR_CONFIG}
                    containerProps={{maxWidth: false, disableGutters: true}}
                    mainSx={{flexGrow: 1, p: {xs: 2, md: 3}}}
                />
            }
        >
            <Route path="/contests/:slug" element={<ContestDetailPage />} />
            <Route path="/contests/:slug/leaderboard" element={<ContestLeaderboardPage />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={[USER_ROLES.USER]} />}>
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
            </Route>
            <Route
                key="student-contest-focused-routes"
                element={
                    <NavbarLayout
                        navbarConfig={FOCUSED_WORKSPACE_NAVBAR_CONFIG}
                        containerProps={{maxWidth: false, disableGutters: true}}
                        mainSx={{flexGrow: 1, p: {xs: 2, md: 3}}}
                    />
                }
            >
                <Route path={STUDENT_PATHS.CONTESTS_DETAIL} element={<ContestDetailPage />} />
                <Route path={STUDENT_PATHS.CONTESTS_ARENA} element={<ContestArenaPage />} />
            </Route>
        </Route>
    </>
);