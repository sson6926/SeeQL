import {Box} from "@mui/material";
import {MarkdownPreview} from "@ui/editor/markdown/MarkdownPreview.jsx";

export const ProblemDescriptionTab = ({problem}) => {
    return (
        <Box sx={{p: 2.5, flex: 1}}>
            <MarkdownPreview
                content={problem?.description || problem?.content || "Chưa có mô tả đề bài."}
                sx={{
                    p: 0,
                    minHeight: "auto",
                    maxHeight: "none",
                    overflowY: "visible",
                    "& > *:first-of-type": {mt: 0}
                }}
            />
        </Box>
    );
};
