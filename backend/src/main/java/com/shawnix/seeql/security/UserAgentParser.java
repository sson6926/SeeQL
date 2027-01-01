package com.shawnix.seeql.security;

import java.util.Locale;

public final class UserAgentParser {
    private UserAgentParser() {}

    public record ParsedAgent(String browser, String os, String deviceType) {}

    public static ParsedAgent parse(String userAgent) {
        if (userAgent == null || userAgent.isBlank()) {
            return new ParsedAgent("Trình duyệt không xác định", "Không xác định", "UNKNOWN");
        }
        String ua = userAgent.toLowerCase(Locale.ROOT);
        String browser = detectBrowser(ua);
        String os = detectOs(ua);
        String deviceType = detectDeviceType(ua, os);
        return new ParsedAgent(browser, os, deviceType);
    }

    private static String detectBrowser(String ua) {
        if (ua.contains("edg/") || ua.contains("edga/") || ua.contains("edgios/")) return "Microsoft Edge";
        if (ua.contains("opr/") || ua.contains("opera")) return "Opera";
        if (ua.contains("coccoc")) return "Cốc Cốc";
        if (ua.contains("brave")) return "Brave";
        if (ua.contains("firefox/") || ua.contains("fxios/")) return "Firefox";
        if (ua.contains("crios/") || (ua.contains("chrome/") && !ua.contains("chromium"))) return "Chrome";
        if (ua.contains("chromium/")) return "Chromium";
        if (ua.contains("safari/") && !ua.contains("chrome/") && !ua.contains("crios/")) return "Safari";
        if (ua.contains("postman")) return "Postman";
        if (ua.contains("curl/")) return "cURL";
        return "Trình duyệt khác";
    }

    private static String detectOs(String ua) {
        if (ua.contains("iphone") || ua.contains("ipad") || ua.contains("ipod") || ua.contains("cpu os")) return "iOS";
        if (ua.contains("android")) return "Android";
        if (ua.contains("windows")) return "Windows";
        if (ua.contains("mac os x") || ua.contains("macintosh")) return "macOS";
        if (ua.contains("cros")) return "ChromeOS";
        if (ua.contains("linux")) return "Linux";
        return "Không xác định";
    }

    private static String detectDeviceType(String ua, String os) {
        if (ua.contains("ipad") || (ua.contains("android") && !ua.contains("mobile")) || ua.contains("tablet")) {
            return "TABLET";
        }
        if (ua.contains("mobile") || ua.contains("iphone") || ua.contains("ipod") || "Android".equals(os) || "iOS".equals(os)) {
            return "MOBILE";
        }
        if ("Windows".equals(os) || "macOS".equals(os) || "Linux".equals(os) || "ChromeOS".equals(os)) {
            return "DESKTOP";
        }
        return "UNKNOWN";
    }
}
