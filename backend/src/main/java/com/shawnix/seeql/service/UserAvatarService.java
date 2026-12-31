package com.shawnix.seeql.service;

import com.shawnix.seeql.dto.response.user.UserResponse;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class UserAvatarService {
    private static final String AVATAR_CONTENT_TYPE = "image/webp";

    private final UserRepository userRepository;
    private final UserService userService;
    private final AvatarImageProcessor avatarImageProcessor;
    private final MinioService minioService;

    @Transactional
    public UserResponse uploadAvatar(Long userId, MultipartFile file) {
        byte[] webpBytes = avatarImageProcessor.process(file);

        User user = userRepository.findActiveForUpdate(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        String oldKey = user.getAvatarKey();
        String newKey = "avatars/" + userId + "/" + UUID.randomUUID() + ".webp";

        minioService.uploadPublicBytes(webpBytes, newKey, AVATAR_CONTENT_TYPE);
        registerRollbackCleanup(newKey);

        user.setAvatarKey(newKey);
        User saved = userRepository.save(user);

        if (oldKey != null && !oldKey.isBlank() && !oldKey.equals(newKey)) {
            schedulePostCommitDelete(oldKey);
        }

        return userService.toResponse(saved);
    }

    @Transactional
    public UserResponse deleteAvatar(Long userId) {
        User user = userRepository.findActiveForUpdate(userId)
                .orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

        String oldKey = user.getAvatarKey();
        if (oldKey != null && !oldKey.isBlank()) {
            user.setAvatarKey(null);
            user = userRepository.save(user);
            schedulePostCommitDelete(oldKey);
        }

        return userService.toResponse(user);
    }

    private void schedulePostCommitDelete(String objectKey) {
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
                @Override
                public void afterCommit() {
                    minioService.deletePublicObjectQuietly(objectKey);
                }
            });
        } else {
            minioService.deletePublicObjectQuietly(objectKey);
        }
    }

    private void registerRollbackCleanup(String newObjectKey) {
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
                @Override
                public void afterCompletion(int status) {
                    if (status != STATUS_COMMITTED) {
                        minioService.deletePublicObjectQuietly(newObjectKey);
                    }
                }
            });
        }
    }
}
