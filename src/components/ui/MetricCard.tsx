"use client";

import { Box, Paper, Typography } from "@mui/material";
import LayersOutlinedIcon from "@mui/icons-material/LayersOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import CountUp from "@/components/ui/CountUp";
import { fontFamilies } from "@/theme/fonts";
import { colors } from "@/theme/colors";
import type { Metric } from "@/types";

const iconMap: Record<string, React.ReactNode> = {
  LayersOutlined: <LayersOutlinedIcon sx={{ fontSize: 15 }} />,
  RocketLaunchOutlined: <RocketLaunchOutlinedIcon sx={{ fontSize: 15 }} />,
  BusinessOutlined: <BusinessOutlinedIcon sx={{ fontSize: 15 }} />,
  PublicOutlined: <PublicOutlinedIcon sx={{ fontSize: 15 }} />,
};

type MetricCardProps = {
  metric: Metric;
};

export default function MetricCard({ metric }: MetricCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2, md: 2.5 },
        height: "100%",
        borderRadius: 2.5,
        transition: "border-color 0.2s ease, transform 0.2s ease",
        bgcolor: (t) =>
          t.palette.mode === "dark"
            ? "rgba(255,255,255,0.02)"
            : "background.paper",
        "&:hover": {
          borderColor: (t) =>
            t.palette.mode === "dark"
              ? colors.dark.borderHover
              : colors.light.borderHover,
          transform: "translateY(-2px)",
        },
      }}
    >
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          mb: 2,
          border: 1,
          borderColor: "divider",
          bgcolor: `${metric.accent}10`,
          color: metric.accent,
        }}
      >
        {iconMap[metric.icon]}
      </Box>

      <Typography
        component="div"
        sx={{
          fontFamily: fontFamilies.mono,
          fontSize: { xs: "1.5rem", sm: "1.625rem", md: "1.875rem" },
          fontWeight: 500,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          color: "text.primary",
          mb: 1,
          wordBreak: "break-word",
        }}
      >
        <CountUp value={metric.value} suffix={metric.suffix} />
      </Typography>

      <Typography
        sx={{
          fontSize: { xs: "0.8125rem", md: "0.875rem" },
          fontWeight: 600,
          letterSpacing: "-0.015em",
          color: "text.primary",
          mb: 0.5,
          lineHeight: 1.3,
        }}
      >
        {metric.title}
      </Typography>

      <Typography
        sx={{
          fontSize: "0.75rem",
          lineHeight: 1.5,
          color: "text.secondary",
        }}
      >
        {metric.description}
      </Typography>
    </Paper>
  );
}
