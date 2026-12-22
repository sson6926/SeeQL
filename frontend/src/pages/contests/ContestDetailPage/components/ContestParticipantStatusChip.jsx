import {Chip} from "@mui/material";
import {CheckCircleOutlined, RemoveCircleOutlineOutlined} from "@mui/icons-material";
import {CONTEST_PARTICIPANT_STATUS} from "@constants/contestConstants.js";

export const ContestParticipantStatusChip = ({status}) => {
    const isDisqualified = status === CONTEST_PARTICIPANT_STATUS.DISQUALIFIED;

    return (
        <Chip
            icon={isDisqualified ? <RemoveCircleOutlineOutlined sx={{fontSize: 14}} /> : <CheckCircleOutlined sx={{fontSize: 14}} />}
            label={isDisqualified ? "Mất quyền thi" : "Đã đăng ký"}
            color={isDisqualified ? "error" : "success"}
            size="small"
            variant="outlined"
            sx={{borderRadius: 1, fontWeight: 700, fontSize: "0.75rem"}}
        />
    );
};