"use client";

import { Box, Typography, Button, Stack } from "@mui/material";
import Grid from "@mui/material/Grid2";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import { motion } from "framer-motion";
import { heroTechStack } from "@/data/hero";
import { useI18n } from "@/i18n/I18nProvider";
import { scrollToSection } from "@/lib/scroll";
import { fontFamilies } from "@/theme/fonts";
import { colors } from "@/theme/colors";
import InteractiveDashboard from "@/components/ui/InteractiveDashboard";
import HeroTechPill from "@/components/ui/HeroTechPill";

function HeroBackground() {
  return (
    <>
      {/* Grid */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: (t) =>
            t.palette.mode === "dark"
              ? `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`
              : `linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
                 linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 20%, transparent 75%)",
          pointerEvents: "none",
        }}
      />
      {/* Orbs */}
      <Box
        component={motion.div}
        animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        sx={{
          position: "absolute",
          top: "5%",
          right: "5%",
          width: { xs: 280, md: 480 },
          height: { xs: 280, md: 480 },
          borderRadius: "50%",
          background: colors.gradients.glowIndigo,
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          left: "-5%",
          width: { xs: 200, sm: 280, md: 360 },
          height: { xs: 200, sm: 280, md: 360 },
          borderRadius: "50%",
          background: colors.gradients.glowCyan,
          pointerEvents: "none",
        }}
      />
    </>
  );
}

export default function HeroSection() {
  const { t } = useI18n();

  return (
    <Box
      id="inicio"
      component="section"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        pt: { xs: 14, md: 10 },
        pb: { xs: 10, md: 8 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      <HeroBackground />

      <Box
        sx={{
          width: "100%",
          maxWidth: 1180,
          mx: "auto",
          px: { xs: 2.5, sm: 3 },
          position: "relative",
          zIndex: 1,
        }}
      >
        <Grid container spacing={{ xs: 8, lg: 6 }} alignItems="center">
          {/* Copy — reordered for impact */}
          <Grid size={{ xs: 12, lg: 6 }} order={{ xs: 1, lg: 1 }}>
            <Stack spacing={0}>
              {/* Status pill — first */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: { xs: 0.75, sm: 1.25 },
                    maxWidth: "100%",
                    px: { xs: 1.25, sm: 1.75 },
                    py: 0.75,
                    mb: 3,
                    borderRadius: 999,
                    border: 1,
                    borderColor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255,255,255,0.1)"
                        : "rgba(0,0,0,0.08)",
                    bgcolor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255,255,255,0.04)"
                        : "rgba(255,255,255,0.7)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <Box
                    component={motion.span}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "#22c55e",
                      boxShadow: "0 0 12px rgba(34,197,94,0.5)",
                    }}
                  />
                  <Typography
                    sx={{
                      fontFamily: fontFamilies.mono,
                      fontSize: "0.7rem",
                      fontWeight: 500,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "text.secondary",
                    }}
                  >
                    {t.brand.availability}
                  </Typography>
                  <Box sx={{ width: 4, height: 4, borderRadius: "50%", bgcolor: "divider" }} />
                  <Typography
                    sx={{
                      fontFamily: fontFamilies.mono,
                      fontSize: "0.7rem",
                      color: "text.secondary",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {t.common.location}
                  </Typography>
                  <Box sx={{ width: 4, height: 4, borderRadius: "50%", bgcolor: "divider" }} />
                  <Typography
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 500,
                      color: "primary.main",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {t.brand.title}
                  </Typography>
                </Box>
              </Box>

              {/* Headline — two lines, gradient accent */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Typography
                  component="h1"
                  sx={{
                    fontSize: { xs: "2rem", sm: "3rem", md: "3.75rem", lg: "4rem" },
                    fontWeight: 600,
                    letterSpacing: "-0.045em",
                    lineHeight: 1.02,
                    color: "text.primary",
                    mb: 0.5,
                  }}
                >
                  {t.hero.line1}
                </Typography>
                <Typography
                  component="span"
                  sx={{
                    display: "block",
                    fontSize: { xs: "2rem", sm: "3rem", md: "3.75rem", lg: "4rem" },
                    fontWeight: 600,
                    letterSpacing: "-0.045em",
                    lineHeight: 1.05,
                    background: (theme) =>
                      theme.palette.mode === "dark"
                        ? colors.gradients.headlineDark
                        : colors.gradients.headlineLight,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {t.hero.line2}
                </Typography>
              </Box>

              {/* Subtitle */}
              <Typography
                component={motion.p}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                sx={{
                  mt: 3,
                  mb: 4,
                  maxWidth: 480,
                  fontSize: { xs: "1rem", md: "1.125rem" },
                  lineHeight: 1.75,
                  letterSpacing: "-0.018em",
                  color: "text.secondary",
                  fontWeight: 400,
                }}
              >
                {t.hero.subtitle}
              </Typography>

              {/* CTAs — before tech stack */}
              <Stack
                component={motion.div}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                direction={{ xs: "column", sm: "row" }}
                spacing={1.5}
                sx={{ mb: 4 }}
              >
                <Button
                  component={motion.button}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  variant="contained"
                  size="large"
                  fullWidth
                  endIcon={<ArrowForwardIcon />}
                  onClick={() => scrollToSection("#proyectos")}
                  sx={{
                    px: 3,
                    py: 1.5,
                    width: { xs: "100%", sm: "auto" },
                    borderRadius: 2.5,
                    fontWeight: 500,
                    fontSize: "0.9375rem",
                    background: (t) =>
                      t.palette.mode === "dark" ? colors.gradients.primary : undefined,
                    boxShadow: (t) =>
                      t.palette.mode === "dark"
                        ? colors.shadows.primaryDark
                        : colors.shadows.primaryLight,
                    "&:hover": {
                      background: (t) =>
                        t.palette.mode === "dark"
                          ? colors.gradients.primaryHover
                          : undefined,
                      boxShadow: (t) =>
                        t.palette.mode === "dark"
                          ? colors.shadows.primaryDarkHover
                            : colors.shadows.primaryLightHover,
                    },
                  }}
                >
                  {t.hero.ctaPrimary}
                </Button>
                <Button
                  component={motion.button}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  variant="outlined"
                  size="large"
                  fullWidth
                  startIcon={<PlayCircleOutlineIcon />}
                  onClick={() => scrollToSection("#contacto")}
                  sx={{
                    px: 3,
                    py: 1.5,
                    width: { xs: "100%", sm: "auto" },
                    borderRadius: 2.5,
                    fontWeight: 500,
                    fontSize: "0.9375rem",
                    borderColor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255,255,255,0.12)"
                        : "rgba(0,0,0,0.12)",
                    bgcolor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255,255,255,0.03)"
                        : "rgba(255,255,255,0.6)",
                    backdropFilter: "blur(8px)",
                    color: "text.primary",
                    "&:hover": {
                      borderColor: "primary.main",
                      bgcolor: colors.alpha.primary12,
                    },
                  }}
                >
                  {t.hero.ctaSecondary}
                </Button>
              </Stack>

              {/* Tech stack — last, horizontal */}
              <Box>
                <Typography
                  component={motion.span}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.45 }}
                  sx={{
                    display: "block",
                    mb: 1.5,
                    fontFamily: fontFamilies.mono,
                    fontSize: "0.65rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "text.secondary",
                  }}
                >
                  {t.common.stackMain}
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {heroTechStack.map((tech, i) => (
                    <HeroTechPill
                      key={tech.name}
                      name={tech.name}
                      color={tech.color}
                      logo={tech.logo}
                      index={i}
                    />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Grid>

          {/* Dashboard — right, with glow behind */}
          <Grid size={{ xs: 12, lg: 6 }} order={{ xs: 2, lg: 2 }}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              sx={{ position: "relative" }}
            >
              <Box
                sx={{
                  position: "absolute",
                  inset: "-10%",
                  background: colors.gradients.glowIndigo,
                  pointerEvents: "none",
                }}
              />
              <InteractiveDashboard />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
