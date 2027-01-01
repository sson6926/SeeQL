import {useMemo} from "react";
import {useParams} from "react-router-dom";
import {WORKSPACE_NAVBAR_CONFIG} from "@configs/navbar/WorkspaceNavbarConfig.jsx";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {SidebarLayout} from "@layouts/SidebarLayout.jsx";
import {resolvePlaygroundSidebarSections} from "../playgroundSidebar.js";
import {PlaygroundWorkspace} from "../PlaygroundWorkspace/PlaygroundWorkspace.jsx";
import {PlaygroundDashboard} from "./components/PlaygroundDashboard.jsx";

export const PlaygroundPage = () => {
    useDocumentTitle("DB Playground");
    const {id} = useParams();
    const {activeRole, user} = useAuth();

    const sidebarSections = useMemo(() => resolvePlaygroundSidebarSections(activeRole), [activeRole]);

    if (id) {
        return <PlaygroundWorkspace key={id} id={id} />;
    }

    return (
        <SidebarLayout sidebarSections={sidebarSections} navbarConfig={WORKSPACE_NAVBAR_CONFIG}>
            <PlaygroundDashboard userId={user?.id} />
        </SidebarLayout>
    );
};
