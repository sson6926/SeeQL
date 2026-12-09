import {Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography} from "@mui/material";
import {AI_REC_CLASSIFICATION_METRICS, AI_REC_TOP_K_METRICS} from "@constants/aiConstants.js";
import {RecModelVersionRow} from "./RecModelVersionRow.jsx";

export const RecModelVersionTable = ({models, activatingVersion, onActivate}) => (
    <>
        <Typography variant="caption" sx={{color: "text.secondary", display: "block", mb: 1}}>
            AUC train đo trên dữ liệu mô hình đã học. Các cột còn lại đo trên tập kiểm tra của chính phiên bản đó, Accuracy, F1, Precision và Recall dùng ngưỡng 0.5.
        </Typography>
        <TableContainer sx={{border: "1px solid", borderColor: "divider", borderRadius: 1.5, backgroundColor: "background.paper"}}>
            <Table size="small" sx={{"& th, & td": {whiteSpace: "nowrap"}, "& th": {fontWeight: 700}}}>
                <TableHead>
                    <TableRow>
                        <TableCell>Phiên bản</TableCell>
                        <TableCell>Train lúc</TableCell>
                        <TableCell align="right">Mẫu thật</TableCell>
                        <TableCell align="right">Mẫu giả lập</TableCell>
                        <TableCell align="right">AUC train</TableCell>
                        {AI_REC_CLASSIFICATION_METRICS.map(({key, label}) => (
                            <TableCell key={key} align="right">{label}</TableCell>
                        ))}
                        {AI_REC_TOP_K_METRICS.map(({key, label}) => (
                            <TableCell key={key} align="right">{label}</TableCell>
                        ))}
                        <TableCell align="center">Trạng thái</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {models.map((model) => (
                        <RecModelVersionRow
                            key={model.version}
                            model={model}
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