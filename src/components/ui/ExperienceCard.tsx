"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import ApiOutlinedIcon from "@mui/icons-material/ApiOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import BugReportOutlinedIcon from "@mui/icons-material/BugReportOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import DatasetOutlinedIcon from "@mui/icons-material/DatasetOutlined";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import { motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { colors } from "@/theme/colors";
import type { Experience } from "@/types";

const responsibilityIcons: Record<string, React.ReactNode> = {
  "Desarrollo Frontend": <CodeOutlinedIcon sx={{ fontSize: 14 }} />,
  "Desarrollo Backend": <StorageOutlinedIcon sx={{ fontSize: 14 }} />,
  Frontend: <CodeOutlinedIcon sx={{ fontSize: 14 }} />,
  Backend: <StorageOutlinedIcon sx={{ fontSize: 14 }} />,
  "APIs REST": <ApiOutlinedIcon sx={{ fontSize: 14 }} />,
  "Optimización de rendimiento": <SpeedOutlinedIcon sx={{ fontSize: 14 }} />,
  Optimización: <SpeedOutlinedIcon sx={{ fontSize: 14 }} />,
  "Arquitectura de software": <AccountTreeOutlinedIcon sx={{ fontSize: 14 }} />,
  Integraciones: <HubOutlinedIcon sx={{ fontSize: 14 }} />,
  "Integraciones externas": <LinkOutlinedIcon sx={{ fontSize: 14 }} />,
  "Corrección de incidencias": <BugReportOutlinedIcon sx={{ fontSize: 14 }} />,
  "Nuevas funcionalidades": <AutoAwesomeOutlinedIcon sx={{ fontSize: 14 }} />,
  "Bases de datos": <DatasetOutlinedIcon sx={{ fontSize: 14 }} />,
};

type ExperienceCardProps = {
  experience: Experience;
  index: number;
};

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const { t } = useI18n();
  const [hovered, setHovered] = useState(false);

  const domain = experience.url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <Paper
      component={motion.article}
      elevation={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.12 }}
      whileHover={{ y: -6 }}
      sx={{
        position: "relative",
        overflow: "hidden",
        p: { xs: 2.5, md: 3 },
        height: "100%",
        borderRadius: 3,
        cursor: "default",
        bgcolor: (t) =>
          t.palette.mode === "dark"
            ? "rgba(255,255,255,0.02)"
            : "background.paper",
        border: 1,
        borderColor: hovered ? `${experience.accent}55` : "divider",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered
          ? `0 20px 48px ${experience.accent}18, 0 0 0 1px ${experience.accent}22`
          : "none",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 100% 0%, ${experience.accentMuted} 0%, transparent 70%)`,
          opacity: hovered ? 1 : 0.4,
          transition: "opacity 0.35s ease",
          pointerEvents: "none",
        },
      }}
    >
      <Stack spacing={2.5} sx={{ position: "relative", zIndex: 1 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "stretch", sm: "flex-start" }}
          justifyContent="space-between"
          spacing={2}
        >
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            sx={{ minWidth: 0, flex: 1 }}
          >
            <Box
              component={motion.div}
              animate={{
                scale: hovered ? 1.04 : 1,
                boxShadow: hovered
                  ? `0 0 28px ${experience.accent}40`
                  : `0 0 0px transparent`,
              }}
              transition={{ duration: 0.3 }}
              sx={{
                flexShrink: 0,
                width: { xs: 52, md: 60 },
                height: { xs: 52, md: 60 },
                borderRadius: 2.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: (t) =>
                  t.palette.mode === "dark"
                    ? "rgba(255,255,255,0.04)"
                    : colors.light.surfaceElevated,
                border: 1,
                borderColor: hovered ? `${experience.accent}44` : "divider",
                transition: "border-color 0.3s ease",
                p: 1,
              }}
            >
              <Image
                src={experience.logo}
                alt={experience.logoAlt}
                width={experience.company === "Biconic" ? 120 : 40}
                height={experience.company === "Biconic" ? 32 : 40}
                style={{
                  width: "auto",
                  height: experience.company === "Biconic" ? 28 : 36,
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>

            <Box sx={{ minWidth: 0 }}>
              <Typography
                component="h3"
                sx={{
                  fontSize: { xs: "1.125rem", md: "1.25rem" },
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                }}
              >
                {experience.company}
              </Typography>
              <Typography
                sx={{
                  mt: 0.25,
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: experience.accent,
                  letterSpacing: "-0.01em",
                }}
              >
                {experience.role}
              </Typography>
              <Typography
                component="a"
                href={experience.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.5,
                  mt: 0.75,
                  fontSize: "0.75rem",
                  color: "text.secondary",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                  maxWidth: "100%",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  "&:hover": { color: experience.accent },
                }}
              >
                {domain}
                <OpenInNewOutlinedIcon sx={{ fontSize: 13 }} />
              </Typography>
            </Box>
          </Stack>

          <Tooltip title={t.common.visitPlatform} arrow>
            <IconButton
              component="a"
              href={experience.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.common.visit} ${experience.company}`}
              sx={{
                flexShrink: 0,
                alignSelf: { xs: "flex-start", sm: "auto" },
                width: 40,
                height: 40,
                border: 1,
                borderColor: hovered ? `${experience.accent}55` : "divider",
                bgcolor: hovered ? experience.accentMuted : "transparent",
                color: hovered ? experience.accent : "text.secondary",
                transition: "all 0.25s ease",
                "&:hover": {
                  bgcolor: experience.accentMuted,
                  color: experience.accent,
                  borderColor: `${experience.accent}66`,
                },
              }}
            >
              <OpenInNewOutlinedIcon sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </Stack>

        <Typography
          color="text.secondary"
          sx={{
            fontSize: { xs: "0.875rem", md: "0.9375rem" },
            lineHeight: 1.65,
            letterSpacing: "-0.01em",
          }}
        >
          {experience.description}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          {experience.responsibilities.map((item, i) => (
            <Chip
              key={item}
              component={motion.div}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 + i * 0.04 }}
              icon={
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    color: experience.accent,
                    ml: 0.5,
                  }}
                >
                  {responsibilityIcons[item] ?? (
                    <CodeOutlinedIcon sx={{ fontSize: 14 }} />
                  )}
                </Box>
              }
              label={item}
              size="small"
              sx={{
                height: 30,
                fontSize: "0.75rem",
                fontWeight: 500,
                letterSpacing: "-0.01em",
                borderRadius: 2,
                bgcolor: (t) =>
                  t.palette.mode === "dark"
                    ? "rgba(255,255,255,0.03)"
                    : colors.light.surfaceElevated,
                border: 1,
                borderColor: "divider",
                transition: "all 0.2s ease",
                "& .MuiChip-icon": { ml: 0.75 },
                "&:hover": {
                  borderColor: `${experience.accent}44`,
                  bgcolor: experience.accentMuted,
                  transform: "translateY(-1px)",
                },
              }}
            />
          ))}
        </Box>
      </Stack>
    </Paper>
  );
}
