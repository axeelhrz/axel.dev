"use client";

import { Box, Button } from "@mui/material";
import { localeLabels, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";
import { colors } from "@/theme/colors";

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useI18n();

  return (
    <Box
      sx={{
        display: "inline-flex",
        p: 0.375,
        borderRadius: 2,
        border: 1,
        borderColor: "divider",
        bgcolor: (t) =>
          t.palette.mode === "dark"
            ? "rgba(255,255,255,0.03)"
            : "rgba(0,0,0,0.02)",
      }}
    >
      {(["es", "en"] as Locale[]).map((code) => {
        const active = locale === code;
        return (
          <Button
            key={code}
            size="small"
            onClick={() => setLocale(code)}
            sx={{
              minWidth: compact ? 34 : 40,
              px: compact ? 1 : 1.25,
              py: 0.5,
              borderRadius: 1.5,
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              color: active ? "primary.main" : "text.secondary",
              bgcolor: active ? colors.alpha.primary12 : "transparent",
              boxShadow: "none",
              "&:hover": {
                bgcolor: active ? colors.alpha.primary15 : colors.alpha.primary12,
                boxShadow: "none",
              },
            }}
          >
            {localeLabels[code]}
          </Button>
        );
      })}
    </Box>
  );
}
