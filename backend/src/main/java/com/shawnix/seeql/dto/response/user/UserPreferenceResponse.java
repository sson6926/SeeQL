package com.shawnix.seeql.dto.response.user;

import com.shawnix.seeql.entity.UserPreference;

public record UserPreferenceResponse(
        String defaultSqlEngine,
        EditorPreferences editor,
        String themeMode,
        String defaultAiModel
) {
    public record EditorPreferences(
            int fontSize,
            int tabSize,
            boolean wordWrap,
            boolean autoUppercase,
            boolean autocomplete,
            boolean minimap
    ) {}

    public static UserPreferenceResponse defaults() {
        return new UserPreferenceResponse(
                null,
                new EditorPreferences(
                        UserPreference.DEFAULT_FONT_SIZE,
                        UserPreference.DEFAULT_TAB_SIZE,
                        UserPreference.DEFAULT_WORD_WRAP,
                        UserPreference.DEFAULT_AUTO_UPPERCASE,
                        UserPreference.DEFAULT_AUTOCOMPLETE,
                        UserPreference.DEFAULT_MINIMAP
                ),
                null,
                null
        );
    }

    public static UserPreferenceResponse from(UserPreference entity) {
        if (entity == null) {
            return defaults();
        }
        return new UserPreferenceResponse(
                entity.getDefaultSqlEngine(),
                new EditorPreferences(
                        entity.getEditorFontSize() != null ? entity.getEditorFontSize() : UserPreference.DEFAULT_FONT_SIZE,
                        entity.getEditorTabSize() != null ? entity.getEditorTabSize() : UserPreference.DEFAULT_TAB_SIZE,
                        entity.getEditorWordWrap() != null ? entity.getEditorWordWrap() : UserPreference.DEFAULT_WORD_WRAP,
                        entity.getEditorAutoUppercase() != null ? entity.getEditorAutoUppercase() : UserPreference.DEFAULT_AUTO_UPPERCASE,
                        entity.getEditorAutocomplete() != null ? entity.getEditorAutocomplete() : UserPreference.DEFAULT_AUTOCOMPLETE,
                        entity.getEditorMinimap() != null ? entity.getEditorMinimap() : UserPreference.DEFAULT_MINIMAP
                ),
                entity.getThemeMode(),
                entity.getDefaultAiModel()
        );
    }
}
