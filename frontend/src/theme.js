import {alpha, createTheme} from "@mui/material/styles";

const baseThemeOptions = {
    typography: {
        fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    borderRadius: 8,
                    boxShadow: "none",
                    "&:hover": {boxShadow: "none"},
                    "&:active": {boxShadow: "none"},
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
                root: {
                    borderRadius: 8,
                },
                filledSuccess: {
                    color: "#fff",
                },
                filledInfo: {
                    color: "#fff",
                },
                filledWarning: {
                    color: "#fff",
                },
                filledError: {
                    color: "#fff",
                },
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
                root: ({theme}) => ({
                    borderRadius: "0.375rem",

                    "& fieldset": {
                        borderColor: "#ced4da",
                    },

                    "&:hover fieldset": {
                        borderColor: "#b6bcc2",
                    },

                    "&.Mui-focused fieldset": {
                        borderColor: theme.palette.primary.main,
                        boxShadow: `0 0 0 0.25rem ${alpha(theme.palette.primary.main, 0.25)}`,
                    },

                    ...(theme.palette.mode === "dark" && {
                        "& fieldset": {borderColor: "#495057"},
                        backgroundColor: "#2c2c2c",
                    }),
                }),

                input: ({theme}) => ({
                    padding: "0.375rem 0.75rem",
                    fontSize: "0.875rem",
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
    },
};

export const lightTheme = createTheme({
    ...baseThemeOptions,
    palette: {
        mode: "light",
        primary: {
            main: "#0558f5",
        },
        background: {
            default: "#ffffff",
            paper: "#ffffff",
            paper2: "#f6f6f6",
            grey: "#ececec",
        },
        grey: {
            outline: "rgba(0, 0, 0, 0.2)",
        }
    },
});

export const darkTheme = createTheme({
    ...baseThemeOptions,
    palette: {
        mode: "dark",
        primary: {
            main: "#4b89fb",
        },
        success: {
            main: "#2e7d32",
            contrastText: "#ffffff",
        },
        info: {
            main: "#01a9bf",
            contrastText: "#ffffff",
        },
        warning: {
            main: "#e4a02f",
            contrastText: "#ffffff",
        },
        text: {
            primary: "#f9f9f9",
            secondary: "#bcbaba",
        },
        background: {
            default: "#222222",
            paper: "#292929",
            grey: "#393939",
        },
        grey: {
            outline: "rgba(255, 255, 255, 0.3)",
        }
    },
});
