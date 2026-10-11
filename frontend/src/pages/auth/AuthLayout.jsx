import {NavbarLayout} from "@layouts/NavbarLayout.jsx";
import {PUBLIC_NAVBAR_CONFIG} from "@configs/navbar/PublicNavbarConfig.jsx";
import {SCROLL_OFFSET} from "@configs/components/scroll.config.js";
import {getHeroBackgroundStyles} from "@ui/background/heroBackground.js";

export const AuthLayout = () => {
    return (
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
                }
            }}
            mainSx={(theme) => getHeroBackgroundStyles(theme, 0.2)}
        />
    );
};
