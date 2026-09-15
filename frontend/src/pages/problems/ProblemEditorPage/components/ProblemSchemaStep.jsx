import {Box, Typography} from "@mui/material";
import {SqlCodeToolbarEditor} from "@ui/editor/code/SqlCodeToolbarEditor.jsx";

export const ProblemSchemaStep = ({schemaSql = "", onChange}) => {
    return (
        <Box sx={{display: "flex", flexDirection: "column", gap: 2}}>
            <Box>
                <Typography variant="h6" sx={{fontWeight: 700}}>
                    Cấu trúc bảng (Database Schema)
                </Typography>
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    Viết các câu lệnh DDL (CREATE TABLE, ALTER TABLE...) để định nghĩa lược đồ cơ sở dữ liệu cho bài toán.
                </Typography>
            </Box>

            <SqlCodeToolbarEditor
                value={schemaSql}
                onChange={(val) => onChange(val || "")}
                height={500}
            />
        </Box>
    );
};
