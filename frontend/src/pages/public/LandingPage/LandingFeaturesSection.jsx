import {Box, Container, Grid, Typography} from "@mui/material";
import {alpha} from "@mui/material/styles";
import {AutoAwesome, EmojiEvents, Storage, Terminal} from '@mui/icons-material';
import {FeatureCard} from "@ui/card/FeatureCard.jsx";
import {CodeViewerMockup} from "@ui/code/CodeViewerMockup.jsx";

export const LandingFeaturesSection = () => {
    return (
        <Box id="about" sx={{py: {xs: 8, md: 12}, backgroundColor: 'background.default'}}>
            <Container maxWidth="lg">
                <Box sx={{textAlign: 'center', mb: 8}}>
                    <Typography
                        variant={"h2"}
                        sx={{fontWeight: 800, mb: 3, fontSize: {xs: '2.5rem', md: '3.75rem'}, color: "text.primary"}}
                    >
                        Nền tảng toàn diện cho luyện tập SQL
                    </Typography>

                    <Typography
                        variant={"h6"}
                        color="text.secondary"
                        sx={{
                            maxWidth: {lg: 800, md: 600, xs: 400},
                            mx: 'auto',
                            mb: 5,
                            fontWeight: 400,
                            fontSize: {xs: '1rem', md: '1.2rem'},
                            lineHeight: 1.6
                        }}
                    >
                        Từ việc rèn luyện qua các bài tập thực tế, cọ xát trong các cuộc thi, cho đến sự đồng hành của
                        Trợ lý AI, SeeQL mang đến trải nghiệm học tập trọn vẹn nhất.
                    </Typography>
                </Box>

                <Grid container spacing={4} sx={{width: '100%'}}>
                    <Grid size={{xs: 12, md: 7}}>
                        <FeatureCard
                            icon={<Terminal/>}
                            title="Hệ thống bài tập đa dạng"
                            description="Hàng trăm bài tập từ cơ bản đến nâng cao. Viết, thực thi và chấm điểm truy vấn SQL trực tiếp trên trình duyệt với cơ sở dữ liệu thật."
                        >
                            <CodeViewerMockup>
                                <Box component="span"
                                     sx={{color: 'text.primary', fontWeight: 700}}>SELECT</Box> user_id,{' '}
                                <Box component="span"
                                     sx={{color: 'text.primary', fontWeight: 700}}>COUNT</Box>(solved){' '}
                                <Box component="span" sx={{color: 'text.primary', fontWeight: 700}}>as</Box> total{'\n'}
                                <Box component="span"
                                     sx={{color: 'text.primary', fontWeight: 700}}>FROM</Box> challenges{'\n'}
                                <Box component="span" sx={{color: 'text.primary', fontWeight: 700}}>GROUP
                                    BY</Box> user_id{'\n'}
                                <Box component="span" sx={{color: 'text.primary', fontWeight: 700}}>ORDER
                                    BY</Box> total{' '}
                                <Box component="span" sx={{color: 'text.primary', fontWeight: 700}}>DESC</Box>;
                            </CodeViewerMockup>
                        </FeatureCard>
                    </Grid>

                    <Grid size={{xs: 12, md: 5}}>
                        <FeatureCard
                            icon={<EmojiEvents/>}
                            title="Thi đấu và Xếp hạng"
                            description="Tham gia các cuộc thi định kỳ, so tài kỹ năng viết truy vấn với các lập trình viên khác và ghi tên lên bảng xếp hạng."
                        >
                            <Box
                                sx={(theme) => ({
                                    mt: 3,
                                    p: 3,
                                    backgroundColor: alpha(theme.palette.warning.main, 0.1),
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: alpha(theme.palette.warning.main, 0.3),
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 1.5
                                })}
                            >
                                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <Typography variant="body2" sx={{fontWeight: 700, color: 'warning.dark'}}>
                                        #1 Alex_Data
                                    </Typography>
                                    <Typography variant="body2" sx={{fontWeight: 600, color: 'warning.main'}}>
                                        2450 pts
                                    </Typography>
                                </Box>
                                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <Typography variant="body2" sx={{fontWeight: 600, color: 'text.primary'}}>
                                        #2 Sarah_SQL
                                    </Typography>
                                    <Typography variant="body2" sx={{fontWeight: 600, color: 'text.secondary'}}>
                                        2310 pts
                                    </Typography>
                                </Box>
                                <Box sx={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                                    <Typography variant="body2" sx={{fontWeight: 600, color: 'text.primary'}}>
                                        #3 CodeNinja
                                    </Typography>
                                    <Typography variant="body2" sx={{fontWeight: 600, color: 'text.secondary'}}>
                                        2180 pts
                                    </Typography>
                                </Box>
                            </Box>
                        </FeatureCard>
                    </Grid>

                    <Grid size={{xs: 12, md: 5}}>
                        <FeatureCard
                            icon={<Storage/>}
                            title="Môi trường thực tế"
                            description="Tương tác với các cấu trúc cơ sở dữ liệu phức tạp, dữ liệu lớn và các bài toán kinh doanh sát với thực tiễn doanh nghiệp."
                        >
                            <Box
                                sx={(theme) => ({
                                    mt: 3,
                                    p: 3,
                                    backgroundColor: alpha(theme.palette.primary.main, 0.08),
                                    borderRadius: 2,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 2
                                })}
                            >
                                <Box
                                    sx={(theme) => ({
                                        px: 2,
                                        py: 1,
                                        backgroundColor: 'background.paper',
                                        borderRadius: 1,
                                        border: '1px solid',
                                        borderColor: alpha(theme.palette.primary.main, 0.3),
                                        fontWeight: 600,
                                        fontSize: '0.875rem'
                                    })}
                                >
                                    Users
                                </Box>

                                <Box sx={{width: 24, height: 2, backgroundColor: 'primary.main'}}/>

                                <Box
                                    sx={{
                                        px: 2,
                                        py: 1,
                                        backgroundColor: 'background.paper',
                                        borderRadius: 1,
                                        border: '1px solid',
                                        borderColor: 'primary.main',
                                        color: 'primary.main',
                                        fontWeight: 600,
                                        fontSize: '0.875rem'
                                    }}
                                >
                                    Transactions
                                </Box>
                            </Box>
                        </FeatureCard>
                    </Grid>

                    <Grid size={{xs: 12, md: 7}}>
                        <FeatureCard
                            icon={<AutoAwesome/>}
                            title="Trợ lý AI hỗ trợ học tập"
                            description="Mắc kẹt với một câu truy vấn khó? AI tích hợp sẵn sẽ gợi ý hướng giải quyết, giải thích lỗi sai và giúp bạn tối ưu hóa code lập tức."
                        >
                            <Box
                                sx={(theme) => ({
                                    mt: 3,
                                    p: 2.5,
                                    backgroundColor: alpha(theme.palette.success.main, 0.1),
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: alpha(theme.palette.success.main, 0.3),
                                    display: 'flex',
                                    gap: 2,
                                    alignItems: 'flex-start'
                                })}
                            >
                                <Box
                                    sx={{
                                        width: 32,
                                        height: 32,
                                        borderRadius: '50%',
                                        backgroundColor: 'success.main',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0
                                    }}
                                >
                                    <AutoAwesome sx={{color: 'white', fontSize: 18}}/>
                                </Box>
                                <Typography
                                    variant="body2"
                                    sx={{color: 'text.primary', lineHeight: 1.6, fontWeight: 500}}
                                >
                                    Lỗi "GROUP BY" xảy ra vì bạn đã SELECT một cột không nằm trong mệnh đề GROUP BY. Hãy
                                    thử thêm cột <strong>user_name</strong> vào GROUP BY hoặc sử dụng một hàm tập hợp
                                    nhé.
                                </Typography>
                            </Box>
                        </FeatureCard>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};