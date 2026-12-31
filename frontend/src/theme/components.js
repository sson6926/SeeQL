import {alpha} from "@mui/material/styles";

export const components = {
    MuiCssBaseline: {
        styleOverrides: {
            html: {
                scrollbarGutter: "stable",
            },
            "*::-webkit-scrollbar": {
                width: "4px !important",
                height: "4px !important",
            },
            "*::-webkit-scrollbar-track": {
                backgroundColor: "transparent !important",
            },
            "*::-webkit-scrollbar-thumb": {
                backgroundColor: "rgba(148, 163, 184, 0.3) !important",
                borderRadius: "99px !important",
            },
            "*::-webkit-scrollbar-thumb:hover": {
                backgroundColor: "rgba(148, 163, 184, 0.6) !important",
            },
        },
    },
    MuiButton: {
        styleOverrides: {
            root: {
                textTransform: "none",
                borderRadius: 8,
                boxShadow: "none",
                whiteSpace: "nowrap",
                flexShrink: 0,
                "&:hover": {boxShadow: "none"},
                "&:active": {boxShadow: "none"},
            },
            sizeSmall: {
                minHeight: 30,
                fontSize: "0.8125rem",
                padding: "4px 10px",
            },
            sizeMedium: {
                minHeight: 38,
                fontSize: "0.875rem",
                padding: "6px 16px",
            },
            outlinedPrimary: ({theme}) => ({
                color: theme.palette.mode === "dark" ? (theme.palette.primary.light || "#93c5fd") : theme.palette.primary.main,
                borderColor: theme.palette.mode === "dark" ? (theme.palette.primary.light || "#93c5fd") : undefined,
                fontWeight: 600,
                "&:hover": {
                    borderColor: theme.palette.mode === "dark" ? (theme.palette.primary.light || "#93c5fd") : theme.palette.primary.dark,
                    backgroundColor: theme.palette.mode === "dark" ? alpha(theme.palette.primary.light || "#93c5fd", 0.08) : alpha(theme.palette.primary.main, 0.04),
                }
            }),
        },
    },

    MuiTabs: {
        defaultProps: {
            scrollButtons: "auto",
        },
        styleOverrides: {
            indicator: ({theme}) => ({
                backgroundColor: theme.palette.mode === "dark" ? (theme.palette.primary.light || "#93c5fd") : theme.palette.primary.main,
            }),
        },
    },

    MuiTab: {
        styleOverrides: {
            root: ({theme}) => ({
                "&.Mui-selected": {
                    color: theme.palette.mode === "dark" ? (theme.palette.primary.light || "#93c5fd") : theme.palette.primary.main,
                    "& .MuiSvgIcon-root": {
                        color: theme.palette.mode === "dark" ? (theme.palette.primary.light || "#93c5fd") : theme.palette.primary.main,
                    },
                },
            }),
        },
    },

    MuiLink: {
        styleOverrides: {
            root: ({theme}) => ({
                color: theme.palette.mode === "dark" ? (theme.palette.primary.light || "#93c5fd") : theme.palette.primary.main,
            }),
        },
    },

    MuiSvgIcon: {
        styleOverrides: {
            colorPrimary: ({theme}) => ({
                color: theme.palette.mode === "dark" ? (theme.palette.primary.light || "#93c5fd") : theme.palette.primary.main,
            }),
        },
    },

    MuiDialog: {
        styleOverrides: {
            root: {
                "& .MuiBackdrop-root": {
                    backdropFilter: "blur(6px)",
                    backgroundColor: "rgba(0, 0, 0, 0.6)",
                },
            },
        },
    },

    MuiDialogActions: {
        styleOverrides: {
            root: {
                padding: "16px 24px",
            },
        },
    },

    MuiAlert: {
        styleOverrides: {
            root: ({ownerState, theme}) => {
                const severity = ownerState?.severity || "info";
                const alertColors = theme.palette.alert;

                if (!alertColors) {
                    return {};
                }

                const current = alertColors[severity] || alertColors.info;

                return {
                    border: "none",
                    backgroundColor: `${current.backgroundColor} !important`,
                    color: `${current.color} !important`,
                    "& .MuiAlertTitle-root": {
                        color: `${current.color} !important`
                    },
                    "& .MuiAlert-icon": {
                        color: `${current.iconColor} !important`
                    }
                };
            }
        },
    },

    MuiTextField: {
        defaultProps: {
            variant: "outlined",
            size: "small",
        },
    },

    MuiInput: {
        styleOverrides: {
            input: ({theme}) => ({
                fontSize: "0.875rem",
                "&:-webkit-autofill": {
                    WebkitBoxShadow: `0 0 0 1000px ${theme.palette.background.paper} inset !important`,
                    WebkitTextFillColor: `${theme.palette.text.primary} !important`,
                    transition: "background-color 5000s ease-in-out 0s",
                },
            }),
        },
    },

    MuiOutlinedInput: {
        styleOverrides: {
            root: ({theme}) => {
                const inputColors = theme.palette.input;

                return {
                    borderRadius: "0.375rem",
                    backgroundColor: inputColors?.backgroundColor || "transparent",
                    "&.MuiInputBase-sizeSmall:not(.MuiInputBase-multiline)": {
                        height: 38,
                    },

                    "& fieldset": {
                        borderColor: inputColors?.borderColor || theme.palette.divider,
                    },

                    "&:hover fieldset": {
                        borderColor: inputColors?.hoverBorderColor || theme.palette.text.secondary,
                    },

                    "&.Mui-focused fieldset": {
                        borderColor: theme.palette.primary.main,
                        boxShadow: `0 0 0 0.25rem ${alpha(theme.palette.primary.main, 0.25)}`,
                    },
                };
            },

            input: ({theme}) => ({
                padding: "0.375rem 0.75rem",
                fontSize: "0.875rem",
                "&.MuiInputBase-inputSizeSmall:not(.MuiInputBase-inputMultiline)": {
                    height: "100%",
                    boxSizing: "border-box",
                    padding: "0 0.75rem",
                },
                "&:-webkit-autofill": {
                    WebkitBoxShadow: `0 0 0 1000px ${theme.palette.background.paper} inset !important`,
                    WebkitTextFillColor: `${theme.palette.text.primary} !important`,
                    transition: "background-color 5000s ease-in-out 0s",
                },
            }),
        },
    },

    MuiInputLabel: {
        styleOverrides: {
            root: {
                fontSize: "0.875rem",
            },
        },
    },

    MuiFormHelperText: {
        styleOverrides: {
            root: {
                position: "absolute",
                bottom: "-18px",
                left: 0,
                margin: 0,
                fontSize: "0.75rem",
            },
        },
    },

    MuiMenuItem: {
        styleOverrides: {
            root: {
                fontSize: "0.875rem",
            },
        },
    },

    MuiSelect: {
        defaultProps: {
            MenuProps: {
                slotProps: {
                    paper: {
                        sx: {
                            maxHeight: 280,
                            overflowY: "auto",
                        },
                    },
                },
            },
        },
        styleOverrides: {
            select: {
                "&.MuiInputBase-inputSizeSmall": {
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    boxSizing: "border-box",
                    paddingTop: 0,
                    paddingBottom: 0,
                    paddingLeft: "0.75rem",
                    paddingRight: "28px !important",
                },
            },
            icon: {
                right: 7,
            },
        },
    },

    MuiTabScrollButton: {
        styleOverrides: {
            root: {
                width: 32,
                transition: "opacity 0.2s ease",
                "&.Mui-disabled": {
                    opacity: 0.35,
                },
            },
        },
    },
};
