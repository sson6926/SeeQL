import {useMemo, useState} from "react";
import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControl,
    FormControlLabel,
    Radio,
    RadioGroup,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import {LabelOutlined} from "@mui/icons-material";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const LabelMacroDialog = ({
    open,
    onClose,
    onApply,
    problemCount = 4
}) => {
    const [macroType, setMacroType] = useState("ALPHA");
    const [prefix, setPrefix] = useState("Câu ");
    const [suffix, setSuffix] = useState("");
    const [numberingType, setNumberingType] = useState("NUMERIC");

    const previewList = useMemo(() => {
        const count = Math.min(problemCount || 3, 4);
        const result = [];
        for (let i = 0; i < count; i++) {
            if (macroType === "ALPHA") {
                result.push(i < LETTERS.length ? LETTERS[i] : `P${i + 1}`);
            } else if (macroType === "NUMERIC") {
                result.push(String(i + 1));
            } else {
                const seq = numberingType === "ALPHA"
                    ? (i < LETTERS.length ? LETTERS[i] : `P${i + 1}`)
                    : String(i + 1);
                result.push(`${prefix}${seq}${suffix}`);
            }
        }
        return result.join(", ") + (problemCount > 4 ? ", ..." : "");
    }, [macroType, prefix, suffix, numberingType, problemCount]);

    const handleConfirm = () => {
        onApply({macroType, prefix, suffix, numberingType});
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="xs"
            fullWidth
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 2.5,
                        maxWidth: 480,
                        width: "100%",
                        p: 3,
                        backgroundColor: "background.paper",
                        backgroundImage: "none",
                        border: "1px solid",
                        borderColor: "divider"
                    }
                }
            }}
        >
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    fontWeight: 700,
                    fontSize: "1.125rem",
                    p: 0,
                    mb: 1,
                    color: "text.primary"
                }}
            >
                <LabelOutlined sx={{color: "primary.main", fontSize: 24}} />
                Đánh nhãn tự động
            </DialogTitle>

            <DialogContent sx={{p: 0, mb: 3, display: "flex", flexDirection: "column", gap: 2}}>
                <Typography variant="body2" sx={{color: "text.secondary", mb: 0.5}}>
                    Chọn định dạng nhãn tự động áp dụng đồng loạt cho các bài thi trong đề.
                </Typography>

                <FormControl>
                    <RadioGroup value={macroType} onChange={(e) => setMacroType(e.target.value)}>
                        <FormControlLabel
                            value="ALPHA"
                            control={<Radio size="small" />}
                            label="Bảng chữ cái (A, B, C, D...)"
                            slotProps={{typography: {variant: "body2", fontWeight: 500}}}
                        />
                        <FormControlLabel
                            value="NUMERIC"
                            control={<Radio size="small" />}
                            label="Số thứ tự (1, 2, 3, 4...)"
                            slotProps={{typography: {variant: "body2", fontWeight: 500}}}
                        />
                        <FormControlLabel
                            value="CUSTOM"
                            control={<Radio size="small" />}
                            label="Tùy chỉnh (Tiền tố + Thứ tự + Hậu tố)"
                            slotProps={{typography: {variant: "body2", fontWeight: 500}}}
                        />
                    </RadioGroup>
                </FormControl>

                {macroType === "CUSTOM" && (
                    <Stack spacing={1.5} sx={{pl: 3}}>
                        <TextField
                            size="small"
                            label="Tiền tố (Prefix)"
                            placeholder="Ví dụ: Câu , Bài , Q"
                            value={prefix}
                            onChange={(e) => setPrefix(e.target.value)}
                            fullWidth
                            slotProps={{input: {sx: {borderRadius: 1.5}}}}
                        />
                        <RadioGroup
                            row
                            value={numberingType}
                            onChange={(e) => setNumberingType(e.target.value)}
                        >
                            <FormControlLabel
                                value="NUMERIC"
                                control={<Radio size="small" />}
                                label="Số (1, 2...)"
                                slotProps={{typography: {variant: "caption", fontWeight: 500}}}
                            />
                            <FormControlLabel
                                value="ALPHA"
                                control={<Radio size="small" />}
                                label="Chữ cái (A, B...)"
                                slotProps={{typography: {variant: "caption", fontWeight: 500}}}
                            />
                        </RadioGroup>
                        <TextField
                            size="small"
                            label="Hậu tố (Suffix)"
                            placeholder="Ví dụ: : , . , -CB"
                            value={suffix}
                            onChange={(e) => setSuffix(e.target.value)}
                            fullWidth
                            slotProps={{input: {sx: {borderRadius: 1.5}}}}
                        />
                    </Stack>
                )}

                <Box
                    sx={{
                        p: 1.5,
                        borderRadius: 1.5,
                        bgcolor: "action.hover",
                        border: "1px dashed",
                        borderColor: "divider"
                    }}
                >
                    <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 0.5}}>
                        Xem trước mẫu ({problemCount} bài thi):
                    </Typography>
                    <Typography variant="body2" sx={{fontWeight: 700, color: "primary.main"}}>
                        {previewList}
                    </Typography>
                </Box>
            </DialogContent>

            <DialogActions sx={{p: 0, gap: 1, justifyContent: "flex-end"}}>
                <Button onClick={onClose} color="inherit" sx={{textTransform: "none", fontWeight: 600, borderRadius: 1.5}}>
                    Hủy
                </Button>
                <Button
                    onClick={handleConfirm}
                    variant="contained"
                    color="primary"
                    sx={{textTransform: "none", borderRadius: 1.5, fontWeight: 600, boxShadow: "none"}}
                >
                    Áp dụng
                </Button>
            </DialogActions>
        </Dialog>
    );
};
