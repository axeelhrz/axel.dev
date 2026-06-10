"use client";

import {
  Box,
  Container,
  Typography,
  Stack,
  Button,
  Chip,
} from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { motion } from "framer-motion";
import Logo from "@/components/layout/Logo";
import ContactChannelCard from "@/components/ui/ContactChannelCard";
import { siteConfig } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";
import { colors } from "@/theme/colors";
import { scrollToSection } from "@/lib/scroll";

function FooterNavLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <Box
      component="button"
      onClick={() => scrollToSection(href)}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.5,
        border: "none",
        background: "none",
        cursor: "pointer",
        p: 0,
        color: "text.secondary",
        fontSize: "0.875rem",
        fontWeight: 500,
        letterSpacing: "-0.01em",
        textAlign: "left",
        transition: "color 0.2s ease, gap 0.2s ease",
        "&:hover": {
          color: "primary.main",
          "& .footer-nav-arrow": {
            opacity: 1,
            transform: "translateX(0)",
          },
        },
      }}
    >
      {label}
      <ArrowForwardIcon
        className="footer-nav-arrow"
        sx={{
          fontSize: 14,
          opacity: 0,
          transform: "translateX(-4px)",
          transition: "opacity 0.2s ease, transform 0.2s ease",
        }}
      />
    </Box>
  );
}

export default function Footer() {
  const { navLinks, t } = useI18n();
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        overflow: "hidden",
        borderTop: 1,
        borderColor: "divider",
        bgcolor: (theme) =>
          theme.palette.mode === "dark" ? colors.dark.bg : colors.light.surfaceElevated,
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: "-20%",
          left: "10%",
          width: { xs: 200, md: 360 },
          height: { xs: 200, md: 360 },
          borderRadius: "50%",
          background: colors.gradients.glowIndigo,
          filter: "blur(64px)",
          pointerEvents: "none",
          opacity: 0.35,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "-30%",
          right: "5%",
          width: { xs: 180, md: 300 },
          height: { xs: 180, md: 300 },
          borderRadius: "50%",
          background: colors.gradients.glowCyan,
          filter: "blur(64px)",
          pointerEvents: "none",
          opacity: 0.25,
        }}
      />

      <Container
        maxWidth="lg"
        sx={{ position: "relative", py: { xs: 6, md: 8 }, px: { xs: 2, sm: 3 } }}
      >
        <Grid2 container spacing={{ xs: 4, md: 5 }}>
          <Grid2 size={{ xs: 12, lg: 5 }}>
            <Stack spacing={2.5}>
              <Logo onClick={() => scrollToSection("#inicio")} />

              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "1.125rem", md: "1.25rem" },
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.3,
                    mb: 0.25,
                  }}
                >
                  {siteConfig.name}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "primary.main",
                    letterSpacing: "-0.01em",
                    mb: 1.25,
                  }}
                >
                  {t.brand.title}
                </Typography>
                <Typography
                  color="text.secondary"
                  sx={{
                    fontSize: "0.875rem",
                    lineHeight: 1.7,
                    letterSpacing: "-0.01em",
                    maxWidth: 360,
                  }}
                >
                  {t.brand.tagline}
                </Typography>
              </Box>

              <Stack direction="row" flexWrap="wrap" gap={1}>
                <Chip
                  icon={
                    <WorkOutlineOutlinedIcon sx={{ fontSize: "16px !important" }} />
                  }
                    label={t.brand.availability}
                  size="small"
                  sx={{
                    height: 28,
                    fontWeight: 600,
                    borderRadius: 2,
                    bgcolor: colors.alpha.primary12,
                    color: "primary.main",
                    border: 1,
                    borderColor: `${colors.brand.primary}33`,
                  }}
                />
                <Chip
                  icon={
                    <LocationOnOutlinedIcon sx={{ fontSize: "16px !important" }} />
                  }
                    label={t.common.location}
                  variant="outlined"
                  size="small"
                  sx={{ height: 28, fontWeight: 500, borderRadius: 2 }}
                />
              </Stack>

              <Button
                component={motion.button}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                variant="contained"
                endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                onClick={() => scrollToSection("#contacto")}
                sx={{
                  alignSelf: "flex-start",
                  px: 2.5,
                  py: 1.25,
                  borderRadius: 2.5,
                  fontWeight: 600,
                  fontSize: "0.875rem",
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
                {t.footer.writeMe}
              </Button>
            </Stack>
          </Grid2>

          <Grid2 size={{ xs: 12, sm: 6, lg: 3 }}>
            <Typography
              sx={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "text.secondary",
                mb: 2,
              }}
            >
              {t.footer.navigation}
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                },
                gap: 1.25,
              }}
            >
              {navLinks.map((link) => (
                <FooterNavLink key={link.href} label={link.label} href={link.href} />
              ))}
            </Box>
          </Grid2>

          <Grid2 size={{ xs: 12, sm: 6, lg: 4 }}>
            <Typography
              sx={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "text.secondary",
                mb: 2,
              }}
            >
              {t.footer.contact}
            </Typography>
            <Stack spacing={1.25}>
              <ContactChannelCard
                href={`mailto:${siteConfig.email}`}
                    label={t.common.email}
                value={siteConfig.email}
                icon={<EmailOutlinedIcon sx={{ fontSize: 20 }} />}
                external={false}
              />
              <ContactChannelCard
                href={siteConfig.github}
                    label={t.common.github}
                value="@axeelhrz"
                icon={<GitHubIcon sx={{ fontSize: 20 }} />}
              />
              <ContactChannelCard
                href={siteConfig.linkedin}
                    label={t.common.linkedin}
                value="Axel Hernández"
                icon={<LinkedInIcon sx={{ fontSize: 20 }} />}
              />
            </Stack>
          </Grid2>
        </Grid2>

        <Box
          sx={{
            mt: { xs: 5, md: 6 },
            pt: 3,
            borderTop: 1,
            borderColor: "divider",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Typography
            color="text.secondary"
            sx={{
              fontSize: "0.8125rem",
              letterSpacing: "-0.01em",
            }}
          >
            © {year} {siteConfig.name}. {t.footer.rights}
          </Typography>

          <Button
            component={motion.button}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            variant="outlined"
            size="small"
            startIcon={<ArrowUpwardIcon sx={{ fontSize: 16 }} />}
            onClick={scrollToTop}
            sx={{
              borderRadius: 2,
              fontWeight: 500,
              fontSize: "0.8125rem",
              borderColor: "divider",
              color: "text.secondary",
              bgcolor: (t) =>
                t.palette.mode === "dark"
                  ? "rgba(255,255,255,0.02)"
                  : "background.paper",
              "&:hover": {
                borderColor: "primary.main",
                bgcolor: colors.alpha.primary12,
                color: "primary.main",
              },
            }}
          >
            {t.footer.backToTop}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
