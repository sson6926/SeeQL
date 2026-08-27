import {forwardRef} from "react";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";

export const TooltipButton = forwardRef(
    (
        {
            title,
            placement = "top",
            arrow = true,
            disabled = false,
            children,
            ...props
        },
        ref
    ) => {
        return (
            <Tooltip title={title} placement={placement} arrow={arrow}>
                <span>
                  <Button ref={ref} disabled={disabled} {...props}>
                    {children}
                  </Button>
                </span>
            </Tooltip>
        );
    }
);