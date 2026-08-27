import {Box} from "@mui/material";
import {alpha} from "@mui/material/styles";

export const CodeViewerMockup = ({children}) => {
    return (
        <Box
            sx={(theme) => ({
                mt: 3,
                backgroundColor: alpha(theme.palette.text.primary, 0.04),
                borderRadius: 2,
                border: '1px solid',
                borderColor: alpha(theme.palette.text.primary, 0.1),
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
            })}
        >
            <Box
                sx={(theme) => ({
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2,
                    py: 1.5,
                    borderBottom: '1px solid',
                    borderColor: alpha(theme.palette.text.primary, 0.05),
                    backgroundColor: alpha(theme.palette.text.primary, 0.02)
                })}
            >
                <Box sx={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FF5F56'}}/>
                <Box sx={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#FFBD2E'}}/>
                <Box sx={{width: 10, height: 10, borderRadius: '50%', backgroundColor: '#27C93F'}}/>
            </Box>

            <Box
                sx={{
                    p: 2.5,
                    color: 'text.secondary',
                    fontFamily: 'monospace',
                    fontSize: '0.85rem',
                    lineHeight: 1.6,
                    overflowX: 'auto'
                }}
            >
                <pre style={{margin: 0}}>
                    {children}
                </pre>
            </Box>
        </Box>
    );
};

