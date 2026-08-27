import {Box, Button, Typography} from "@mui/material";
import {ArrowForward, AutoAwesome} from "@mui/icons-material";
import {IndicatorBadge} from "@ui/badge/IndicatorBadge.jsx";
import {alpha} from "@mui/material/styles";

const getBackgroundPattern = ({theme}) => {
    return `
        radial-gradient( circle at 90% 10%, ${alpha(theme.palette.primary.main, 0.2)}, transparent 30%),
        radial-gradient( circle at 10% 90%, ${alpha(theme.palette.primary.main, 0.2)}, transparent 30% ),
        linear-gradient( to right, ${alpha(theme.palette.background.grey, 0.5)} 1px, transparent 1px),
        linear-gradient( to bottom, ${alpha(theme.palette.background.grey, 0.5)} 1px, transparent 1px)
    `
}

export const LandingHeroSection = () => {
    return (
        <Box
            id={"landing"}
            sx={(theme) => ({
                minHeight: "calc(100vh - 60px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "2rem",
                backgroundColor: "background.default",
                backgroundImage: getBackgroundPattern({theme}),
                backgroundSize: "100% 100%, 100% 100%, 40px 40px, 40px 40px",
            })}
        >
            <IndicatorBadge
                indicator={<AutoAwesome fontSize="small" sx={{color: "primary.main"}}/>}
                sx={{mb: 4}}
            >
                Bắt đầu nào
            </IndicatorBadge>

            <Typography
                variant={"h2"}
                sx={{fontWeight: 800, mb: 3, fontSize: {xs: "2.5rem", md: "3.75rem"}, color: "text.primary"}}
            >
                Thành thạo SQL qua <br/> Thực hành chuyên sâu
            </Typography>

            <Typography
                variant={"h6"}
                color="text.secondary"
                sx={{
                    maxWidth: {lg: 800, md: 600, xs: 400},
                    mx: "auto", mb: 5,
                    fontWeight: 400,
                    fontSize: {xs: "1rem", md: "1.2rem"},
                    lineHeight: 1.6
                }}
            >
                Nền tảng chuyên nghiệp dành cho kỹ sư cơ sở dữ liệu và nhà khoa học dữ liệu. Xây dựng, kiểm tra
                và thành thạo các truy vấn phức tạp trong môi trường thực tế, sống động.
            </Typography>

            <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForward/>}
                sx={{px: 4, py: 1.5, fontWeight: 600, borderRadius: 2}}
            >
                Bắt đầu ngay
            </Button>
        </Box>
    )
};