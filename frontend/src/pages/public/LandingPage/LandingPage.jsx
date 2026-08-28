import {NavbarLayout} from "../../../layouts/NavbarLayout.jsx";
import {LANDING_NAV_CONFIG} from "@pages/public/LandingPage/LandingNavbarConfig.jsx";
import {LandingFooter} from "@pages/public/LandingPage/LandingFooter.jsx";
import {LandingHeroSection} from "@pages/public/LandingPage/LandingHeroSection.jsx";
import {LandingFeaturesSection} from "@pages/public/LandingPage/LandingFeaturesSection.jsx";

export const LandingPage = () => {
    return (
        <NavbarLayout navbarConfig={LANDING_NAV_CONFIG} containerProps={{maxWidth: false, disableGutters: true}}>
            <LandingHeroSection/>
            <LandingFeaturesSection/>
            <LandingFooter/>
        </NavbarLayout>

    );
};
