import {lazy, Suspense, useState} from "react";
import {Box, Button, Card, CircularProgress, Collapse, Typography} from "@mui/material";
import {LockResetOutlined} from "@mui/icons-material";

const ChangePasswordForm = lazy(() => import("./ChangePasswordForm.jsx"));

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
                <Box sx={{display: "flex", alignItems: "center", gap: 1}}>
                    <LockResetOutlined sx={{color: "primary.main", fontSize: 22}}/>
                    <Typography variant="subtitle1" sx={{fontWeight: 700, color: "text.primary"}}>
                        Đổi mật khẩu
                    </Typography>
                </Box>

                {!isExpanded && <Button
                    variant="contained"
                    onClick={() => setIsExpanded((prev) => !prev)}
                    sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        boxShadow: "none",
                        flexShrink: 0,
                        backgroundColor: "primary.main",
                        color: "primary.contrastText",
                        "&:hover": {
                            backgroundColor: "primary.dark",
                            boxShadow: "none"
                        }
                    }}
                >
                    Đổi mật khẩu
                </Button>
                }
            </Box>

            <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                <Suspense
                    fallback={
                        <Box sx={{display: "flex", justifyContent: "center", py: 3}}>
                            <CircularProgress size={24}/>
                        </Box>
                    }
                >
                    <ChangePasswordForm
                        onConfirm={handleConfirm}
                        onCancel={() => setIsExpanded(false)}
                        loading={loading}
                    />
                </Suspense>
            </Collapse>
        </Card>
    );
};
