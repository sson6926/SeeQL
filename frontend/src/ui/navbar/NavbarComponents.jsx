import {NavLinks} from "@ui/navbar/sub-components/NavLinks.jsx";
import {IconThemeToggle} from "@ui/navbar/sub-components/ThemeToggle.jsx";
import {NavWidgets} from "@ui/navbar/sub-components/NavWidgets.jsx";
import {MobileDrawerToggleButton} from "@ui/drawer/mobile-menu/MobileDrawerToggleButton.jsx";
import {AppLogoLockup} from "@ui/img/AppLogoLockup.jsx";
import {NavBreadcrumbs} from "@ui/navbar/sub-components/NavBreadcrumbs.jsx";

const NAV_RENDERERS = {
    menu: (item, context) => context.isMobileMode
        ? <MobileDrawerToggleButton onClick={context.toggleSidebar || context.openDrawer}/> : null,

    logo: () => <AppLogoLockup/>,

    breadcrumbs: (item) => <NavBreadcrumbs items={item.items}/>,

    links: (item, context) => !context.isMobileMode ? <NavLinks items={item.items}/> : null,

    widgets: (item, context) => <NavWidgets items={item.items} isMobile={context.isMobileMode} />,

    themeToggle: () => <IconThemeToggle/>,
};

export const renderNavItem = (item, context) => {
    const renderer = NAV_RENDERERS[item.type];

    return renderer ? renderer(item, context) : null;
};
