import {Route} from "react-router-dom";
import {SampleComponentPage} from "@pages/sample/page/SampleComponentPage/SampleComponentPage.jsx";
import {SampleSidebarPage} from "@pages/sample/page/SampleSidebarPage/SampleSidebarPage.jsx";
import {SampleEditorPage} from "@pages/sample/page/SampleEditorPage/SampleEditorPage.jsx";
import {NavbarLayout} from "@layouts/NavbarLayout";
import {PUBLIC_NAVBAR_CONFIG} from "@configs/navbar/PublicNavbarConfig.jsx";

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
