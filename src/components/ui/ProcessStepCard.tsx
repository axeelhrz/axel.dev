"use client";

import { useState } from "react";
import { Box, Paper, Typography, Stack, Chip } from "@mui/material";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import { motion } from "framer-motion";
import { colors } from "@/theme/colors";
import type { ProcessStep } from "@/types";

const stepIcons: Record<string, React.ReactNode> = {
  ExploreOutlined: <ExploreOutlinedIcon sx={{ fontSize: 20 }} />,
  AccountTreeOutlined: <AccountTreeOutlinedIcon sx={{ fontSize: 20 }} />,
  CodeOutlined: <CodeOutlinedIcon sx={{ fontSize: 20 }} />,
  SpeedOutlined: <SpeedOutlinedIcon sx={{ fontSize: 20 }} />,
  RocketLaunchOutlined: <RocketLaunchOutlinedIcon sx={{ fontSize: 20 }} />,
};

type ProcessStepCardProps = {
  step: ProcessStep;
  index: number;
  isLast: boolean;
};

export default function ProcessStepCard({ step, index, isLast }: ProcessStepCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        gap: { xs: 2, md: 3 },
        position: "relative",
        pb: isLast ? 0 : { xs: 3, md: 4 },
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          flexShrink: 0,
          width: { xs: 40, md: 48 },
        }}
      >
        <Box
          component={motion.div}
          animate={{
            scale: hovered ? 1.06 : 1,
            boxShadow: hovered
              ? `0 0 24px ${step.accent}45`
              : `0 0 0px transparent`,
          }}
          transition={{ duration: 0.3 }}
          sx={{
            width: { xs: 40, md: 48 },
            height: { xs: 40, md: 48 },
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: step.accentMuted,
            color: step.accent,
            border: 2,
            borderColor: hovered ? `${step.accent}66` : `${step.accent}33`,
            fontWeight: 700,
            fontSize: { xs: "0.875rem", md: "1rem" },
            letterSpacing: "-0.02em",
            zIndex: 1,
            transition: "border-color 0.3s ease",
          }}
        >
          {step.step}
        </Box>

        {!isLast && (
          <Box
            sx={{
              flex: 1,
              width: 2,
              mt: 1,
              minHeight: { xs: 48, md: 64 },
              background: `linear-gradient(180deg, ${step.accent}55 0%, ${step.accent}10 100%)`,
              borderRadius: 999,
            }}
          />
        )}
      </Box>

      <Paper
        component={motion.article}
        elevation={0}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        initial={{ opacity: 0, x: 16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, delay: index * 0.08 }}
        whileHover={{ y: -4 }}
        sx={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          p: { xs: 2.25, md: 2.75 },
          borderRadius: 3,
          bgcolor: (t) =>
            t.palette.mode === "dark"
              ? "rgba(255,255,255,0.02)"
              : "background.paper",
          border: 1,
          borderColor: hovered ? `${step.accent}55` : "divider",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
          boxShadow: hovered
            ? `0 16px 40px ${step.accent}16, 0 0 0 1px ${step.accent}18`
            : "none",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse 70% 80% at 100% 0%, ${step.accentMuted} 0%, transparent 70%)`,
            opacity: hovered ? 1 : 0.3,
            transition: "opacity 0.35s ease",
            pointerEvents: "none",
          },
        }}
      >
        <Stack spacing={1.75} sx={{ position: "relative", zIndex: 1 }}>
          <Stack direction="row" alignItems="center" spacing={1.25}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: step.accentMuted,
                color: step.accent,
                border: 1,
                borderColor: `${step.accent}33`,
              }}
            >
              {stepIcons[step.icon]}
            </Box>
            <Typography
              sx={{
                fontSize: { xs: "0.9375rem", md: "1rem" },
                fontWeight: 600,
                letterSpacing: "-0.02em",
                lineHeight: 1.3,
              }}
            >
              {step.title}
            </Typography>
          </Stack>

          <Typography
            color="text.secondary"
            sx={{
              fontSize: { xs: "0.8125rem", md: "0.875rem" },
              lineHeight: 1.65,
              letterSpacing: "-0.01em",
            }}
          >
            {step.description}
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
            {step.highlights.map((highlight) => (
              <Chip
                key={highlight}
                label={highlight}
                size="small"
                sx={{
                  height: 26,
                  fontSize: "0.6875rem",
                  fontWeight: 500,
                  borderRadius: 2,
                  bgcolor: (t) =>
                    t.palette.mode === "dark"
                      ? "rgba(255,255,255,0.03)"
                      : colors.light.surfaceElevated,
                  border: 1,
                  borderColor: hovered ? `${step.accent}33` : "divider",
                  color: hovered ? step.accent : "text.secondary",
                  transition: "all 0.2s ease",
                }}
              />
            ))}
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}
