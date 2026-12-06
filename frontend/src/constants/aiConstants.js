export const AI_QUERY_KEYS = {
    CONVERSATIONS: "aiConversations",
    CONVERSATION_DETAIL: "aiConversationDetail",
    MODELS: "aiModels",
    ADMIN_MODELS: "aiAdminModels"
};

export const AI_STREAM_EVENTS = {
    DELTA: "delta",
    TOOL_START: "tool_start",
    DONE: "done",
    ERROR: "error"
};

export const AI_TURN_STATUS = {
    RUNNING: "running",
    COMPLETED: "completed",
    ERROR: "error",
    CANCELLED: "cancelled"
};

export const AI_TURN_STATUS_MESSAGES = {
    truncated: "Câu trả lời bị cắt do quá dài.",
    filtered: "Câu trả lời đã bị bộ lọc nội dung chặn.",
    error: "Trợ lý không thể hoàn tất câu trả lời.",
    cancelled: "Bạn đã dừng câu trả lời này.",
    interrupted: "Câu trả lời bị gián đoạn."
};

export const AI_TOOL_LABELS = {
    get_problem: "Đã đọc đề bài",
    run_sql_preview: "Đã chạy thử mã SQL"
};

export const AI_LIMITS = {
    MESSAGE_MAX_LENGTH: 6000,
    SQL_MAX_LENGTH: 10000,
    EXECUTION_ERROR_MAX_LENGTH: 2000,
    TITLE_MAX_LENGTH: 120,
    AUTO_TITLE_LENGTH: 60,
    MODEL_TEXT_MAX_LENGTH: 120,
    MODEL_URL_MAX_LENGTH: 500
};

export const AI_QUICK_PROMPTS = [
    "Giải thích yêu cầu của đề bài giúp mình",
    "Gợi ý hướng làm",
    "Mã SQL hiện tại của mình sai ở đâu"
];

export const AI_MESSAGES = {
    CHAT_ERROR: "Trợ lý AI đang không khả dụng, vui lòng thử lại sau.",
    LOAD_ERROR: "Không tải được lịch sử hội thoại.",
    CREATE_ERROR: "Không tạo được hội thoại mới.",
    RENAME_SUCCESS: "Đã đổi tên hội thoại.",
    RENAME_ERROR: "Không đổi tên được hội thoại.",
    DELETE_SUCCESS: "Đã xóa hội thoại.",
    DELETE_ERROR: "Không xóa được hội thoại.",
    DIAGNOSE_ERROR: "Trợ lý chưa phân tích được lỗi, vui lòng thử lại sau.",
    EMPTY_SQL: "Mã SQL đang trống nên chưa thể phân tích.",
    MODEL_LOAD_ERROR: "Không tải được danh sách mô hình.",
    MODEL_SAVE_SUCCESS: "Đã lưu mô hình.",
    MODEL_SAVE_ERROR: "Không lưu được mô hình.",
    MODEL_DELETE_SUCCESS: "Đã xóa mô hình.",
    MODEL_DELETE_ERROR: "Không xóa được mô hình.",
    MODEL_DEFAULT_SUCCESS: "Đã đặt làm mô hình mặc định.",
    MODEL_TEST_ERROR: "Không kiểm tra được kết nối."
};

export const AI_DIAGNOSE_SEVERITY_COLORS = {
    error: "error.main",
    warning: "warning.main",
    info: "info.main"
};

export const AI_TOKEN_PARAMETER_OPTIONS = [
    {value: "max_completion_tokens", label: "Max completion tokens"},
    {value: "max_tokens", label: "Max tokens"}
];

export const AI_SAVED_KEY_MASK = "saved-api-key-mask";

export const AI_MODEL_FORM_INITIAL_VALUES = {
    name: "",
    model_id: "",
    base_url: "",
    api_key: "",
    token_parameter: "max_completion_tokens",
    include_usage: true,
    is_active: true,
    is_default: false
};