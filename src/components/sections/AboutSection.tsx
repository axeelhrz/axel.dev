"use client";

import { Box, Typography, Stack, Chip, Link } from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import SectionContainer from "@/components/ui/SectionContainer";
import AboutPortrait from "@/components/ui/AboutPortrait";
import FadeInUp from "@/components/motion/FadeInUp";
import { siteConfig } from "@/data/site";
import { colors } from "@/theme/colors";
import { useI18n } from "@/i18n/I18nProvider";

const highlightIcons: Record<string, React.ReactNode> = {
  saas: <RocketLaunchOutlinedIcon sx={{ fontSize: 14 }} />,
  enterprise: <BusinessCenterOutlinedIcon sx={{ fontSize: 14 }} />,
  own_products: <AutoAwesomeOutlinedIcon sx={{ fontSize: 14 }} />,
  automation: <HubOutlinedIcon sx={{ fontSize: 14 }} />,
};

const highlightKeys = ["saas", "enterprise", "own_products", "automation"] as const;
const focusAreaKeys = ["specialty", "focus", "modality"] as const;

export default function AboutSection() {
  const { t } = useI18n();

  return (
    <SectionContainer id="sobre-mi" dark>
      <FadeInUp>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            gap: 2,
            mb: { xs: 3.5, md: 5 },
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "1.375rem", md: "1.5rem" },
              fontWeight: 600,
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
            }}
          >
            {t.about.title}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              fontSize: { xs: "0.8125rem", md: "0.875rem" },
              lineHeight: 1.5,
              maxWidth: 400,
              letterSpacing: "-0.01em",
              textAlign: { xs: "left", sm: "right" },
            }}
          >
            {t.about.subtitle}
          </Typography>
        </Box>
      </FadeInUp>

      <Box sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: "15%",
            left: "5%",
            width: { xs: 180, md: 300 },
            height: { xs: 180, md: 300 },
            borderRadius: "50%",
            background: colors.gradients.glowIndigo,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.4,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "10%",
            right: "8%",
            width: { xs: 150, md: 260 },
            height: { xs: 150, md: 260 },
            borderRadius: "50%",
            background: colors.gradients.glowCyan,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.3,
          }}
        />

        <Grid2
          container
          spacing={{ xs: 3, md: 5 }}
          alignItems="center"
          sx={{ position: "relative" }}
        >
          <Grid2 size={{ xs: 12, md: 5 }}>
            <FadeInUp>
              <AboutPortrait
                src="/images/about/image.png"
                alt={t.about.photoAlt}
              />
            </FadeInUp>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 7 }}>
            <FadeInUp delay={0.1}>
              <Stack spacing={2.5}>
                <Box>
                  <Typography
                    sx={{
                      fontSize: { xs: "1.5rem", md: "1.75rem" },
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                      lineHeight: 1.2,
                      mb: 0.5,
                    }}
                  >
                    {siteConfig.name}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.9375rem",
                      fontWeight: 500,
                      color: "primary.main",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {t.about.role}
                  </Typography>
                </Box>

                <Stack spacing={1.75}>
                  {t.about.paragraphs.map((paragraph) => (
                    <Typography
                      key={paragraph.slice(0, 40)}
                      color="text.secondary"
                      sx={{
                        fontSize: { xs: "0.875rem", md: "0.9375rem" },
                        lineHeight: 1.75,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {paragraph}
                    </Typography>
                  ))}
                </Stack>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.875 }}>
                  {highlightKeys.map((key) => (
                    <Chip
                      key={key}
                      icon={
                        <Box sx={{ display: "flex", color: "primary.main", ml: 0.5 }}>
                          {highlightIcons[key] ?? (
                            <AutoAwesomeOutlinedIcon sx={{ fontSize: 14 }} />
                          )}
                        </Box>
                      }
                      label={t.about.highlights[key]}
                      size="small"
                      sx={{
                        height: 28,
                        fontSize: "0.75rem",
                        fontWeight: 500,
                        borderRadius: 2,
                        bgcolor: (t) =>
                          t.palette.mode === "dark"
                            ? "rgba(255,255,255,0.03)"
                            : colors.light.surfaceElevated,
                        border: 1,
                        borderColor: "divider",
                        "& .MuiChip-icon": { ml: 0.75 },
                      }}
                    />
                  ))}
                </Box>

                <Stack direction="row" flexWrap="wrap" gap={1}>
                  <Chip
                    icon={<LocationOnOutlinedIcon sx={{ fontSize: "16px !important" }} />}
                    label={t.common.location}
                    variant="outlined"
                    sx={{ borderRadius: 2, fontWeight: 500 }}
                  />
                  <Chip
                    icon={<WorkOutlineOutlinedIcon sx={{ fontSize: "16px !important" }} />}
                    label={t.brand.availability}
                    sx={{
                      borderRadius: 2,
                      fontWeight: 500,
                      bgcolor: colors.alpha.primary12,
                      color: "primary.main",
                      border: 1,
                      borderColor: `${colors.brand.primary}33`,
                    }}
                  />
                </Stack>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                    gap: 1.25,
                  }}
                >
                  {focusAreaKeys.map((key) => (
                    <Box
                      key={key}
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        border: 1,
                        borderColor: "divider",
                        bgcolor: (t) =>
                          t.palette.mode === "dark"
                            ? "rgba(255,255,255,0.02)"
                            : colors.light.surfaceElevated,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "0.625rem",
                          color: "text.secondary",
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          mb: 0.25,
                        }}
                      >
                        {t.about.focusAreas[key].label}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          letterSpacing: "-0.02em",
                          lineHeight: 1.35,
                        }}
                      >
                        {t.about.focusAreas[key].value}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                  <Link
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="none"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      color: "text.secondary",
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      transition: "color 0.2s ease",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    <GitHubIcon sx={{ fontSize: 18 }} />
                    {t.common.github}
                  </Link>
                  <Link
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    underline="none"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      color: "text.secondary",
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      transition: "color 0.2s ease",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    <LinkedInIcon sx={{ fontSize: 18 }} />
                    {t.common.linkedin}
                  </Link>
                  <Link
                    href={`mailto:${siteConfig.email}`}
                    underline="none"
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.75,
                      color: "text.secondary",
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      transition: "color 0.2s ease",
                      wordBreak: "break-all",
                      maxWidth: "100%",
                      "&:hover": { color: "primary.main" },
                    }}
                  >
                    <EmailOutlinedIcon sx={{ fontSize: 18 }} />
                    {siteConfig.email}
                  </Link>
                </Stack>
              </Stack>
            </FadeInUp>
          </Grid2>
        </Grid2>
      </Box>
    </SectionContainer>
  );
}
