import {Route} from "react-router-dom";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {NavbarLayout} from "@layouts/NavbarLayout";
import {PUBLIC_NAVBAR_CONFIG} from "@configs/navbar/PublicNavbarConfig.jsx";

const SampleComponentPage = lazyNamed(() => import("@pages/sample/page/SampleComponentPage/SampleComponentPage.jsx"), "SampleComponentPage");
const SampleSidebarPage = lazyNamed(() => import("@pages/sample/page/SampleSidebarPage/SampleSidebarPage.jsx"), "SampleSidebarPage");
const SampleEditorPage = lazyNamed(() => import("@pages/sample/page/SampleEditorPage/SampleEditorPage.jsx"), "SampleEditorPage");

export const SampleRoutes = () => {
    return (
        <Route path={"sample"}>
            <Route
                key={"component"}
                path={"component"}
                element={
                    <NavbarLayout
                        navbarConfig={PUBLIC_NAVBAR_CONFIG}
                        mainSx={{py: 6}}
                        containerProps={{maxWidth: "lg"}}
                    />
                }
            >
                <Route index element={<SampleComponentPage />} />
                <Route key={"editor"} path={"editor"} element={<SampleEditorPage />} />
            </Route>

            <Route key={"layout"} path={"layout"}>
                <Route key={"sidebar"} path={"sidebar"} element={<SampleSidebarPage />} />
            </Route>
        </Route>
    );
};
