import { SearchBar } from "@ui/query/SearchBar.jsx";
import { NotificationsButton } from "@ui/notification/NotificationsButton.jsx";
import { UserProfileMenu } from "@ui/user/UserProfileMenu.jsx";
import { buildNavbarFromItems } from "@configs/navbar/defaultNavbar.js";
import { TEST_BREADCRUMBS } from "./SampleSidebarConfig.jsx";

export const SAMPLE_NAVBAR_WIDGETS = [
    {
        key: "search",
        render: () => <SearchBar placeholder="Tìm kiếm mọi thứ..." shortcut="Ctrl + K" />
    },
    {
        key: "notifications",
        render: () => <NotificationsButton badgeContent={1} />
    },
    {
        key: "profile",
        render: () => <UserProfileMenu />
    }
];

export const SAMPLE_NAVBAR_ITEMS = [
    { type: "menu", position: "left", order: { left: 0 } },
    { type: "breadcrumbs", items: TEST_BREADCRUMBS, position: "left", order: { left: 1 } },
    { type: "widgets", items: SAMPLE_NAVBAR_WIDGETS, position: ["right", "drawer"] },
    {type: "themeToggle", position: "right"},
];

export const SAMPLE_NAVBAR_CONFIG = buildNavbarFromItems(SAMPLE_NAVBAR_ITEMS);
