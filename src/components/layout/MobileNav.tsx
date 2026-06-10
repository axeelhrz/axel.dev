"use client";

import { useEffect } from "react";
import {
  Box,
  Drawer,
  Typography,
  Stack,
  Button,
  Divider,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion, AnimatePresence } from "framer-motion";
import type { NavLink } from "@/types";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { fontFamilies } from "@/theme/fonts";
import { colors } from "@/theme/colors";
import { useI18n } from "@/i18n/I18nProvider";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  links: NavLink[];
  activeSection: string;
  onNavigate: (href: string) => void;
};

export default function MobileNav({
  open,
  onClose,
  links,
  activeSection,
  onNavigate,
}: MobileNavProps) {
  const { t } = useI18n();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: "blur(8px)",
            bgcolor: (theme) =>
              theme.palette.mode === "dark"
                ? "rgba(0, 0, 0, 0.6)"
                : "rgba(0, 0, 0, 0.3)",
          },
        },
      }}
      PaperProps={{
        sx: {
          width: { xs: "100%", sm: 380 },
          maxWidth: "100vw",
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? colors.dark.surface : colors.light.bg,
          borderLeft: 1,
          borderColor: "divider",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          p: 3,
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          sx={{ mb: 4 }}
        >
          <Logo onClick={() => onNavigate("#inicio")} />
          <Stack direction="row" spacing={1} alignItems="center">
            <ThemeToggle />
            <Box
              component="button"
              onClick={onClose}
              aria-label={t.common.closeMenu}
              sx={{
                width: 36,
                height: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: 1,
                borderColor: "divider",
                borderRadius: 2,
                bgcolor: "transparent",
                color: "text.primary",
                cursor: "pointer",
              }}
            >
              <CloseIcon sx={{ fontSize: 20 }} />
            </Box>
          </Stack>
        </Stack>

        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ mb: 2, fontFamily: fontFamilies.mono }}
        >
          {t.common.navigation}
        </Typography>

        <Stack spacing={0.5} sx={{ flex: 1 }}>
          <AnimatePresence>
            {open &&
              links.map((link, index) => {
                const id = link.href.replace("#", "");
                const isActive = activeSection === id;

                return (
                  <Box
                    key={link.href}
                    component={motion.button}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.3 }}
                    onClick={() => onNavigate(link.href)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      textAlign: "left",
                      border: "none",
                      cursor: "pointer",
                      px: 2,
                      py: 1.75,
                      borderRadius: 2,
                      bgcolor: isActive ? colors.alpha.primary12 : "transparent",
                      color: isActive ? "primary.main" : "text.primary",
                      transition: "background-color 0.2s ease",
                      "&:hover": {
                        bgcolor: (theme) =>
                          theme.palette.mode === "dark"
                            ? "rgba(255, 255, 255, 0.05)"
                            : "rgba(0, 0, 0, 0.04)",
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "1.125rem",
                        fontWeight: isActive ? 600 : 400,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {link.label}
                    </Typography>
                    {isActive && (
                      <Box
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          bgcolor: "primary.main",
                        }}
                      />
                    )}
                  </Box>
                );
              })}
          </AnimatePresence>
        </Stack>

        <Divider sx={{ my: 3 }} />

        <Button
          fullWidth
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          onClick={() => onNavigate("#contacto")}
          sx={{
            py: 1.5,
            borderRadius: 2,
            fontWeight: 500,
            background: colors.gradients.primary,
            boxShadow: colors.shadows.primaryDark,
          }}
        >
          {t.common.requestQuote}
        </Button>
      </Box>
    </Drawer>
  );
}
