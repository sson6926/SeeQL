import {useCallback, useRef} from "react";

export const useUndoHistory = () => {
    const undoStackRef = useRef([]);
    const redoStackRef = useRef([]);
    const canUndoRef = useRef(false);

    const pushSnapshot = useCallback((snapshot) => {
        undoStackRef.current.push(snapshot);
        redoStackRef.current = [];
        canUndoRef.current = true;
    }, []);

    const clearCanUndo = useCallback(() => {
        canUndoRef.current = false;
    }, []);

    const undo = useCallback((currentSnapshot) => {
        if (!canUndoRef.current || undoStackRef.current.length === 0) return null;
        const previous = undoStackRef.current.pop();
        redoStackRef.current.push(currentSnapshot);
        if (undoStackRef.current.length === 0) {
            canUndoRef.current = false;
        }
        return previous;
    }, []);

    const redo = useCallback((currentSnapshot) => {
        if (redoStackRef.current.length === 0) return null;
        const next = redoStackRef.current.pop();
        undoStackRef.current.push(currentSnapshot);
        canUndoRef.current = true;
        return next;
    }, []);

    return {
        pushSnapshot,
        clearCanUndo,
        undo,
        redo
    };
};
