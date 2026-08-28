import {useContext} from "react";
import {LoadingBackdropContext} from "@stores/LoadingBackdropContext.jsx";

export const useLoadingBackdrop = () => useContext(LoadingBackdropContext);