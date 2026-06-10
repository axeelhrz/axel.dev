"use client";

import { Box, IconButton } from "@mui/material";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import { motion, AnimatePresence } from "framer-motion";
import { useColorMode } from "@/theme/ThemeRegistry";
import { useI18n } from "@/i18n/I18nProvider";

export default function ThemeToggle() {
  const { mode, toggleColorMode } = useColorMode();
  const { t } = useI18n();

  return (
    <IconButton
      onClick={toggleColorMode}
      aria-label={t.common.toggleTheme}
      size="small"
      sx={{
        width: 36,
        height: 36,
        border: 1,
        borderColor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(255, 255, 255, 0.1)"
            : "rgba(0, 0, 0, 0.08)",
        bgcolor: (theme) =>
          theme.palette.mode === "dark"
            ? "rgba(255, 255, 255, 0.04)"
            : "rgba(0, 0, 0, 0.02)",
        transition: "all 0.2s ease",
        "&:hover": {
          bgcolor: (theme) =>
            theme.palette.mode === "dark"
              ? "rgba(255, 255, 255, 0.08)"
              : "rgba(0, 0, 0, 0.04)",
          borderColor: "primary.main",
        },
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <Box
          component={motion.span}
          key={mode}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.2 }}
          sx={{ display: "flex" }}
        >
          {mode === "dark" ? (
            <LightModeOutlinedIcon sx={{ fontSize: 18 }} />
          ) : (
            <DarkModeOutlinedIcon sx={{ fontSize: 18 }} />
          )}
        </Box>
      </AnimatePresence>
    </IconButton>
  );
}
