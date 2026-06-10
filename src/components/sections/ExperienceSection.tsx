"use client";

import { Box, Typography } from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import SectionContainer from "@/components/ui/SectionContainer";
import ExperienceCard from "@/components/ui/ExperienceCard";
import FadeInUp from "@/components/motion/FadeInUp";
import { useI18n } from "@/i18n/I18nProvider";
import { colors } from "@/theme/colors";

export default function ExperienceSection() {
  const { experiences, t } = useI18n();

  return (
    <SectionContainer id="experiencia" dark>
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
            {t.experience.title}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              fontSize: { xs: "0.8125rem", md: "0.875rem" },
              lineHeight: 1.5,
              maxWidth: 380,
              letterSpacing: "-0.01em",
              textAlign: { xs: "left", sm: "right" },
            }}
          >
            {t.experience.subtitle}
          </Typography>
        </Box>
      </FadeInUp>

      <Box sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: "20%",
            left: "30%",
            width: { xs: 180, md: 320 },
            height: { xs: 180, md: 320 },
            borderRadius: "50%",
            background: colors.gradients.glowIndigo,
            filter: "blur(40px)",
            pointerEvents: "none",
            opacity: 0.5,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "10%",
            right: "20%",
            width: { xs: 160, md: 280 },
            height: { xs: 160, md: 280 },
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0, 167, 111, 0.15) 0%, transparent 65%)",
            filter: "blur(40px)",
            pointerEvents: "none",
            opacity: 0.6,
          }}
        />

        <Grid2 container spacing={2.5} sx={{ position: "relative" }}>
          {experiences.map((exp, index) => (
            <Grid2 key={exp.company} size={{ xs: 12, md: 6 }}>
              <ExperienceCard experience={exp} index={index} />
            </Grid2>
          ))}
        </Grid2>
      </Box>
    </SectionContainer>
  );
}
