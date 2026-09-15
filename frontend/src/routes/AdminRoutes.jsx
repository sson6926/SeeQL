import {Route} from "react-router-dom";
import {ADMIN_PATHS} from "@constants/routePaths.js";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {ADMIN_NAVBAR_CONFIG} from "@configs/navbar/AdminNavbarConfig.jsx";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {ProblemListPage} from "@pages/problems/ProblemListPage/ProblemListPage.jsx";
import {ProblemEditorPage} from "@pages/problems/ProblemEditorPage/ProblemEditorPage.jsx";
import {ProblemDetailPage} from "@pages/problems/ProblemDetailPage/ProblemDetailPage.jsx";

export const AdminRoutes = () => {
    return (
        <Route
            element={
                <SidebarLayout
                    sidebarSections={ADMIN_SIDEBAR_SECTIONS}
                    navbarConfig={ADMIN_NAVBAR_CONFIG}
                />
            }
        >
            <Route path={ADMIN_PATHS.PROBLEMS} element={<ProblemListPage/>}/>
            <Route path={ADMIN_PATHS.PROBLEMS_CREATE} element={<ProblemEditorPage/>}/>
            <Route path={ADMIN_PATHS.PROBLEMS_DETAIL} element={<ProblemDetailPage/>}/>
            <Route path={ADMIN_PATHS.PROBLEMS_EDIT} element={<ProblemEditorPage/>}/>
        </Route>
    );
};