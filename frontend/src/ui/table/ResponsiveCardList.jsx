import {
    Box,
    Card,
    IconButton,
    Typography
} from "@mui/material";
import {Grid} from "@mui/material";
import {MoreVert} from "@mui/icons-material";

export const ResponsiveCardList = ({
    columns = [],
    data = [],
    keyExtractor = (item, index) => item.id || index,
    emptyMessage = "Không có dữ liệu phù hợp.",
    renderCard = null,
    onActionClick = null,
    hasActions = false,
    actionAriaLabel = "Thao tác",
    cardBorderRadius = 1,
    gridProps = {xs: 12, md: 6}
}) => {
    if (data.length === 0) {
        return (
            <Card
                elevation={0}
                sx={{
                    borderRadius: cardBorderRadius,
                    border: "1px solid",
                    borderColor: "divider",
                    backgroundColor: "background.paper",
                    py: 4,
                    textAlign: "center"
                }}
            >
                <Typography variant="body2" sx={{color: "text.secondary"}}>
                    {emptyMessage}
                </Typography>
            </Card>
        );
    }

    return (
        <Grid container spacing={2}>
            {data.map((item, index) => {
                const itemKey = keyExtractor(item, index);

                return (
                    <Grid key={itemKey} size={gridProps}>
                        {renderCard ? (
                            renderCard(item, index, onActionClick)
                        ) : (
                            <Card
                                elevation={0}
                                sx={{
                                    p: 2,
                                    height: "100%",
                                    borderRadius: cardBorderRadius,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    backgroundColor: "background.paper",
                                    position: "relative",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between"
                                }}
                            >
                                {hasActions && onActionClick && (
                                    <IconButton
                                        size="small"
                                        onClick={(e) => onActionClick(e, item)}
                                        aria-label={actionAriaLabel}
                                        sx={{
                                            position: "absolute",
                                            top: 8,
                                            right: 8,
                                            color: "text.secondary"
                                        }}
                                    >
                                        <MoreVert fontSize="small" />
                                    </IconButton>
                                )}

                                <Box sx={{display: "flex", flexDirection: "column", gap: 1, pr: hasActions ? 4 : 0}}>
                                    {columns.map((col) => (
                                        <Box
                                            key={col.id}
                                            sx={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "flex-start",
                                                gap: 1
                                            }}
                                        >
                                            <Typography
                                                variant="caption"
                                                sx={{fontWeight: 600, color: "text.secondary", minWidth: 80}}
                                            >
                                                {col.label}:
                                            </Typography>
                                            <Box sx={{textAlign: "right", flexGrow: 1}}>
                                                {col.render ? col.render(item) : (
                                                    <Typography variant="body2" sx={{color: "text.primary"}}>
                                                        {item[col.id]}
                                                    </Typography>
                                                )}
                                            </Box>
                                        </Box>
                                    ))}
                                </Box>
                            </Card>
                        )}
                    </Grid>
                );
            })}
        </Grid>
    );
};
