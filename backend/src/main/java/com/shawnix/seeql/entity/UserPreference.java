package com.shawnix.seeql.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.*;

@Entity
@Table(name = "user_preferences")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserPreference extends BaseEntity {

    public static final int DEFAULT_FONT_SIZE = 14;
    public static final int DEFAULT_TAB_SIZE = 4;
    public static final boolean DEFAULT_WORD_WRAP = true;
    public static final boolean DEFAULT_AUTO_UPPERCASE = true;
    public static final boolean DEFAULT_AUTOCOMPLETE = true;
    public static final boolean DEFAULT_MINIMAP = false;

    @Id
    @Column(name = "user_id")
    private Long userId;

    @Column(name = "default_sql_engine", length = 30)
    private String defaultSqlEngine;

    @Column(name = "editor_font_size", nullable = false)
    @Builder.Default
    private Integer editorFontSize = DEFAULT_FONT_SIZE;

    @Column(name = "editor_tab_size", nullable = false)
    @Builder.Default
    private Integer editorTabSize = DEFAULT_TAB_SIZE;

    @Column(name = "editor_word_wrap", nullable = false)
    @Builder.Default
    private Boolean editorWordWrap = DEFAULT_WORD_WRAP;

    @Column(name = "editor_auto_uppercase", nullable = false)
    @Builder.Default
    private Boolean editorAutoUppercase = DEFAULT_AUTO_UPPERCASE;

    @Column(name = "editor_autocomplete", nullable = false)
    @Builder.Default
    private Boolean editorAutocomplete = DEFAULT_AUTOCOMPLETE;

    @Column(name = "editor_minimap", nullable = false)
    @Builder.Default
    private Boolean editorMinimap = DEFAULT_MINIMAP;

    @Column(name = "theme_mode", length = 16)
    private String themeMode;

    @Column(name = "default_ai_model", length = 120)
    private String defaultAiModel;

    public static UserPreference defaultForUser(Long userId) {
        return UserPreference.builder()
                .userId(userId)
                .editorFontSize(DEFAULT_FONT_SIZE)
                .editorTabSize(DEFAULT_TAB_SIZE)
                .editorWordWrap(DEFAULT_WORD_WRAP)
                .editorAutoUppercase(DEFAULT_AUTO_UPPERCASE)
                .editorAutocomplete(DEFAULT_AUTOCOMPLETE)
                .editorMinimap(DEFAULT_MINIMAP)
                .build();
    }
}
