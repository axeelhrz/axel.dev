"use client";

import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { fontFamilies } from "@/theme/fonts";
import { siteConfig } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";
import { colors } from "@/theme/colors";

type LogoProps = {
  onClick: () => void;
  compact?: boolean;
};

export default function Logo({ onClick, compact = false }: LogoProps) {
  const { t } = useI18n();

  return (
    <Box
      component={motion.button}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label={t.common.goHome}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        border: "none",
        background: "none",
        cursor: "pointer",
        p: 0,
        color: "text.primary",
      }}
    >
      <Box
        sx={{
          width: compact ? 8 : 9,
          height: compact ? 8 : 9,
          borderRadius: "50%",
          bgcolor: "primary.main",
          boxShadow: (theme) =>
            theme.palette.mode === "dark"
              ? colors.shadows.logo
              : colors.shadows.logoLight,
          flexShrink: 0,
        }}
      />
      <Typography
        component="span"
        sx={{
          fontFamily: fontFamilies.mono,
          fontWeight: 600,
          fontSize: compact ? "0.85rem" : "0.9rem",
          letterSpacing: "0.1em",
        }}
      >
        {siteConfig.logo}
      </Typography>
    </Box>
  );
}
