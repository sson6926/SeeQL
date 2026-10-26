import {useLoadingBackdropStore} from "@stores/useLoadingBackdropStore.js";
import {LoadingBackdrop} from "./LoadingBackdrop.jsx";

export const GlobalLoadingBackdrop = () => {
    const open = useLoadingBackdropStore((state) => state.open);

    return <LoadingBackdrop open={open} />;
};