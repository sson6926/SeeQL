import {useState} from "react";
import {Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, ToggleButton, ToggleButtonGroup, Typography} from "@mui/material";
import {AI_REC_CLASSIFICATION_METRICS, AI_REC_TOP_K, AI_REC_VERSION_VIEW, AI_REC_VERSION_VIEW_OPTIONS} from "@constants/aiConstants.js";
import {RecModelVersionRow} from "./RecModelVersionRow.jsx";

const RANKING_HEADERS = [
    `Precision@${AI_REC_TOP_K}`,
    `Bài phổ biến P@${AI_REC_TOP_K}`,
    "So với bài phổ biến",
    "So với bản đang chạy lúc train"
];

const CLASSIFICATION_HEADERS = AI_REC_CLASSIFICATION_METRICS.map(({label}) => label);

export const RecModelVersionTable = ({models, activatingVersion, onActivate}) => {
    const [view, setView] = useState(AI_REC_VERSION_VIEW.RANKING);
    const isRanking = view === AI_REC_VERSION_VIEW.RANKING;
    const headers = isRanking ? RANKING_HEADERS : CLASSIFICATION_HEADERS;

    return (
        <>
            <Box sx={{display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 2, mb: 1.5, flexWrap: "wrap"}}>
                <Typography variant="caption" sx={{color: "text.secondary", flex: 1, minWidth: 280}}>
                    {isRanking
                        ? "Mỗi phiên bản đo trên tập kiểm tra của lần train đó, nên số tuyệt đối giữa các dòng không so trực tiếp được. Hai cột cuối so mô hình với bài phổ biến và với bản đang chạy tại thời điểm train, trên cùng tập đó; số đã chốt lúc train, không đổi khi kích hoạt bản khác. Màu xanh: hơn có ý nghĩa thống kê (CI95 trên 0)."
                        : "Đo trên tập kiểm tra của lần train đó, Accuracy, F1, Precision và Recall dùng ngưỡng 0.5. AUC train đo trên dữ liệu mô hình đã học."}
                </Typography>
                <ToggleButtonGroup size="small" exclusive value={view} onChange={(_, value) => value && setView(value)}>
                    {AI_REC_VERSION_VIEW_OPTIONS.map(({value, label}) => (
                        <ToggleButton key={value} value={value} sx={{textTransform: "none", px: 1.5}}>{label}</ToggleButton>
                    ))}
                </ToggleButtonGroup>
            </Box>
            <TableContainer sx={{border: "1px solid", borderColor: "divider", borderRadius: 1.5, backgroundColor: "background.paper"}}>
                <Table sx={{"& th, & td": {whiteSpace: "nowrap", py: 1.75}, "& th": {fontWeight: 700}}}>
                    <TableHead>
                        <TableRow>
                            <TableCell>Phiên bản</TableCell>
                            <TableCell align="right">Mẫu thật</TableCell>
                            {headers.map((label) => <TableCell key={label} align="right">{label}</TableCell>)}
                            <TableCell align="center">Trạng thái</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {models.map((model) => (
                            <RecModelVersionRow
                                key={model.version}
                                model={model}
                                view={view}
                                isActivating={activatingVersion === model.version}
                                isBusy={Boolean(activatingVersion)}
                                onActivate={() => onActivate(model.version)}
                            />
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
};
