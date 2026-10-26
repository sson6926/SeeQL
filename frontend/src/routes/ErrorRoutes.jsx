import {Route} from "react-router-dom";
import {ERROR_PATHS} from "@constants/routePaths.js";
import {lazyNamed} from "@utils/routing/lazyNamed.js";
import {NavbarLayout} from "@layouts/NavbarLayout.jsx";

const ErrorPage = lazyNamed(() => import("@pages/public/ErrorPage/ErrorPage.jsx"), "ErrorPage");
import {PUBLIC_NAVBAR_CONFIG} from "@configs/navbar/PublicNavbarConfig.jsx";
import {SCROLL_OFFSET} from "@configs/components/scroll.config.js";

export const ErrorRoutes = () => {
    return (
        <Route
            element={
                <NavbarLayout
                    navbarConfig={PUBLIC_NAVBAR_CONFIG}
                    containerProps={{
                        maxWidth: "lg",
                        sx: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            minHeight: `calc(100vh - ${SCROLL_OFFSET}px)`,
                            py: 4
                        }
                    }}
                />
            }
        >
            <Route path={ERROR_PATHS[403]} element={<ErrorPage errorCode={403} />} />
            <Route path={ERROR_PATHS[404]} element={<ErrorPage errorCode={404} />} />
            <Route path={ERROR_PATHS[500]} element={<ErrorPage errorCode={500} />} />
            <Route path={ERROR_PATHS.MAINTENANCE} element={<ErrorPage errorCode="maintenance" />} />
            <Route path="*" element={<ErrorPage errorCode={404} />} />
        </Route>
    );
};
