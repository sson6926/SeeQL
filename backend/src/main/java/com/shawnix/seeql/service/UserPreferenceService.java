package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.request.user.UpdateUserPreferenceRequest;
import com.shawnix.seeql.dto.response.user.UserPreferenceResponse;
import com.shawnix.seeql.entity.UserPreference;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.UserPreferenceRepository;
import com.shawnix.seeql.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class UserPreferenceService {
    private static final Set<String> ALLOWED_ENGINES = Set.of("MYSQL", "MSSQL", "POSTGRES", "SQLITE");
    private static final Set<String> ALLOWED_THEMES = Set.of("light", "dark", "system");
    private static final Set<Integer> ALLOWED_TAB_SIZES = Set.of(2, 4);

    private final UserPreferenceRepository preferenceRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public UserPreferenceResponse getPreferences(Long userId) {
        return preferenceRepository.findById(userId)
                .map(UserPreferenceResponse::from)
                .orElseGet(UserPreferenceResponse::defaults);
    }

    @Transactional
    public UserPreferenceResponse updatePreferences(Long userId, UpdateUserPreferenceRequest request) {
        userRepository.findByIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        UserPreference entity = preferenceRepository.findById(userId)
                .orElseGet(() -> UserPreference.defaultForUser(userId));

        if (request != null) {
            if (request.getDefaultSqlEngine() != null) {
                entity.setDefaultSqlEngine(normalizeEngine(request.getDefaultSqlEngine()));
            }
            if (request.getThemeMode() != null) {
                entity.setThemeMode(normalizeTheme(request.getThemeMode()));
            }
            if (request.getDefaultAiModel() != null) {
                String trimmed = request.getDefaultAiModel().trim();
                entity.setDefaultAiModel(trimmed.isEmpty() ? null : trimmed);
            }
            if (request.getEditor() != null) {
                applyEditorPreferences(entity, request.getEditor());
            }
        }

        return UserPreferenceResponse.from(preferenceRepository.save(entity));
    }

    private void applyEditorPreferences(UserPreference entity, UpdateUserPreferenceRequest.EditorPreferencesRequest editor) {
        if (editor.getFontSize() != null) {
            int fontSize = editor.getFontSize();
            if (fontSize < 10 || fontSize > 28) {
                throw new AppException(ErrorCode.INVALID_USER_PREFERENCE);
            }
            entity.setEditorFontSize(fontSize);
        }
        if (editor.getTabSize() != null) {
            if (!ALLOWED_TAB_SIZES.contains(editor.getTabSize())) {
                throw new AppException(ErrorCode.INVALID_USER_PREFERENCE);
            }
            entity.setEditorTabSize(editor.getTabSize());
        }
        if (editor.getWordWrap() != null) {
            entity.setEditorWordWrap(editor.getWordWrap());
        }
        if (editor.getAutoUppercase() != null) {
            entity.setEditorAutoUppercase(editor.getAutoUppercase());
        }
        if (editor.getAutocomplete() != null) {
            entity.setEditorAutocomplete(editor.getAutocomplete());
        }
        if (editor.getMinimap() != null) {
            entity.setEditorMinimap(editor.getMinimap());
        }
    }

    private String normalizeEngine(String value) {
        String trimmed = value.trim();
        if (trimmed.isEmpty()) return null;
        String upper = trimmed.toUpperCase(Locale.ROOT);
        if (!ALLOWED_ENGINES.contains(upper)) {
            throw new AppException(ErrorCode.INVALID_USER_PREFERENCE);
        }
        return upper;
    }

    private String normalizeTheme(String value) {
        String trimmed = value.trim();
        if (trimmed.isEmpty()) return null;
        String lower = trimmed.toLowerCase(Locale.ROOT);
        if (!ALLOWED_THEMES.contains(lower)) {
            throw new AppException(ErrorCode.INVALID_USER_PREFERENCE);
        }
        return lower;
    }
}
