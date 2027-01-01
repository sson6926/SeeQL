import {forwardRef, useRef} from "react";
import {Button, IconButton} from "@mui/material";

const ICON_WRAPPER_STYLE = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    lineHeight: 0
};

export const HoverAnimatedButton = forwardRef(function HoverAnimatedButton(
    {icon: Icon, iconSize = 17, iconPosition = "start", onMouseEnter, onMouseLeave, sx, ...props},
    ref
) {
    const iconRef = useRef(null);

    const handleEnter = (event) => {
        if (!props.disabled) iconRef.current?.startAnimation?.();
        onMouseEnter?.(event);
    };

    const handleLeave = (event) => {
        iconRef.current?.stopAnimation?.();
        onMouseLeave?.(event);
    };

    const iconEl = <Icon ref={iconRef} size={iconSize} style={ICON_WRAPPER_STYLE} />;
    const iconProp = iconPosition === "end" ? {endIcon: iconEl} : {startIcon: iconEl};

    return (
        <Button
            ref={ref}
            {...iconProp}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            sx={[
                {
                    "& .MuiButton-startIcon, & .MuiButton-endIcon": {
                        alignItems: "center",
                        lineHeight: 0
                    },
                    "& .MuiButton-startIcon svg, & .MuiButton-endIcon svg": {
                        display: "block"
                    }
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : [])
            ]}
            {...props}
        />
    );
});

export const HoverAnimatedIconButton = forwardRef(function HoverAnimatedIconButton(
    {icon: Icon, iconSize = 17, onMouseEnter, onMouseLeave, sx, ...props},
    ref
) {
    const iconRef = useRef(null);

    const handleEnter = (event) => {
        if (!props.disabled) iconRef.current?.startAnimation?.();
        onMouseEnter?.(event);
    };

    const handleLeave = (event) => {
        iconRef.current?.stopAnimation?.();
        onMouseLeave?.(event);
    };

    return (
        <IconButton
            ref={ref}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            sx={[
                {
                    lineHeight: 0,
                    "& svg": {display: "block"}
                },
                ...(Array.isArray(sx) ? sx : sx ? [sx] : [])
            ]}
            {...props}
        >
            <Icon ref={iconRef} size={iconSize} style={ICON_WRAPPER_STYLE} />
        </IconButton>
    );
});
