import {Box, Container, Typography} from "@mui/material";
import {AppLogoLockup} from "@ui/img/AppLogoLockup.jsx";
import {useThemeMode} from "@hooks/useThemeMode.js";
import {alpha} from "@mui/material/styles";

export const LandingFooter = () => {
    const {isDarkMode} = useThemeMode();

    return (
        <Box
            sx={(theme) => ({
                backgroundColor: isDarkMode ? "background.paper" : alpha(theme.palette.primary.main, 0.05),
                py: 6
            })}
        >
            <Container maxWidth="lg" sx={{
                display: 'flex',
                flexDirection: {xs: 'column', md: 'row'},
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 2
            }}>
                <AppLogoLockup/>

                <Typography variant="body2" color="text.secondary">
                    © 2026 SeeQL. Bảo vệ mọi quyền hạn
                </Typography>
            </Container>
        </Box>
    );
};
