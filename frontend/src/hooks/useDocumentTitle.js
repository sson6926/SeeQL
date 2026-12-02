import {useEffect} from "react";
import {DefaultStrings} from "@constants/defaultStrings";

export const setDocumentTitle = (title) => {
    if (!title || !title.trim()) {
        document.title = DefaultStrings.APP_NAME;
        return;
    }
    document.title = `${DefaultStrings.APP_NAME}: ${title.trim()}`;
};

export const useDocumentTitle = (title) => {
    useEffect(() => {
        setDocumentTitle(title);
    }, [title]);
};
