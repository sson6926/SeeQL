import {useCallback, useEffect, useMemo, useRef, useState} from "react";
import {useQuery, useQueryClient} from "@tanstack/react-query";
import {getConversationDetail, streamChat} from "@services/aiService.js";
import {AI_MESSAGES, AI_QUERY_KEYS, AI_STREAM_EVENTS, AI_TURN_STATUS} from "@constants/aiConstants.js";
import {createAssistantMessage, createUserMessage, getAiErrorMessage, mapTurnsToMessages} from "@utils/ai/aiHelpers.js";

const EMPTY_LIVE = {conversationId: null, base: [], items: []};

const applyStreamEvent = ({name, data}) => {
    if (name === AI_STREAM_EVENTS.DELTA) return (item) => ({content: item.content + data.content});
    if (name === AI_STREAM_EVENTS.TOOL_START) return (item) => ({toolNames: [...item.toolNames, data.name]});
    if (name === AI_STREAM_EVENTS.DONE) return () => ({status: data.status});
    if (name === AI_STREAM_EVENTS.ERROR) return () => ({status: AI_TURN_STATUS.ERROR, errorMessage: data.message});
    return null;
};

export const useAiChat = ({conversationId, problemSlug}) => {
    const [live, setLive] = useState(EMPTY_LIVE);
    const [isStreaming, setIsStreaming] = useState(false);
    const abortRef = useRef(null);
    const queryClient = useQueryClient();

    const {data, isLoading, isError} = useQuery({
        queryKey: [AI_QUERY_KEYS.CONVERSATION_DETAIL, conversationId],
        queryFn: () => getConversationDetail(conversationId),
        enabled: Boolean(conversationId)
    });

    const history = useMemo(() => mapTurnsToMessages(data?.turns), [data]);
    const isLiveVisible = live.conversationId !== null && live.conversationId === conversationId;
    const messages = isLiveVisible ? [...live.base, ...live.items] : (conversationId ? history : []);

    useEffect(() => () => abortRef.current?.abort(), []);

    const send = useCallback(async ({targetId, text, sql, modelId}) => {
        const controller = new AbortController();
        const turnKey = Date.now();
        const assistantId = `${turnKey}-assistant`;
        let streamError = "";
        const updateAssistant = (updater) => setLive((prev) => ({
            ...prev,
            items: prev.items.map((item) => (item.id === assistantId ? {...item, ...updater(item)} : item))
        }));

        abortRef.current = controller;
        setIsStreaming(true);
        setLive({
            conversationId: targetId,
            base: targetId === conversationId ? history : [],
            items: [createUserMessage(`${turnKey}-user`, text, sql), createAssistantMessage(assistantId)]
        });

        const handleEvent = (event) => {
            const updater = applyStreamEvent(event);
            if (event.name === AI_STREAM_EVENTS.ERROR) streamError = event.data.message;
            if (updater) updateAssistant(updater);
        };

        try {
            await streamChat(
                {conversation_id: targetId, problem_id: problemSlug, message: text, sql, model_id: modelId},
                {signal: controller.signal, onEvent: handleEvent}
            );
            if (!streamError) {
                await queryClient.invalidateQueries({queryKey: [AI_QUERY_KEYS.CONVERSATION_DETAIL, targetId]});
                setLive(EMPTY_LIVE);
            }
        } catch (error) {
            const isAborted = error.name === "AbortError";
            updateAssistant(() => ({
                status: isAborted ? AI_TURN_STATUS.CANCELLED : AI_TURN_STATUS.ERROR,
                errorMessage: isAborted ? "" : getAiErrorMessage(error, AI_MESSAGES.CHAT_ERROR)
            }));
        } finally {
            abortRef.current = null;
            setIsStreaming(false);
            queryClient.invalidateQueries({queryKey: [AI_QUERY_KEYS.CONVERSATIONS, problemSlug]});
        }
    }, [conversationId, history, problemSlug, queryClient]);

    const stop = useCallback(() => abortRef.current?.abort(), []);

    return {
        messages,
        isLoading: Boolean(conversationId) && isLoading,
        isError,
        isStreaming,
        send,
        stop
    };
};