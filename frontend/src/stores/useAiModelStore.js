import {create} from "zustand";

export const useAiModelStore = create((set) => ({
    selectedModelId: null,

    setSelectedModelId: (selectedModelId) => {
        set({selectedModelId});
    }
}));