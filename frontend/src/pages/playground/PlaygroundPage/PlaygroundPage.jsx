import {useMemo} from "react";
import {useParams} from "react-router-dom";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {ADMIN_SIDEBAR_SECTIONS} from "@configs/sidebar/AdminSidebarConfig.jsx";
import {STUDENT_SIDEBAR_SECTIONS} from "@configs/sidebar/StudentSidebarConfig.jsx";
import {TEACHER_SIDEBAR_SECTIONS} from "@configs/sidebar/TeacherSidebarConfig.jsx";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {PlaygroundWorkspace} from "../PlaygroundWorkspace/PlaygroundWorkspace.jsx";
import {PlaygroundDashboard} from "./components/PlaygroundDashboard.jsx";

const resolveSidebarSections = (activeRole) => {
    const cleanRole = activeRole ? String(activeRole).toLowerCase().replace(/^role_/, "") : "";
    if (cleanRole === "admin") return ADMIN_SIDEBAR_SECTIONS;
    if (cleanRole === "teacher") return TEACHER_SIDEBAR_SECTIONS;
    return STUDENT_SIDEBAR_SECTIONS;
};

export const PlaygroundPage = () => {
    useDocumentTitle("DB Playground");
    const {id} = useParams();
    const {activeRole, user} = useAuth();

    const sidebarSections = useMemo(() => resolveSidebarSections(activeRole), [activeRole]);

    if (id) {
        return <PlaygroundWorkspace key={id} id={id} />;
    }

    return (
        <SidebarLayout sidebarSections={sidebarSections} navbarConfig={WORKSPACE_NAVBAR_CONFIG}>
            <PlaygroundDashboard userId={user?.id} />
        </SidebarLayout>
    );
};
