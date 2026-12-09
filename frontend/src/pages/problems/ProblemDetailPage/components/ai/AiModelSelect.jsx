import {MenuItem, Select, Typography} from "@mui/material";

export const AiModelSelect = ({modelPicker, disabled}) => {
    const {models, selectedModelId, onModelChange} = modelPicker;

    if (models.length < 2) return null;

    return (
        <Select
            size="small"
            variant="standard"
            value={selectedModelId || ""}
            onChange={(e) => onModelChange(e.target.value)}
            disabled={disabled}
            disableUnderline
            aria-label="Chọn mô hình LLM"
            sx={{
                maxWidth: 200,
                fontSize: "0.75rem",
                color: "text.secondary",
                "& .MuiSelect-select": {display: "flex", alignItems: "center", py: 0.5, pr: "28px !important"},
                "& .MuiSelect-icon": {right: 4}
            }}
        >
            {models.map((model) => (
                <MenuItem key={model.id} value={model.id}>
                    <Typography variant="body2" noWrap>{model.is_default ? `${model.name} (mặc định)` : model.name}</Typography>
                </MenuItem>
            ))}
        </Select>
    );
};