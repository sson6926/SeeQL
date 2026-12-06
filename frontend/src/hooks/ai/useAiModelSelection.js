import {useQuery} from "@tanstack/react-query";
import {getModels} from "@services/aiService.js";
import {AI_QUERY_KEYS} from "@constants/aiConstants.js";
import {useAiModelStore} from "@stores/useAiModelStore.js";

export const useAiModelSelection = () => {
    const selectedModelId = useAiModelStore((state) => state.selectedModelId);
    const setSelectedModelId = useAiModelStore((state) => state.setSelectedModelId);

    const {data} = useQuery({queryKey: [AI_QUERY_KEYS.MODELS], queryFn: getModels});

    const models = data || [];
    const hasSelected = models.some((model) => model.id === selectedModelId);
    const defaultModelId = models.find((model) => model.is_default)?.id || null;

    return {
        models,
        selectedModelId: hasSelected ? selectedModelId : defaultModelId,
        onModelChange: setSelectedModelId
    };
};