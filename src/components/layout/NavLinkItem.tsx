"use client";

import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { fontFamilies } from "@/theme/fonts";
import { useI18n } from "@/i18n/I18nProvider";

type NavLinkItemProps = {
  label: string;
  href: string;
  isActive: boolean;
  onClick: () => void;
  layoutId?: string;
};

export default function NavLinkItem({
  label,
  href,
  isActive,
  onClick,
  layoutId = "nav-active-pill",
}: NavLinkItemProps) {
  const { t } = useI18n();

  return (
    <Box
      component="button"
      onClick={onClick}
      aria-label={`${t.common.goTo} ${label}`}
      aria-current={isActive ? "page" : undefined}
      sx={{
        position: "relative",
        border: "none",
        background: "none",
        cursor: "pointer",
        px: 1.75,
        py: 0.875,
        borderRadius: 999,
        transition: "color 0.2s ease",
        color: isActive ? "text.primary" : "text.secondary",
        "&:hover": {
          color: "text.primary",
        },
      }}
    >
      {isActive && (
        <Box
          component={motion.span}
          layoutId={layoutId}
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
          sx={{
            position: "absolute",
            inset: 0,
            borderRadius: 999,
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.08)"
                : "rgba(0, 0, 0, 0.06)",
            border: 1,
            borderColor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(255, 255, 255, 0.1)"
                : "rgba(0, 0, 0, 0.06)",
          }}
        />
      )}
      <Typography
        component="span"
        sx={{
          position: "relative",
          zIndex: 1,
          fontSize: "0.8125rem",
          fontWeight: isActive ? 500 : 400,
          letterSpacing: "-0.01em",
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}
