package com.shawnix.seeql.dto.request.user;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateUserPreferenceRequest {
    @Size(max = 30, message = "Default SQL engine must not exceed 30 characters")
    private String defaultSqlEngine;

    @Valid
    private EditorPreferencesRequest editor;

    @Size(max = 16, message = "Theme mode must not exceed 16 characters")
    private String themeMode;

    @Size(max = 120, message = "Default AI model must not exceed 120 characters")
    private String defaultAiModel;

    @Getter
    @Setter
    public static class EditorPreferencesRequest {
        @Min(value = 10, message = "Font size must be at least 10")
        @Max(value = 28, message = "Font size must not exceed 28")
        private Integer fontSize;

        private Integer tabSize;
        private Boolean wordWrap;
        private Boolean autoUppercase;
        private Boolean autocomplete;
        private Boolean minimap;
    }
}
