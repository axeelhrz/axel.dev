"use client";

import { Box, Typography } from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import SectionContainer from "@/components/ui/SectionContainer";
import ProcessStepCard from "@/components/ui/ProcessStepCard";
import FadeInUp from "@/components/motion/FadeInUp";
import { useI18n } from "@/i18n/I18nProvider";
import { colors } from "@/theme/colors";

export default function ProcessSection() {
  const { processSteps, t } = useI18n();

  return (
    <SectionContainer id="proceso">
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
            {t.process.title}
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
            {t.process.subtitle}
          </Typography>
        </Box>
      </FadeInUp>

      <Box sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            right: "8%",
            width: { xs: 160, md: 280 },
            height: { xs: 160, md: 280 },
            borderRadius: "50%",
            background: colors.gradients.glowViolet,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.4,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "5%",
            left: "4%",
            width: { xs: 150, md: 260 },
            height: { xs: 150, md: 260 },
            borderRadius: "50%",
            background: colors.gradients.glowCyan,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.35,
          }}
        />

        <Grid2 container spacing={3} sx={{ position: "relative" }}>
          <Grid2 size={{ xs: 12, lg: 7 }}>
            <Box>
              {processSteps.map((step, index) => (
                <ProcessStepCard
                  key={step.step}
                  step={step}
                  index={index}
                  isLast={index === processSteps.length - 1}
                />
              ))}
            </Box>
          </Grid2>

          <Grid2 size={{ xs: 12, lg: 5 }}>
            <FadeInUp delay={0.15}>
              <Box
                sx={{
                  position: { lg: "sticky" },
                  top: { lg: 96 },
                  p: { xs: 2.5, md: 3 },
                  borderRadius: 3,
                  border: 1,
                  borderColor: "divider",
                  bgcolor: (t) =>
                    t.palette.mode === "dark"
                      ? "rgba(255,255,255,0.02)"
                      : "background.paper",
                  height: { lg: "fit-content" },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "text.secondary",
                    mb: 1.5,
                  }}
                >
                  {t.process.resultLabel}
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "1.125rem", md: "1.25rem" },
                    fontWeight: 600,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.35,
                    mb: 2,
                    background: colors.gradients.primary,
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {t.process.resultHeadline}
                </Typography>
                <Typography
                  color="text.secondary"
                  sx={{
                    fontSize: "0.875rem",
                    lineHeight: 1.7,
                    letterSpacing: "-0.01em",
                    mb: 2.5,
                  }}
                >
                  {t.process.resultDescription}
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
                  {Object.values(t.process.resultStats).map((item) => (
                    <Box
                      key={item.label}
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
                        {item.label}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.875rem",
                          fontWeight: 700,
                          letterSpacing: "-0.02em",
                          color: "primary.main",
                        }}
                      >
                        {item.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </FadeInUp>
          </Grid2>
        </Grid2>
      </Box>
    </SectionContainer>
  );
}
