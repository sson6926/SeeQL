import {NavLinks} from "@ui/navbar/NavLinks.jsx";
import {IconThemeToggle} from "@ui/navbar/ThemeToggle.jsx";
import {NavWidgets} from "@ui/navbar/NavWidgets.jsx";
import {MobileMenuButton} from "@ui/navbar/MobileMenuButton.jsx";
import {AppLogoLockup} from "@ui/img/AppLogoLockup.jsx";

const NAV_RENDERERS = {
    menu: (item, context) => context.isMobileMode ? <MobileMenuButton onClick={context.openDrawer}/> : null,

    logo: () => <AppLogoLockup/>,

    links: (item, context) => !context.isMobileMode ? <NavLinks items={item.items}/> : null,

    widgets: (item, context) => !context.isMobileMode ? <NavWidgets items={item.items}/> : null,

    themeToggle: () => <IconThemeToggle/>,
};

export const renderNavItem = (item, context) => {
    const renderer = NAV_RENDERERS[item.type];

    return renderer ? renderer(item, context) : null;
};
