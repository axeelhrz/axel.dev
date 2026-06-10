"use client";

import { Box, Typography } from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import SectionContainer from "@/components/ui/SectionContainer";
import TechCategoryCard from "@/components/ui/TechCategoryCard";
import TechStackStrip from "@/components/ui/TechStackStrip";
import FadeInUp from "@/components/motion/FadeInUp";
import { featuredStack } from "@/data/technologies";
import { useI18n } from "@/i18n/I18nProvider";
import { colors } from "@/theme/colors";

export default function TechnologiesSection() {
  const { techCategories, t } = useI18n();

  return (
    <SectionContainer id="tecnologias" dark>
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
            {t.technologies.title}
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
            {t.technologies.subtitle}
          </Typography>
        </Box>
      </FadeInUp>

      <Box sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: "5%",
            left: "10%",
            width: { xs: 180, md: 300 },
            height: { xs: 180, md: 300 },
            borderRadius: "50%",
            background: colors.gradients.glowIndigo,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.45,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "20%",
            right: "5%",
            width: { xs: 160, md: 280 },
            height: { xs: 160, md: 280 },
            borderRadius: "50%",
            background: colors.gradients.glowCyan,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.35,
          }}
        />

        <FadeInUp delay={0.05}>
          <Box
            sx={{
              position: "relative",
              mb: { xs: 3, md: 4 },
              p: { xs: 2.5, md: 3 },
              borderRadius: 3,
              border: 1,
              borderColor: "divider",
              bgcolor: (t) =>
                t.palette.mode === "dark"
                  ? "rgba(255,255,255,0.02)"
                  : "background.paper",
              textAlign: "center",
            }}
          >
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
              Stack principal
            </Typography>
            <TechStackStrip items={featuredStack} />
          </Box>
        </FadeInUp>

        <Grid2 container spacing={2.5} sx={{ position: "relative" }}>
          {techCategories.map((category, index) => (
            <Grid2 key={category.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <TechCategoryCard category={category} index={index} />
            </Grid2>
          ))}
        </Grid2>
      </Box>
    </SectionContainer>
  );
}
