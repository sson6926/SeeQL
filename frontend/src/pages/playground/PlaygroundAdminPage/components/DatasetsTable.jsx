import {
    Box,
    Chip,
    IconButton,
    Stack,
    Switch,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
    Typography
} from "@mui/material";
import {alpha, useTheme} from "@mui/material/styles";
import {DeleteOutlined, DescriptionOutlined, EditOutlined, LockOutlined} from "@mui/icons-material";
import {DatabaseEngineIcon} from "@ui/icon/DatabaseEngineIcon.jsx";
import {DatasetIcon} from "../../DatasetIcon.jsx";
import {resolveDatasetColor} from "../../datasetVisuals.js";

export const DatasetsTable = ({
    datasets,
    getEngineName,
    togglingKey,
    isOffline,
    onToggleEnabled,
    onEdit,
    onDelete
}) => {
    const theme = useTheme();

    return (
        <TableContainer>
            <Table size="small" sx={{minWidth: 720}}>
                <TableHead>
                    <TableRow sx={{backgroundColor: "action.hover"}}>
                        <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, pl: 2.5}}>
                            Dữ liệu mẫu
                        </TableCell>
                        <TableCell sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25}}>
                            Hệ quản trị &amp; SQL khởi tạo
                        </TableCell>
                        <TableCell align="center" sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, width: 90}}>
                            Thứ tự
                        </TableCell>
                        <TableCell align="center" sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, width: 110}}>
                            Hiển thị
                        </TableCell>
                        <TableCell align="right" sx={{fontWeight: 600, fontSize: "0.75rem", color: "text.secondary", py: 1.25, pr: 2.5, width: 110}}>
                            Thao tác
                        </TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {datasets.map((item) => {
                        const accent = resolveDatasetColor(theme, item.colorKey);
                        const activeEngines = (item.engines || []).filter((eng) => eng.active);
                        const isToggling = togglingKey === item.key;

                        return (
                            <TableRow
                                key={item.key}
                                hover
                                sx={{
                                    "&:last-child td": {borderBottom: 0},
                                    opacity: item.enabled ? 1 : 0.68
                                }}
                            >
                                <TableCell sx={{py: 1.5, pl: 2.5}}>
                                    <Stack direction="row" spacing={1.5} sx={{alignItems: "center"}}>
                                        <Box
                                            sx={{
                                                width: 36,
                                                height: 36,
                                                borderRadius: 1.25,
                                                display: "grid",
                                                placeItems: "center",
                                                flexShrink: 0,
                                                color: accent,
                                                backgroundColor: alpha(accent, 0.12)
                                            }}
                                        >
                                            <DatasetIcon iconKey={item.iconKey} sx={{fontSize: 19}} />
                                        </Box>
                                        <Box sx={{minWidth: 0}}>
                                            <Stack direction="row" spacing={0.75} sx={{alignItems: "center", flexWrap: "wrap"}}>
                                                <Typography variant="body2" sx={{fontWeight: 600}}>
                                                    {item.name}
                                                </Typography>
                                                <Typography
                                                    component="code"
                                                    variant="caption"
                                                    sx={{
                                                        fontFamily: '"JetBrains Mono", monospace',
                                                        fontSize: "0.72rem",
                                                        color: "text.secondary",
                                                        backgroundColor: "action.hover",
                                                        px: 0.75,
                                                        py: 0.1,
                                                        borderRadius: 0.75
                                                    }}
                                                >
                                                    {item.key}
                                                </Typography>
                                                {item.isSystem && (
                                                    <Tooltip title="Dữ liệu mẫu hệ thống (không thể xóa hoặc tắt)">
                                                        <Box
                                                            component="span"
                                                            sx={{
                                                                display: "inline-flex",
                                                                alignItems: "center",
                                                                gap: 0.35,
                                                                px: 0.75,
                                                                py: 0.1,
                                                                borderRadius: 0.75,
                                                                fontSize: "0.68rem",
                                                                fontWeight: 600,
                                                                color: "text.secondary",
                                                                border: "1px solid",
                                                                borderColor: "divider"
                                                            }}
                                                        >
                                                            <LockOutlined sx={{fontSize: 11}} />
                                                            Hệ thống
                                                        </Box>
                                                    </Tooltip>
                                                )}
                                            </Stack>
                                            <Typography
                                                variant="caption"
                                                sx={{color: "text.secondary", display: "block", mt: 0.25}}
                                            >
                                                {item.description || "Không có mô tả"}
                                            </Typography>
                                        </Box>
                                    </Stack>
                                </TableCell>

                                <TableCell sx={{py: 1.5}}>
                                    <Stack direction="row" spacing={0.75} sx={{flexWrap: "wrap", rowGap: 0.75}}>
                                        {activeEngines.length > 0 ? activeEngines.map((eng) => (
                                            <Tooltip
                                                key={eng.engineId}
                                                title={
                                                    eng.hasInitSql
                                                        ? `Đã lưu script khởi tạo trên MinIO (${eng.initSqlKey})`
                                                        : "Khởi tạo database trống (chưa có script SQL)"
                                                }
                                            >
                                                <Chip
                                                    size="small"
                                                    variant="outlined"
                                                    icon={
                                                        <DatabaseEngineIcon
                                                            engine={eng.engineId}
                                                            label={getEngineName(eng.engineId)}
                                                            size={14}
                                                            sx={{ml: 0.5}}
                                                        />
                                                    }
                                                    label={
                                                        <Stack direction="row" spacing={0.5} sx={{alignItems: "center"}}>
                                                            <span>{getEngineName(eng.engineId)}</span>
                                                            {eng.hasInitSql && (
                                                                <DescriptionOutlined sx={{fontSize: 13, color: "success.main"}} />
                                                            )}
                                                        </Stack>
                                                    }
                                                    sx={{
                                                        height: 24,
                                                        fontSize: "0.75rem",
                                                        borderColor: eng.hasInitSql ? alpha(theme.palette.success.main, 0.4) : "divider"
                                                    }}
                                                />
                                            </Tooltip>
                                        )) : (
                                            <Typography variant="caption" sx={{color: "text.secondary"}}>
                                                Chưa chọn engine
                                            </Typography>
                                        )}
                                    </Stack>
                                </TableCell>

                                <TableCell
                                    align="center"
                                    sx={{py: 1.5, fontVariantNumeric: "tabular-nums", color: "text.secondary"}}
                                >
                                    {item.sortOrder}
                                </TableCell>

                                <TableCell align="center" sx={{py: 1.5}}>
                                    <Tooltip
                                        title={
                                            item.isSystem
                                                ? "Dữ liệu mẫu hệ thống luôn được bật"
                                                : item.enabled
                                                    ? "Đang hiển thị với người dùng"
                                                    : "Đang ẩn với người dùng"
                                        }
                                    >
                                        <span>
                                            <Switch
                                                size="small"
                                                checked={Boolean(item.enabled)}
                                                disabled={isOffline || item.isSystem || isToggling}
                                                onChange={(e) => onToggleEnabled(item, e.target.checked)}
                                            />
                                        </span>
                                    </Tooltip>
                                </TableCell>

                                <TableCell align="right" sx={{py: 1.5, pr: 2.5, whiteSpace: "nowrap"}}>
                                    <Tooltip title="Chỉnh sửa dữ liệu mẫu">
                                        <span>
                                            <IconButton
                                                size="small"
                                                disabled={isOffline}
                                                onClick={() => onEdit(item)}
                                            >
                                                <EditOutlined fontSize="small" />
                                            </IconButton>
                                        </span>
                                    </Tooltip>
                                    <Tooltip title={item.isSystem ? "Không thể xóa dữ liệu mẫu hệ thống" : "Xóa dữ liệu mẫu"}>
                                        <span>
                                            <IconButton
                                                size="small"
                                                color="error"
                                                disabled={isOffline || item.isSystem}
                                                onClick={() => onDelete(item)}
                                            >
                                                <DeleteOutlined fontSize="small" />
                                            </IconButton>
                                        </span>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
};
