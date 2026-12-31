package com.shawnix.seeql;

import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import com.shawnix.seeql.service.AvatarImageProcessor;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockMultipartFile;

import javax.imageio.ImageIO;
import java.awt.Color;
import java.awt.Graphics2D;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class AvatarImageProcessorTests {

    private final AvatarImageProcessor processor = new AvatarImageProcessor();

    @Test
    void processesRectangularPngInto256SquareWebp() throws Exception {
        byte[] pngBytes = createImageBytes(640, 320, "png", BufferedImage.TYPE_INT_ARGB);
        MockMultipartFile file = new MockMultipartFile("file", "photo.png", "image/png", pngBytes);

        byte[] webpBytes = processor.process(file);

        assertThat(webpBytes).hasSizeGreaterThan(12);
        assertThat(new String(webpBytes, 0, 4, StandardCharsets.US_ASCII)).isEqualTo("RIFF");
        assertThat(new String(webpBytes, 8, 4, StandardCharsets.US_ASCII)).isEqualTo("WEBP");

        BufferedImage decoded = ImageIO.read(new ByteArrayInputStream(webpBytes));
        assertThat(decoded).isNotNull();
        assertThat(decoded.getWidth()).isEqualTo(AvatarImageProcessor.TARGET_SIZE);
        assertThat(decoded.getHeight()).isEqualTo(AvatarImageProcessor.TARGET_SIZE);
    }

    @Test
    void processesJpegAndReprocessesWebpCleanly() throws Exception {
        byte[] jpegBytes = createImageBytes(400, 700, "jpg", BufferedImage.TYPE_INT_RGB);
        byte[] firstWebp = processor.processBytes(jpegBytes);
        byte[] secondWebp = processor.processBytes(firstWebp);

        BufferedImage decoded = ImageIO.read(new ByteArrayInputStream(secondWebp));
        assertThat(decoded).isNotNull();
        assertThat(decoded.getWidth()).isEqualTo(256);
        assertThat(decoded.getHeight()).isEqualTo(256);
    }

    @Test
    void rejectsNonImagePayloadsAndEmptyFiles() {
        MockMultipartFile fake = new MockMultipartFile(
                "file", "evil.png", "image/png", "<svg onload=alert(1)>".getBytes(StandardCharsets.UTF_8));
        MockMultipartFile empty = new MockMultipartFile("file", "empty.png", "image/png", new byte[0]);

        assertThatThrownBy(() -> processor.process(fake))
                .isInstanceOfSatisfying(AppException.class,
                        err -> assertThat(err.getErrorCode()).isEqualTo(ErrorCode.INVALID_AVATAR_FILE));
        assertThatThrownBy(() -> processor.process(empty))
                .isInstanceOfSatisfying(AppException.class,
                        err -> assertThat(err.getErrorCode()).isEqualTo(ErrorCode.INVALID_AVATAR_FILE));
    }

    @Test
    void rejectsFilesExceeding5Mb() {
        byte[] oversized = new byte[(int) AvatarImageProcessor.MAX_FILE_BYTES + 1];
        MockMultipartFile file = new MockMultipartFile("file", "huge.jpg", "image/jpeg", oversized);

        assertThatThrownBy(() -> processor.process(file))
                .isInstanceOfSatisfying(AppException.class,
                        err -> assertThat(err.getErrorCode()).isEqualTo(ErrorCode.AVATAR_TOO_LARGE));
    }

    private byte[] createImageBytes(int width, int height, String format, int imageType) throws Exception {
        BufferedImage image = new BufferedImage(width, height, imageType);
        Graphics2D g = image.createGraphics();
        try {
            g.setColor(new Color(45, 110, 210));
            g.fillRect(0, 0, width, height);
            g.setColor(Color.WHITE);
            g.fillOval(width / 4, height / 4, width / 2, height / 2);
        } finally {
            g.dispose();
        }
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        assertThat(ImageIO.write(image, format, baos)).isTrue();
        return baos.toByteArray();
    }
}
