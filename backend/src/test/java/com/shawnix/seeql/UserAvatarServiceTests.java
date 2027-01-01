package com.shawnix.seeql;

import com.shawnix.seeql.entity.RoleEntity;
import com.shawnix.seeql.entity.User;
import com.shawnix.seeql.entity.UserRole;
import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.repository.RefreshTokenRepository;
import com.shawnix.seeql.repository.RoleRepository;
import com.shawnix.seeql.repository.UserRepository;
import com.shawnix.seeql.repository.UserRoleRepository;
import com.shawnix.seeql.service.AvatarImageProcessor;
import com.shawnix.seeql.service.MinioService;
import com.shawnix.seeql.service.UserAvatarService;
import com.shawnix.seeql.service.UserService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import java.time.Clock;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

class UserAvatarServiceTests {

    private UserRepository userRepository;
    private UserRoleRepository userRoleRepository;
    private AvatarImageProcessor imageProcessor;
    private MinioService minioService;
    private UserAvatarService avatarService;

    @BeforeEach
    void setUp() {
        userRepository = mock(UserRepository.class);
        userRoleRepository = mock(UserRoleRepository.class);
        imageProcessor = mock(AvatarImageProcessor.class);
        minioService = mock(MinioService.class);

        UserService userService = new UserService(
                userRepository,
                mock(RoleRepository.class),
                userRoleRepository,
                mock(PasswordEncoder.class),
                mock(RefreshTokenRepository.class),
                Clock.systemUTC()
        );
        avatarService = new UserAvatarService(userRepository, userService, imageProcessor, minioService);
    }

    @AfterEach
    void tearDown() {
        if (TransactionSynchronizationManager.isSynchronizationActive()) {
            TransactionSynchronizationManager.clearSynchronization();
        }
    }

    @Test
    void uploadAvatarStoresWebpUpdatesKeyAndDeletesOldAvatarAfterCommit() {
        TransactionSynchronizationManager.initSynchronization();

        User user = User.builder().id(15L).name("Alice").email("alice@example.com")
                .avatarKey("avatars/15/old-uuid.webp").build();
        RoleEntity role = RoleEntity.builder().id(1L).name("USER").build();
        when(imageProcessor.process(any())).thenReturn(new byte[]{1, 2, 3});
        when(userRepository.findActiveForUpdate(15L)).thenReturn(Optional.of(user));
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));
        when(userRoleRepository.findAllByUser_Id(15L))
                .thenReturn(List.of(UserRole.builder().user(user).role(role).build()));

        MockMultipartFile file = new MockMultipartFile("file", "a.png", "image/png", new byte[]{9});
        var response = avatarService.uploadAvatar(15L, file);

        ArgumentCaptor<String> keyCaptor = ArgumentCaptor.forClass(String.class);
        verify(minioService).uploadPublicBytes(eq(new byte[]{1, 2, 3}), keyCaptor.capture(), eq("image/webp"));
        String uploadedKey = keyCaptor.getValue();

        assertThat(uploadedKey).startsWith("avatars/15/").endsWith(".webp");
        assertThat(uploadedKey).isNotEqualTo("avatars/15/old-uuid.webp");
        assertThat(response.getAvatarUrl()).isEqualTo("/media/" + uploadedKey);

        // Old avatar is NOT deleted until transaction commits.
        verify(minioService, never()).deletePublicObjectQuietly(any());

        for (TransactionSynchronization sync : TransactionSynchronizationManager.getSynchronizations()) {
            sync.afterCommit();
            sync.afterCompletion(TransactionSynchronization.STATUS_COMMITTED);
        }

        verify(minioService).deletePublicObjectQuietly("avatars/15/old-uuid.webp");
        verify(minioService, never()).deletePublicObjectQuietly(uploadedKey);
    }

    @Test
    void rollbackDeletesNewlyUploadedAvatarAndPreservesOldAvatar() {
        TransactionSynchronizationManager.initSynchronization();

        User user = User.builder().id(15L).name("Alice").email("alice@example.com")
                .avatarKey("avatars/15/old-uuid.webp").build();
        RoleEntity role = RoleEntity.builder().id(1L).name("USER").build();
        when(imageProcessor.process(any())).thenReturn(new byte[]{1, 2, 3});
        when(userRepository.findActiveForUpdate(15L)).thenReturn(Optional.of(user));
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));
        when(userRoleRepository.findAllByUser_Id(15L))
                .thenReturn(List.of(UserRole.builder().user(user).role(role).build()));

        MockMultipartFile file = new MockMultipartFile("file", "a.png", "image/png", new byte[]{9});
        avatarService.uploadAvatar(15L, file);

        ArgumentCaptor<String> keyCaptor = ArgumentCaptor.forClass(String.class);
        verify(minioService).uploadPublicBytes(any(), keyCaptor.capture(), eq("image/webp"));
        String uploadedKey = keyCaptor.getValue();

        for (TransactionSynchronization sync : TransactionSynchronizationManager.getSynchronizations()) {
            sync.afterCompletion(TransactionSynchronization.STATUS_ROLLED_BACK);
        }

        verify(minioService).deletePublicObjectQuietly(uploadedKey);
        verify(minioService, never()).deletePublicObjectQuietly("avatars/15/old-uuid.webp");
    }

    @Test
    void deleteAvatarClearsKeyAndDeletesOldObject() {
        User user = User.builder().id(7L).name("Bob").email("bob@example.com")
                .avatarKey("avatars/7/current.webp").build();
        RoleEntity role = RoleEntity.builder().id(1L).name("USER").build();
        when(userRepository.findActiveForUpdate(7L)).thenReturn(Optional.of(user));
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));
        when(userRoleRepository.findAllByUser_Id(7L))
                .thenReturn(List.of(UserRole.builder().user(user).role(role).build()));

        var response = avatarService.deleteAvatar(7L);

        assertThat(user.getAvatarKey()).isNull();
        assertThat(response.getAvatarUrl()).isNull();
        verify(minioService).deletePublicObjectQuietly("avatars/7/current.webp");
    }

    @Test
    void uploadAvatarThrowsWhenUserNotFoundWithoutUploading() {
        when(imageProcessor.process(any())).thenReturn(new byte[]{1, 2, 3});
        when(userRepository.findActiveForUpdate(999L)).thenReturn(Optional.empty());

        MockMultipartFile file = new MockMultipartFile("file", "a.png", "image/png", new byte[]{9});

        assertThatThrownBy(() -> avatarService.uploadAvatar(999L, file))
                .isInstanceOfSatisfying(AppException.class,
                        err -> assertThat(err.getErrorCode()).isEqualTo(ErrorCode.USER_NOT_FOUND));
        verifyNoInteractions(minioService);
    }
}
