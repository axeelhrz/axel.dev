"use client";

import { useState, useMemo } from "react";
import { Box, Stack, Button, IconButton, useTheme, useMediaQuery } from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { scrollToSection } from "@/lib/scroll";
import { useI18n } from "@/i18n/I18nProvider";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import Logo from "./Logo";
import NavLinkItem from "./NavLinkItem";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";
import { colors } from "@/theme/colors";

const NAVBAR_HEIGHT = 72;

export default function Header() {
  const { navLinks, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  const sectionIds = useMemo(
    () => navLinks.map((link) => link.href.replace("#", "")),
    []
  );
  const activeSection = useActiveSection(sectionIds);
  const scrollProgress = useScrollProgress();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  const handleNavClick = (href: string) => {
    scrollToSection(href);
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Scroll progress */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          zIndex: 1400,
          pointerEvents: "none",
        }}
      >
        <Box
          component={motion.div}
          sx={{
            height: "100%",
            width: `${scrollProgress * 100}%`,
            background: `linear-gradient(90deg, ${colors.brand.indigo}, ${colors.brand.accent})`,
            boxShadow: `0 0 12px ${colors.alpha.primary35}`,
          }}
        />
      </Box>

      <Box
        component={motion.header}
        initial={{ y: 0 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1300,
          pt: { xs: 1.5, md: 2 },
          px: { xs: 2, md: 3 },
          pointerEvents: "none",
        }}
      >
        <Box
          sx={{
            maxWidth: 1140,
            mx: "auto",
            pointerEvents: "auto",
          }}
        >
          <Box
            component={motion.div}
            animate={{
              scale: scrolled ? 0.98 : 1,
            }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              minHeight: NAVBAR_HEIGHT - 16,
              px: { xs: 1.5, md: 2 },
              py: 1,
              borderRadius: scrolled ? 3 : 2.5,
              border: 1,
              borderColor: scrolled
                ? (t) =>
                    t.palette.mode === "dark"
                      ? "rgba(255, 255, 255, 0.1)"
                      : "rgba(0, 0, 0, 0.08)"
                : "transparent",
              bgcolor: scrolled
                ? (t) =>
                    t.palette.mode === "dark"
                      ? "rgba(7, 7, 13, 0.78)"
                      : "rgba(248, 249, 252, 0.82)"
                : (t) =>
                    t.palette.mode === "dark"
                      ? "rgba(7, 7, 13, 0.45)"
                      : "rgba(248, 249, 252, 0.55)",
              backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(12px)",
              WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(12px)",
              boxShadow: scrolled
                ? (t) =>
                    t.palette.mode === "dark"
                      ? "0 8px 32px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255,255,255,0.06)"
                      : "0 8px 32px rgba(0, 0, 0, 0.08), inset 0 1px 0 rgba(255,255,255,0.8)"
                : "none",
              transition: "border-color 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease",
            }}
          >
            {/* Logo + idioma (izquierda, libera espacio al nav) */}
            <Stack
              direction="row"
              spacing={1.25}
              alignItems="center"
              sx={{ flexShrink: 0 }}
            >
              <Logo onClick={() => handleNavClick("#inicio")} compact={isMobile} />
              {!isMobile && <LanguageSwitcher />}
            </Stack>

            {/* Desktop nav — constrained between logo and actions */}
            {!isMobile && (
              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                  display: "flex",
                  justifyContent: "center",
                  px: { lg: 0.5, xl: 1 },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  sx={{
                    maxWidth: "100%",
                    px: 0.75,
                    py: 0.5,
                    borderRadius: 999,
                    bgcolor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.03)"
                        : "rgba(0, 0, 0, 0.03)",
                    border: 1,
                    borderColor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.06)"
                        : "rgba(0, 0, 0, 0.04)",
                  }}
                >
                  {navLinks.map((link) => {
                    const id = link.href.replace("#", "");
                    return (
                      <NavLinkItem
                        key={link.href}
                        label={link.label}
                        href={link.href}
                        isActive={activeSection === id}
                        onClick={() => handleNavClick(link.href)}
                      />
                    );
                  })}
                </Stack>
              </Box>
            )}

            {/* Actions */}
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ flexShrink: 0, ml: isMobile ? 0 : "auto" }}
            >
              {!isMobile && <ThemeToggle />}

              {!isMobile && (
                <Button
                  component={motion.button}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  variant="contained"
                  color="primary"
                  endIcon={
                    <ArrowForwardIcon
                      sx={{
                        fontSize: 16,
                        transition: "transform 0.2s ease",
                        ".MuiButton-root:hover &": { transform: "translateX(3px)" },
                      }}
                    />
                  }
                  onClick={() => handleNavClick("#contacto")}
                  sx={{
                    px: 2.25,
                    py: 1,
                    borderRadius: 2,
                    fontWeight: 500,
                    fontSize: "0.8125rem",
                    whiteSpace: "nowrap",
                    background: (t) =>
                      t.palette.mode === "dark" ? colors.gradients.primary : undefined,
                    boxShadow: colors.shadows.primaryDark,
                    "&:hover": {
                      background: colors.gradients.primaryHover,
                      boxShadow: colors.shadows.primaryDarkHover,
                    },
                  }}
                >
                  {t.common.requestQuote}
                </Button>
              )}

              {isMobile && (
                <>
                  <LanguageSwitcher compact />
                <IconButton
                  onClick={() => setDrawerOpen(true)}
                  aria-label={t.common.openMenu}
                  sx={{
                    width: 40,
                    height: 40,
                    border: 1,
                    borderColor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.1)"
                        : "rgba(0, 0, 0, 0.08)",
                    bgcolor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255, 255, 255, 0.04)"
                        : "rgba(0, 0, 0, 0.02)",
                  }}
                >
                  <MenuRoundedIcon sx={{ fontSize: 22 }} />
                </IconButton>
                </>
              )}
            </Stack>
          </Box>
        </Box>
      </Box>

      <MobileNav
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        links={navLinks}
        activeSection={activeSection}
        onNavigate={handleNavClick}
      />
    </>
  );
}
