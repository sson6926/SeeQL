import {Breadcrumbs, Box, Link, Typography} from "@mui/material";
import {Link as RouterLink, useLocation} from "react-router-dom";
import {getBreadcrumbsByPath} from "@utils/navigation/breadcrumbHelper.js";

export const NavBreadcrumbs = ({items, sx = {}, ...props}) => {
    const location = useLocation();
    const breadcrumbItems = items && items.length > 0 ? items : getBreadcrumbsByPath(location.pathname);

    if (!breadcrumbItems || breadcrumbItems.length === 0) return null;

    const currentCrumb = breadcrumbItems[breadcrumbItems.length - 1];

    return (
        <Box sx={{minWidth: 0, overflow: "hidden", display: {xs: "none", sm: "block"}, ...sx}} {...props}>
            <Box sx={{display: {xs: "none", sm: "block", md: "none"}, minWidth: 0}}>
                <Typography
                    variant="body2"
                    title={currentCrumb?.text}
                    sx={{
                        color: "text.primary",
                        fontWeight: 600,
                        fontSize: "0.875rem",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        maxWidth: {sm: 180}
                    }}
                >
                    {currentCrumb?.text}
                </Typography>
            </Box>

            <Breadcrumbs
                aria-label="breadcrumb"
                maxItems={3}
                itemsBeforeCollapse={1}
                itemsAfterCollapse={1}
                sx={{
                    display: {xs: "none", md: "block"},
                    minWidth: 0,
                    "& .MuiBreadcrumbs-ol": {
                        flexWrap: "nowrap",
                        alignItems: "center"
                    },
                    "& .MuiBreadcrumbs-li": {
                        minWidth: 0,
                        overflow: "hidden"
                    }
                }}
            >
                {breadcrumbItems.map((crumb, idx) => {
                    const isLast = idx === breadcrumbItems.length - 1;
                    return isLast ? (
                        <Typography
                            key={idx}
                            variant="body2"
                            title={crumb.text}
                            sx={{
                                color: "text.primary",
                                fontWeight: 600,
                                fontSize: "0.875rem",
                                display: "block",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                maxWidth: {md: 140, lg: 220}
                            }}
                        >
                            {crumb.text}
                        </Typography>
                    ) : (
                        <Link
                            key={idx}
                            component={RouterLink}
                            to={crumb.path}
                            underline="hover"
                            variant="body2"
                            title={crumb.text}
                            sx={{
                                color: "text.secondary",
                                fontSize: "0.875rem",
                                display: "block",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                maxWidth: {md: 100, lg: 160}
                            }}
                        >
                            {crumb.text}
                        </Link>
                    );
                })}
            </Breadcrumbs>
        </Box>
    );
};
