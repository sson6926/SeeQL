import {Link as RouterLink, useNavigate} from "react-router-dom";
import {ArrowBack, FiberManualRecord, HomeOutlined, Refresh} from "@mui/icons-material";
import {IndicatorBadge} from "@ui/badge/IndicatorBadge.jsx";
import {Box, Button, Typography} from "@mui/material";
import {ROOT_PATH} from "@constants/routePaths.js";

const ERROR_CONFIGS = {
    403: {
        code: "403",
        badge: "Quyền truy cập hạn chế",
        title: "Truy cập bị từ chối",
        description: "Tài nguyên yêu cầu quyền hạn cao hơn để truy cập. Vui lòng quay lại hoặc đăng nhập bằng tài khoản có thẩm quyền.",
        color: "warning"
    },
    404: {
        code: "404",
        badge: "Không tìm thấy nội dung",
        title: "Trang không tồn tại",
        description: "Đường dẫn yêu cầu không tồn tại, đã bị gỡ bỏ hoặc tạm thời không khả dụng. Vui lòng kiểm tra lại địa chỉ URL.",
        color: "primary"
    },
    500: {
        code: "500",
        badge: "Sự cố hệ thống",
        title: "Lỗi máy chủ nội bộ",
        description: "Hệ thống gặp sự cố trong quá trình xử lý dữ liệu. Vui lòng thử lại sau giây lát hoặc liên hệ bộ phận kỹ thuật.",
        color: "error"
    },
    maintenance: {
        code: "503",
        badge: "Hệ thống bảo trì",
        title: "Đang nâng cấp hệ thống",
        description: "Hệ thống đang được bảo trì định kỳ nhằm nâng cao chất lượng dịch vụ và tối ưu hiệu năng. Vui lòng quay lại sau ít phút.",
        color: "info",
        isMaintenance: true
    }
};

export const ErrorPage = ({errorCode = 404}) => {
    const navigate = useNavigate();
    const config = ERROR_CONFIGS[errorCode] || ERROR_CONFIGS[404];

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                py: {xs: 3, sm: 6},
                width: "100%",
                maxWidth: 580,
                mx: "auto"
            }}
        >
            <IndicatorBadge
                indicator={
                    <FiberManualRecord
                        sx={{
                            fontSize: 10,
                            color: `${config.color}.main`,
                            animation: "pulse 2s infinite",
                            "@keyframes pulse": {
                                "0%": {opacity: 1},
                                "50%": {opacity: 0.4},
                                "100%": {opacity: 1}
                            }
                        }}
                    />
                }
                sx={{mb: 2}}
            >
                {config.badge}
            </IndicatorBadge>

            <Typography
                variant="h1"
                sx={{
                    fontWeight: 900,
                    fontSize: {xs: "5rem", sm: "8.5rem", md: "10rem"},
                    lineHeight: 1,
                    letterSpacing: "-4px",
                    fontFamily: "monospace",
                    color: "text.primary",
                    userSelect: "none",
                    mb: 1
                }}
            >
                {config.code}
            </Typography>

            <Typography
                variant="h4"
                sx={{
                    fontWeight: 700,
                    fontSize: {xs: "1.375rem", sm: "2rem"},
                    color: "text.primary",
                    mb: 1.5,
                    letterSpacing: "-0.5px"
                }}
            >
                {config.title}
            </Typography>

            <Typography
                variant="body1"
                sx={{
                    color: "text.secondary",
                    lineHeight: 1.65,
                    maxWidth: 460,
                    mx: "auto",
                    fontSize: {xs: "0.875rem", sm: "1rem"},
                    mb: 4
                }}
            >
                {config.description}
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1.5,
                    width: "auto"
                }}
            >
                {config.isMaintenance ? (
                    <Button
                        variant="outlined"
                        onClick={() => window.location.reload()}
                        startIcon={<Refresh sx={{fontSize: 18}}/>}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            fontWeight: 600,
                            borderColor: "divider",
                            color: "text.primary",
                            px: 3,
                            py: 1,
                            width: {xs: 180, sm: "auto"},
                            "&:hover": {
                                backgroundColor: "action.hover",
                                borderColor: "divider"
                            }
                        }}
                    >
                        Tải lại trang
                    </Button>
                ) : (
                    <Button
                        variant="outlined"
                        onClick={() => navigate(-1)}
                        startIcon={<ArrowBack sx={{fontSize: 18}}/>}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            fontWeight: 600,
                            borderColor: "divider",
                            color: "text.primary",
                            px: 3,
                            py: 1,
                            width: {xs: 180, sm: "auto"},
                            "&:hover": {
                                backgroundColor: "action.hover",
                                borderColor: "divider"
                            }
                        }}
                    >
                        Quay lại
                    </Button>
                )}

                <Button
                    variant="contained"
                    component={RouterLink}
                    to={ROOT_PATH}
                    startIcon={<HomeOutlined sx={{fontSize: 18}}/>}
                    sx={{
                        borderRadius: 1.5,
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        px: 3,
                        py: 1,
                        width: {xs: 180, sm: "auto"}
                    }}
                >
                    Về trang chủ
                </Button>
            </Box>
        </Box>
    );
};
