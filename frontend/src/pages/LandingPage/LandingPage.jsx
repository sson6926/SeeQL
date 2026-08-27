import {NavbarLayout} from "../../layouts/NavbarLayout.jsx";
import {LANDING_NAV_CONFIG} from "@pages/LandingPage/LandingNavbarConfig.jsx";
import {LandingFooter} from "@pages/LandingPage/LandingFooter.jsx";
import {LandingHeroSection} from "@pages/LandingPage/LandingHeroSection.jsx";
import {LandingFeaturesSection} from "@pages/LandingPage/LandingFeaturesSection.jsx";

export const LandingPage = () => {
    return (
        <NavbarLayout navbarConfig={LANDING_NAV_CONFIG} containerProps={{maxWidth: false, disableGutters: true}}>
            <LandingHeroSection/>
            <LandingFeaturesSection/>
            <LandingFooter/>
        </NavbarLayout>

    );
};
