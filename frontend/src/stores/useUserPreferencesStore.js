import {create} from "zustand";
import {persist} from "zustand/middleware";
import {getMyPreferences, updateMyPreferences} from "@services/userService.js";
import {useThemeStore} from "@stores/useThemeStore.js";
import {useAiModelStore} from "@stores/useAiModelStore.js";

export const DEFAULT_EDITOR_PREFERENCES = {
    fontSize: 14,
    tabSize: 4,
    wordWrap: true,
    autoUppercase: true,
    autocomplete: true,
    minimap: false
};

export const DEFAULT_USER_PREFERENCES = {
    defaultSqlEngine: null,
    editor: {...DEFAULT_EDITOR_PREFERENCES},
    themeMode: null,
    defaultAiModel: null
};

const normalizePreferences = (raw = {}) => {
    const rawEditor = raw?.editor || {};
    const fontSize = Number(rawEditor.fontSize);
    const tabSize = Number(rawEditor.tabSize);
    return {
        defaultSqlEngine: raw?.defaultSqlEngine || null,
        editor: {
            fontSize: Number.isFinite(fontSize) && fontSize >= 10 && fontSize <= 28
                ? fontSize
                : DEFAULT_EDITOR_PREFERENCES.fontSize,
            tabSize: tabSize === 2 || tabSize === 4
                ? tabSize
                : DEFAULT_EDITOR_PREFERENCES.tabSize,
            wordWrap: typeof rawEditor.wordWrap === "boolean"
                ? rawEditor.wordWrap
                : DEFAULT_EDITOR_PREFERENCES.wordWrap,
            autoUppercase: typeof rawEditor.autoUppercase === "boolean"
                ? rawEditor.autoUppercase
                : DEFAULT_EDITOR_PREFERENCES.autoUppercase,
            autocomplete: typeof rawEditor.autocomplete === "boolean"
                ? rawEditor.autocomplete
                : DEFAULT_EDITOR_PREFERENCES.autocomplete,
            minimap: typeof rawEditor.minimap === "boolean"
                ? rawEditor.minimap
                : DEFAULT_EDITOR_PREFERENCES.minimap
        },
        themeMode: raw?.themeMode || null,
        defaultAiModel: raw?.defaultAiModel || null
    };
};

const mergePartialPreferences = (current, partial = {}) => {
    const next = {
        ...current,
        ...(partial.defaultSqlEngine !== undefined ? {defaultSqlEngine: partial.defaultSqlEngine || null} : {}),
        ...(partial.themeMode !== undefined ? {themeMode: partial.themeMode || null} : {}),
        ...(partial.defaultAiModel !== undefined ? {defaultAiModel: partial.defaultAiModel || null} : {}),
        editor: {
            ...current.editor,
            ...(partial.editor || {})
        }
    };
    return normalizePreferences(next);
};

const syncExternalStores = (prefs) => {
    if (prefs.themeMode) {
        useThemeStore.getState().setMode(prefs.themeMode);
    }
    if (prefs.defaultAiModel !== undefined) {
        useAiModelStore.getState().setSelectedModelId(prefs.defaultAiModel || null);
    }
};

let debounceTimer = null;
let pendingDebouncedPatch = null;

const clearPendingDebounce = () => {
    if (debounceTimer) {
        clearTimeout(debounceTimer);
        debounceTimer = null;
    }
    pendingDebouncedPatch = null;
};

const mergePatchPayload = (prev, next) => {
    if (!prev) return next;
    return {
        ...prev,
        ...next,
        ...(prev.editor || next.editor
            ? {editor: {...(prev.editor || {}), ...(next.editor || {})}}
            : {})
    };
};

export const useUserPreferencesStore = create(
    persist(
        (set, get) => ({
            ownerUserId: null,
            preferences: normalizePreferences(DEFAULT_USER_PREFERENCES),
            isLoadedFromServer: false,

            setOwnerUserId: (userId) => {
                if (!userId) return;
                const currentOwner = get().ownerUserId;
                if (currentOwner && String(currentOwner) !== String(userId)) {
                    clearPendingDebounce();
                    set({
                        ownerUserId: userId,
                        preferences: normalizePreferences(DEFAULT_USER_PREFERENCES),
                        isLoadedFromServer: false
                    });
                } else {
                    set({ownerUserId: userId});
                }
            },

            fetchPreferences: async (userId) => {
                if (userId) {
                    get().setOwnerUserId(userId);
                }
                try {
                    const response = await getMyPreferences();
                    const serverPrefs = normalizePreferences(response?.data);
                    set((state) => ({
                        ownerUserId: userId ?? state.ownerUserId,
                        preferences: serverPrefs,
                        isLoadedFromServer: true
                    }));
                    syncExternalStores(serverPrefs);
                    return serverPrefs;
                } catch {
                    return get().preferences;
                }
            },

            updatePreferences: async (partial, {syncServer = true, debounceMs = 0} = {}) => {
                const nextPrefs = mergePartialPreferences(get().preferences, partial);
                set({preferences: nextPrefs});

                if (partial.themeMode !== undefined && partial.themeMode) {
                    useThemeStore.getState().setMode(partial.themeMode);
                }
                if (partial.defaultAiModel !== undefined) {
                    useAiModelStore.getState().setSelectedModelId(partial.defaultAiModel || null);
                }

                const isAuthenticated = Boolean(get().ownerUserId);
                if (!syncServer || !isAuthenticated) {
                    return nextPrefs;
                }

                if (debounceMs > 0) {
                    pendingDebouncedPatch = mergePatchPayload(pendingDebouncedPatch, partial);
                    if (debounceTimer) clearTimeout(debounceTimer);
                    debounceTimer = setTimeout(async () => {
                        const payload = pendingDebouncedPatch;
                        pendingDebouncedPatch = null;
                        debounceTimer = null;
                        if (!payload || !get().ownerUserId) return;
                        try {
                            const response = await updateMyPreferences(payload);
                            if (response?.data) {
                                set({preferences: normalizePreferences(response.data), isLoadedFromServer: true});
                            }
                        } catch {
                            // Keep optimistic local preference on silent debounced failure
                        }
                    }, debounceMs);
                    return nextPrefs;
                }

                clearPendingDebounce();
                const response = await updateMyPreferences(partial);
                const saved = normalizePreferences(response?.data || nextPrefs);
                set({preferences: saved, isLoadedFromServer: true});
                syncExternalStores(saved);
                return saved;
            },

            resetLocalPreferences: () => {
                clearPendingDebounce();
                set({
                    ownerUserId: null,
                    preferences: normalizePreferences(DEFAULT_USER_PREFERENCES),
                    isLoadedFromServer: false
                });
                useAiModelStore.getState().setSelectedModelId(null);
            }
        }),
        {
            name: "seeql_user_preferences",
            partialize: (state) => ({
                ownerUserId: state.ownerUserId,
                preferences: state.preferences
            })
        }
    )
);

export const useEditorPreferences = () => useUserPreferencesStore((state) => state.preferences.editor);
export const useDefaultSqlEngine = () => useUserPreferencesStore((state) => state.preferences.defaultSqlEngine);
