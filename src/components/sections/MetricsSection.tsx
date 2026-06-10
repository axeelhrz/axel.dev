"use client";

import { Box, Typography } from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import SectionContainer from "@/components/ui/SectionContainer";
import MetricCard from "@/components/ui/MetricCard";
import { useI18n } from "@/i18n/I18nProvider";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import FadeInUp from "@/components/motion/FadeInUp";

export default function MetricsSection() {
  const { metrics, t } = useI18n();

  return (
    <SectionContainer sx={{ py: { xs: 6, md: 8 } }}>
      <FadeInUp>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            gap: 2,
            mb: { xs: 3, md: 4 },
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
            {t.metrics.title}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              fontSize: { xs: "0.8125rem", md: "0.875rem" },
              lineHeight: 1.5,
              maxWidth: 360,
              letterSpacing: "-0.01em",
              textAlign: { xs: "left", sm: "right" },
            }}
          >
            {t.metrics.subtitle}
          </Typography>
        </Box>
      </FadeInUp>

      <StaggerContainer>
        <Grid2 container spacing={2}>
          {metrics.map((metric) => (
            <Grid2 key={metric.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <StaggerItem>
                <MetricCard metric={metric} />
              </StaggerItem>
            </Grid2>
          ))}
        </Grid2>
      </StaggerContainer>
    </SectionContainer>
  );
}
