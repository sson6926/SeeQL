import {useState} from "react";
import {Box, Button, Card, Collapse, Typography} from "@mui/material";
import {LockResetOutlined} from "@mui/icons-material";
import {ChangePasswordForm} from "./ChangePasswordForm.jsx";

export const ChangePasswordCard = ({onConfirm, loading = false}) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const handleConfirm = async (data) => {
        if (onConfirm) {
            await onConfirm(data);
            setIsExpanded(false);
        }
    };

    return (
        <Card
            elevation={0}
            sx={{
                p: {xs: 2.5, sm: 3},
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper"
            }}
        >
            <Box
                sx={{
                    display: "flex",
                    flexDirection: {xs: "column", sm: "row"},
                    justifyContent: "space-between",
                    alignItems: {xs: "flex-start", sm: "center"},
                    gap: 2
                }}
            >
                <Box>
                    <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                        <LockResetOutlined sx={{color: "primary.main", fontSize: 22}} />
                        <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                            Mật khẩu
                        </Typography>
                    </Box>
                    <Typography variant="body2" sx={{color: "text.secondary", mt: 0.5}}>
                        Nên dùng mật khẩu mạnh tối thiểu 8 ký tự. Sau khi đổi mật khẩu, tất cả thiết bị khác sẽ tự động đăng xuất.
                    </Typography>
                </Box>

                {!isExpanded && (
                    <Button
                        variant="outlined"
                        onClick={() => setIsExpanded(true)}
                        sx={{
                            borderRadius: 1.5,
                            textTransform: "none",
                            fontWeight: 600,
                            flexShrink: 0
                        }}
                    >
                        Đổi mật khẩu
                    </Button>
                )}
            </Box>

            <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                <ChangePasswordForm
                    onConfirm={handleConfirm}
                    onCancel={() => setIsExpanded(false)}
                    loading={loading}
                />
            </Collapse>
        </Card>
    );
};
