package com.shawnix.seeql;

import com.shawnix.seeql.dto.request.user.UpdateUserPreferenceRequest;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.UserPreference;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.UserPreferenceRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.service.UserPreferenceService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class UserPreferenceServiceTests {
    private UserPreferenceRepository preferences;
    private UserRepository users;
    private UserPreferenceService service;

    @BeforeEach
    void setUp() {
        preferences = mock(UserPreferenceRepository.class);
        users = mock(UserRepository.class);
        service = new UserPreferenceService(preferences, users);
    }

    @Test
    void returnsDefaultsWhenNoRowExists() {
        when(preferences.findById(7L)).thenReturn(Optional.empty());

        var response = service.getPreferences(7L);

        assertThat(response.defaultSqlEngine()).isNull();
        assertThat(response.editor().fontSize()).isEqualTo(14);
        assertThat(response.editor().tabSize()).isEqualTo(4);
        assertThat(response.editor().wordWrap()).isTrue();
        assertThat(response.editor().autoUppercase()).isTrue();
        assertThat(response.editor().autocomplete()).isTrue();
        assertThat(response.editor().minimap()).isFalse();
        assertThat(response.themeMode()).isNull();
        assertThat(response.defaultAiModel()).isNull();
    }

    @Test
    void partialUpdateCreatesRowAndNormalizesFields() {
        when(users.findByIdAndDeletedAtIsNull(7L)).thenReturn(Optional.of(User.builder().id(7L).build()));
        when(preferences.findById(7L)).thenReturn(Optional.empty());
        when(preferences.save(any(UserPreference.class))).thenAnswer(call -> call.getArgument(0));

        var request = new UpdateUserPreferenceRequest();
        request.setDefaultSqlEngine(" postgres ");
        request.setThemeMode("DARK");
        request.setDefaultAiModel("  gemini-2.5-flash  ");
        var editor = new UpdateUserPreferenceRequest.EditorPreferencesRequest();
        editor.setFontSize(16);
        editor.setTabSize(2);
        editor.setMinimap(true);
        request.setEditor(editor);

        var updated = service.updatePreferences(7L, request);

        assertThat(updated.defaultSqlEngine()).isEqualTo("POSTGRES");
        assertThat(updated.themeMode()).isEqualTo("dark");
        assertThat(updated.defaultAiModel()).isEqualTo("gemini-2.5-flash");
        assertThat(updated.editor().fontSize()).isEqualTo(16);
        assertThat(updated.editor().tabSize()).isEqualTo(2);
        assertThat(updated.editor().minimap()).isTrue();
        assertThat(updated.editor().wordWrap()).isTrue();
    }

    @Test
    void blankStringClearsNullablePreferences() {
        when(users.findByIdAndDeletedAtIsNull(7L)).thenReturn(Optional.of(User.builder().id(7L).build()));
        UserPreference existing = UserPreference.defaultForUser(7L);
        existing.setDefaultSqlEngine("MYSQL");
        existing.setDefaultAiModel("model-a");
        when(preferences.findById(7L)).thenReturn(Optional.of(existing));
        when(preferences.save(any(UserPreference.class))).thenAnswer(call -> call.getArgument(0));

        var request = new UpdateUserPreferenceRequest();
        request.setDefaultSqlEngine("");
        request.setDefaultAiModel("   ");

        var updated = service.updatePreferences(7L, request);

        assertThat(updated.defaultSqlEngine()).isNull();
        assertThat(updated.defaultAiModel()).isNull();
    }

    @Test
    void invalidEngineOrTabSizeIsRejected() {
        when(users.findByIdAndDeletedAtIsNull(7L)).thenReturn(Optional.of(User.builder().id(7L).build()));
        when(preferences.findById(7L)).thenReturn(Optional.empty());

        var badEngine = new UpdateUserPreferenceRequest();
        badEngine.setDefaultSqlEngine("ORACLE");
        assertThatThrownBy(() -> service.updatePreferences(7L, badEngine))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.INVALID_USER_PREFERENCE));

        var badTab = new UpdateUserPreferenceRequest();
        var editor = new UpdateUserPreferenceRequest.EditorPreferencesRequest();
        editor.setTabSize(3);
        badTab.setEditor(editor);
        assertThatThrownBy(() -> service.updatePreferences(7L, badTab))
                .isInstanceOfSatisfying(AppException.class,
                        error -> assertThat(error.getErrorCode()).isEqualTo(ErrorCode.INVALID_USER_PREFERENCE));

        verify(preferences, never()).save(any());
    }
}
