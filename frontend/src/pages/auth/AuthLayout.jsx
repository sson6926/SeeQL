import {NavbarLayout} from "../../layouts/NavbarLayout.jsx";
import {HOME_NAV_CONFIG} from "@pages/auth/homeNavbarConfig.js";
import {SCROLL_OFFSET} from "@constants/scroll.config.js";
import {getHeroBackgroundStyles} from "@ui/background/heroBackground.js";

export const AuthLayout = () => {
    return (
        <NavbarLayout
            navbarConfig={HOME_NAV_CONFIG}
            containerProps={{
                maxWidth: "lg",
                sx: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: `calc(100vh - ${SCROLL_OFFSET}px)`,
                }
            }}
            mainSx={(theme) => getHeroBackgroundStyles(theme, 0.2)}
        />
    );
};
