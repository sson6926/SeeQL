package com.shawnix.seeql.util;

import java.text.Normalizer;
import java.util.Locale;

public final class ProblemSlug {
    private ProblemSlug() {}

    public static String normalize(String value) {
        if (value == null) return "";
        return Normalizer.normalize(value.toLowerCase(Locale.ROOT).replace('đ', 'd'), Normalizer.Form.NFD)
                .replaceAll("\\p{M}+", "")
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");
    }

}
