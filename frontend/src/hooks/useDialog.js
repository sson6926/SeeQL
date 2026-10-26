import {useCallback, useState} from "react";

export const useDialog = (initialOpen = false) => {
    const [isOpen, setIsOpen] = useState(initialOpen);
    const [data, setData] = useState(null);

    const openDialog = useCallback((dialogData = null) => {
        setData(dialogData);
        setIsOpen(true);
    }, []);

    const closeDialog = useCallback(() => {
        setIsOpen(false);
        setData(null);
    }, []);

    const toggleDialog = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    return {
        isOpen,
        data,
        openDialog,
        closeDialog,
        toggleDialog
    };
};
