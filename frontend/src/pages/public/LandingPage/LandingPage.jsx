import {useEffect} from "react";
import {useNavigate} from "react-router-dom";
import {NavbarLayout} from "@layouts/NavbarLayout.jsx";
import {LANDING_NAV_CONFIG} from "@pages/public/LandingPage/LandingNavbarConfig.jsx";
import {LandingFooter} from "@pages/public/LandingPage/LandingFooter.jsx";
import {LandingHeroSection} from "@pages/public/LandingPage/LandingHeroSection.jsx";
import {LandingFeaturesSection} from "@pages/public/LandingPage/LandingFeaturesSection.jsx";
import {useAuth} from "@hooks/auth/useAuth.js";
import {useDocumentTitle} from "@hooks/useDocumentTitle.js";
import {getRedirectPathByRole} from "@utils/auth/roleNavigation.js";

export const LandingPage = () => {
    useDocumentTitle("Nền tảng luyện tập truy vấn SQL");

    const {isAuthenticated, activeRole, isInitialized} = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (isInitialized && isAuthenticated) {
            const redirectPath = getRedirectPathByRole(activeRole);
            navigate(redirectPath, {replace: true});
        }
    }, [isInitialized, isAuthenticated, activeRole, navigate]);

    if (!isInitialized) {
        return null;
    }

    return (
        <NavbarLayout navbarConfig={LANDING_NAV_CONFIG} containerProps={{maxWidth: false, disableGutters: true}}>
            <LandingHeroSection/>
            <LandingFeaturesSection/>
            <LandingFooter/>
        </NavbarLayout>
    );
};
