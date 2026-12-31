package com.shawnix.seeql.service;

import com.shawnix.seeql.exception.AppException;
import com.shawnix.seeql.exception.ErrorCode;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.IIOImage;
import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.ImageWriteParam;
import javax.imageio.ImageWriter;
import javax.imageio.stream.ImageInputStream;
import javax.imageio.stream.ImageOutputStream;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.geom.AffineTransform;
import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Iterator;

@Component
public class AvatarImageProcessor {
    public static final int TARGET_SIZE = 256;
    public static final long MAX_FILE_BYTES = 5L * 1024 * 1024;
    private static final int MAX_DIMENSION = 8192;
    private static final long MAX_PIXELS = 40_000_000L;
    private static final float WEBP_QUALITY = 0.85f;

    public byte[] process(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
        }
        if (file.getSize() > MAX_FILE_BYTES) {
            throw new AppException(ErrorCode.AVATAR_TOO_LARGE);
        }
        byte[] rawBytes = readBoundedBytes(file);
        return processBytes(rawBytes);
    }

    public byte[] processBytes(byte[] rawBytes) {
        if (rawBytes == null || rawBytes.length == 0) {
            throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
        }
        if (rawBytes.length > MAX_FILE_BYTES) {
            throw new AppException(ErrorCode.AVATAR_TOO_LARGE);
        }
        ImageFormat format = detectFormat(rawBytes);
        if (format == null) {
            throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
        }

        BufferedImage decoded = decodeSafely(rawBytes);
        if (format == ImageFormat.JPEG) {
            int orientation = readJpegExifOrientation(rawBytes);
            decoded = applyOrientation(decoded, orientation);
        }

        BufferedImage square = centerCropSquare(decoded);
        BufferedImage resized = resizeCleanly(square, TARGET_SIZE);
        return encodeWebp(resized);
    }

    private byte[] readBoundedBytes(MultipartFile file) {
        try (InputStream in = file.getInputStream();
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[8192];
            long total = 0;
            int read;
            while ((read = in.read(buffer)) != -1) {
                total += read;
                if (total > MAX_FILE_BYTES) {
                    throw new AppException(ErrorCode.AVATAR_TOO_LARGE);
                }
                out.write(buffer, 0, read);
            }
            return out.toByteArray();
        } catch (AppException e) {
            throw e;
        } catch (IOException e) {
            throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
        }
    }

    private BufferedImage decodeSafely(byte[] rawBytes) {
        try (ImageInputStream iis = ImageIO.createImageInputStream(new ByteArrayInputStream(rawBytes))) {
            if (iis == null) {
                throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
            }
            Iterator<ImageReader> readers = ImageIO.getImageReaders(iis);
            if (!readers.hasNext()) {
                throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
            }
            ImageReader reader = readers.next();
            try {
                reader.setInput(iis, true, true);
                int width = reader.getWidth(0);
                int height = reader.getHeight(0);
                if (width <= 0 || height <= 0 || width > MAX_DIMENSION || height > MAX_DIMENSION
                        || (long) width * height > MAX_PIXELS) {
                    throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
                }
                BufferedImage image = reader.read(0);
                if (image == null) {
                    throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
                }
                return image;
            } finally {
                reader.dispose();
            }
        } catch (AppException e) {
            throw e;
        } catch (Exception e) {
            throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
        }
    }

    private BufferedImage centerCropSquare(BufferedImage source) {
        int width = source.getWidth();
        int height = source.getHeight();
        int side = Math.min(width, height);
        int x = (width - side) / 2;
        int y = (height - side) / 2;
        return source.getSubimage(x, y, side, side);
    }

    private BufferedImage resizeCleanly(BufferedImage square, int targetSize) {
        int imageType = square.getColorModel().hasAlpha()
                ? BufferedImage.TYPE_INT_ARGB
                : BufferedImage.TYPE_INT_RGB;

        BufferedImage current = square;
        int currentSize = square.getWidth();

        // Multi-step halving avoids aliasing artifacts when downscaling large photos.
        while (currentSize / 2 >= targetSize) {
            currentSize = currentSize / 2;
            current = drawScaled(current, currentSize, imageType);
        }

        return drawScaled(current, targetSize, imageType);
    }

    private BufferedImage drawScaled(BufferedImage source, int size, int imageType) {
        // Drawing onto a fresh BufferedImage also strips all EXIF/XMP/ICC/comment metadata.
        BufferedImage dest = new BufferedImage(size, size, imageType);
        Graphics2D g2d = dest.createGraphics();
        try {
            g2d.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BICUBIC);
            g2d.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
            g2d.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
            g2d.drawImage(source, 0, 0, size, size, null);
        } finally {
            g2d.dispose();
        }
        return dest;
    }

    private byte[] encodeWebp(BufferedImage image) {
        Iterator<ImageWriter> writers = ImageIO.getImageWritersByMIMEType("image/webp");
        if (!writers.hasNext()) {
            throw new IllegalStateException("No WebP ImageIO writer available");
        }
        ImageWriter writer = writers.next();
        try (ByteArrayOutputStream baos = new ByteArrayOutputStream();
             ImageOutputStream ios = ImageIO.createImageOutputStream(baos)) {
            writer.setOutput(ios);
            ImageWriteParam param = writer.getDefaultWriteParam();
            if (param.canWriteCompressed()) {
                param.setCompressionMode(ImageWriteParam.MODE_EXPLICIT);
                String[] types = param.getCompressionTypes();
                if (types != null && types.length > 0) {
                    String chosen = types[0];
                    for (String type : types) {
                        if ("Lossy".equalsIgnoreCase(type)) {
                            chosen = type;
                            break;
                        }
                    }
                    param.setCompressionType(chosen);
                }
                param.setCompressionQuality(WEBP_QUALITY);
            }
            writer.write(null, new IIOImage(image, null, null), param);
            ios.flush();
            return baos.toByteArray();
        } catch (IOException e) {
            throw new AppException(ErrorCode.INVALID_AVATAR_FILE);
        } finally {
            writer.dispose();
        }
    }

    private ImageFormat detectFormat(byte[] bytes) {
        if (bytes.length >= 3
                && (bytes[0] & 0xFF) == 0xFF
                && (bytes[1] & 0xFF) == 0xD8
                && (bytes[2] & 0xFF) == 0xFF) {
            return ImageFormat.JPEG;
        }
        if (bytes.length >= 8
                && (bytes[0] & 0xFF) == 0x89
                && bytes[1] == 'P' && bytes[2] == 'N' && bytes[3] == 'G'
                && bytes[4] == 0x0D && bytes[5] == 0x0A
                && bytes[6] == 0x1A && bytes[7] == 0x0A) {
            return ImageFormat.PNG;
        }
        if (bytes.length >= 12
                && bytes[0] == 'R' && bytes[1] == 'I' && bytes[2] == 'F' && bytes[3] == 'F'
                && bytes[8] == 'W' && bytes[9] == 'E' && bytes[10] == 'B' && bytes[11] == 'P') {
            return ImageFormat.WEBP;
        }
        return null;
    }

    private int readJpegExifOrientation(byte[] data) {
        int offset = 2;
        while (offset + 4 <= data.length) {
            if ((data[offset] & 0xFF) != 0xFF) {
                return 1;
            }
            int marker = data[offset + 1] & 0xFF;
            offset += 2;
            if (marker == 0xD9 || marker == 0xDA) {
                return 1;
            }
            if (marker == 0x01 || (marker >= 0xD0 && marker <= 0xD7)) {
                continue;
            }
            if (offset + 2 > data.length) {
                return 1;
            }
            int segmentLength = readU16BE(data, offset);
            if (segmentLength < 2 || offset + segmentLength > data.length) {
                return 1;
            }
            if (marker == 0xE1 && segmentLength >= 16
                    && data[offset + 2] == 'E' && data[offset + 3] == 'x'
                    && data[offset + 4] == 'i' && data[offset + 5] == 'f'
                    && data[offset + 6] == 0 && data[offset + 7] == 0) {
                int tiffStart = offset + 8;
                int tiffEnd = offset + segmentLength;
                boolean littleEndian = data[tiffStart] == 'I' && data[tiffStart + 1] == 'I';
                boolean bigEndian = data[tiffStart] == 'M' && data[tiffStart + 1] == 'M';
                if (!littleEndian && !bigEndian) {
                    return 1;
                }
                int ifdOffset = readU32(data, tiffStart + 4, littleEndian);
                int ifdStart = tiffStart + ifdOffset;
                if (ifdOffset < 8 || ifdStart + 2 > tiffEnd) {
                    return 1;
                }
                int entries = readU16(data, ifdStart, littleEndian);
                int cursor = ifdStart + 2;
                for (int i = 0; i < entries && cursor + 12 <= tiffEnd; i++, cursor += 12) {
                    int tag = readU16(data, cursor, littleEndian);
                    if (tag == 0x0112) {
                        return readU16(data, cursor + 8, littleEndian);
                    }
                }
                return 1;
            }
            offset += segmentLength;
        }
        return 1;
    }

    private BufferedImage applyOrientation(BufferedImage image, int orientation) {
        if (orientation <= 1 || orientation > 8) {
            return image;
        }
        int w = image.getWidth();
        int h = image.getHeight();
        boolean swapAxes = orientation >= 5;
        int destW = swapAxes ? h : w;
        int destH = swapAxes ? w : h;

        AffineTransform tx = new AffineTransform();
        switch (orientation) {
            case 2 -> { tx.scale(-1, 1); tx.translate(-w, 0); }
            case 3 -> { tx.translate(w, h); tx.rotate(Math.PI); }
            case 4 -> { tx.scale(1, -1); tx.translate(0, -h); }
            case 5 -> { tx.rotate(-Math.PI / 2); tx.scale(-1, 1); }
            case 6 -> { tx.translate(h, 0); tx.rotate(Math.PI / 2); }
            case 7 -> { tx.scale(-1, 1); tx.translate(-h, 0); tx.translate(0, w); tx.rotate(3 * Math.PI / 2); }
            case 8 -> { tx.translate(0, w); tx.rotate(3 * Math.PI / 2); }
            default -> { return image; }
        }

        int imageType = image.getColorModel().hasAlpha()
                ? BufferedImage.TYPE_INT_ARGB
                : BufferedImage.TYPE_INT_RGB;
        BufferedImage rotated = new BufferedImage(destW, destH, imageType);
        Graphics2D g2d = rotated.createGraphics();
        try {
            g2d.drawImage(image, tx, null);
        } finally {
            g2d.dispose();
        }
        return rotated;
    }

    private int readU16BE(byte[] data, int offset) {
        return ((data[offset] & 0xFF) << 8) | (data[offset + 1] & 0xFF);
    }

    private int readU16(byte[] data, int offset, boolean littleEndian) {
        if (littleEndian) {
            return (data[offset] & 0xFF) | ((data[offset + 1] & 0xFF) << 8);
        }
        return ((data[offset] & 0xFF) << 8) | (data[offset + 1] & 0xFF);
    }

    private int readU32(byte[] data, int offset, boolean littleEndian) {
        if (littleEndian) {
            return (data[offset] & 0xFF)
                    | ((data[offset + 1] & 0xFF) << 8)
                    | ((data[offset + 2] & 0xFF) << 16)
                    | ((data[offset + 3] & 0xFF) << 24);
        }
        return ((data[offset] & 0xFF) << 24)
                | ((data[offset + 1] & 0xFF) << 16)
                | ((data[offset + 2] & 0xFF) << 8)
                | (data[offset + 3] & 0xFF);
    }

    private enum ImageFormat {
        JPEG, PNG, WEBP
    }
}
