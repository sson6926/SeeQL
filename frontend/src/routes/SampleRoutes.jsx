import {Route} from "react-router-dom";
import {SampleComponentPage} from "@pages/sample/SampleComponentPage/SampleComponentPage.jsx";
import {SidebarSamplePage} from "@pages/sample/SidebarSamplePage/SidebarSamplePage.jsx";
import {EditorSamplePage} from "@pages/sample/EditorSamplePage/EditorSamplePage.jsx";
import {NavbarLayout} from "@layouts/NavbarLayout";
import {HOME_NAV_CONFIG} from "@pages/auth/homeNavbarConfig.js";

export const SampleRoutes = () => {
    return (
        <Route path={"sample"}>
            <Route
                key={"component"}
                path={"component"}
                element={
                    <NavbarLayout
                        navbarConfig={HOME_NAV_CONFIG} mainSx={{py: 6}}
                        containerProps={{maxWidth: "lg"}}
                    />
                }
            >
                <Route index element={<SampleComponentPage/>}/>
                <Route key={"editor"} path={"editor"} element={<EditorSamplePage/>}/>
            </Route>

            <Route key={"layout"} path={"layout"}>
                <Route key={"sidebar"} path={"sidebar"} element={<SidebarSamplePage/>}/>
            </Route>
        </Route>
    );
};