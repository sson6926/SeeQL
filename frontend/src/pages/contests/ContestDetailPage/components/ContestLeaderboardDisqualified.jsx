import {useMemo} from "react";
import {Avatar, Box, Card, Chip, Typography} from "@mui/material";
import {BlockOutlined} from "@mui/icons-material";
import {ResponsiveTable} from "@ui/table/ResponsiveTable.jsx";

export const ContestLeaderboardDisqualified = ({
    disqualifiedList = [],
    leaderboard = []
}) => {
    const tableData = useMemo(() => {
        return disqualifiedList.map((item) => {
            const matched = leaderboard.find((l) => Number(l.userId) === Number(item.userId || item.id));
            const score = matched?.score ?? item.score ?? 0;
            const solvedCount = matched?.solvedCount ?? item.solvedCount ?? 0;
            return {
                ...item,
                score,
                solvedCount
            };
        });
    }, [disqualifiedList, leaderboard]);

    const columns = useMemo(() => [
        {
            id: "name",
            label: "Thí sinh",
            sortable: false,
            render: (item) => (
                <Box sx={{display: "flex", alignItems: "center", gap: 1.5}}>
                    <Avatar sx={{width: 30, height: 30, fontSize: 12, bgcolor: "error.main"}}>
                        {item.name?.charAt(0) || "U"}
                    </Avatar>
                    <Box sx={{minWidth: 0}}>
                        <Typography variant="body2" sx={{fontWeight: 600}}>
                            {item.name || "Thí sinh"}
                        </Typography>
                        <Typography variant="caption" sx={{color: "text.secondary"}}>
                            {item.email || "—"}
                        </Typography>
                    </Box>
                </Box>
            )
        },
        {
            id: "solvedCount",
            label: "Số bài đã làm",
            align: "center",
            sortable: false,
            render: (item) => (
                <Typography variant="body2" sx={{fontWeight: 600}}>
                    {item.solvedCount} bài
                </Typography>
            )
        },
        {
            id: "score",
            label: "Điểm số",
            align: "center",
            sortable: false,
            render: (item) => (
                <Typography variant="body2" sx={{fontWeight: 700, color: "error.main"}}>
                    {item.score}
                </Typography>
            )
        },
        {
            id: "status",
            label: "Trạng thái",
            align: "right",
            sortable: false,
            render: () => (
                <Chip
                    size="small"
                    color="error"
                    variant="outlined"
                    label="Đã truất quyền thi"
                    sx={{fontWeight: 700, fontSize: "0.75rem", borderRadius: 1}}
                />
            )
        }
    ], []);

    if (!disqualifiedList || disqualifiedList.length === 0) return null;

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 1.5,
                border: "1px solid",
                borderColor: "divider",
                backgroundColor: "background.paper",
                overflow: "hidden"
            }}
        >
            <Box sx={{p: 2, borderBottom: "1px solid", borderColor: "divider", display: "flex", alignItems: "center", gap: 1}}>
                <BlockOutlined sx={{fontSize: 20, color: "error.main"}} />
                <Typography variant="subtitle1" sx={{fontWeight: 700, color: "error.main"}}>
                    Danh sách thí sinh bị hủy quyền thi ({disqualifiedList.length})
                </Typography>
            </Box>
            <ResponsiveTable
                columns={columns}
                data={tableData}
                keyExtractor={(item) => item.id || item.userId}
                tableMinWidth={500}
            />
        </Card>
    );
};
