"use client";

import { Box, Typography } from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import SectionContainer from "@/components/ui/SectionContainer";
import ProjectCard from "@/components/ui/ProjectCard";
import FadeInUp from "@/components/motion/FadeInUp";
import { useI18n } from "@/i18n/I18nProvider";
import { colors } from "@/theme/colors";

export default function ProjectsSection() {
  const { projects, t } = useI18n();
  const featured = projects.find((p) => p.featured)!;
  const secondary = projects.filter((p) => !p.featured);

  return (
    <SectionContainer id="proyectos" dark>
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
            {t.projects.title}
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
            {t.projects.subtitle}
          </Typography>
        </Box>
      </FadeInUp>

      <Box sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: "8%",
            right: "8%",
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
            bottom: "15%",
            left: "4%",
            width: { xs: 150, md: 260 },
            height: { xs: 150, md: 260 },
            borderRadius: "50%",
            background: colors.gradients.glowViolet,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.35,
          }}
        />

        <Box sx={{ position: "relative", mb: 2.5 }}>
          <ProjectCard project={featured} index={0} featured />
        </Box>

        <Grid2 container spacing={2.5}>
          {secondary.map((project, i) => (
            <Grid2 key={project.id} size={{ xs: 12, md: 6 }}>
              <ProjectCard project={project} index={i + 1} />
            </Grid2>
          ))}
        </Grid2>
      </Box>
    </SectionContainer>
  );
}
