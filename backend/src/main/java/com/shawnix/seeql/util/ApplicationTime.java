package com.shawnix.seeql.util;

import java.time.ZoneId;

/** Common zone for persisted local business timestamps. */
public final class ApplicationTime {
    public static final ZoneId ZONE = ZoneId.of("Asia/Ho_Chi_Minh");

    private ApplicationTime() {}
}
