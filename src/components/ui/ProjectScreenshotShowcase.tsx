"use client";

import { useState, useCallback, useEffect } from "react";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { useReducedMotion } from "framer-motion";
import { fontFamilies } from "@/theme/fonts";
import { colors } from "@/theme/colors";
import type { Project, ProjectScreenshot } from "@/types";
import { useI18n } from "@/i18n/I18nProvider";

const SCREENSHOT_ASPECT = "16 / 9";

type ProjectScreenshotShowcaseProps = {
  project: Project;
  screenshots: ProjectScreenshot[];
  variant?: "compact" | "hero";
};

function preloadImages(sources: string[]) {
  sources.forEach((src) => {
    const img = new window.Image();
    img.src = src;
  });
}

export default function ProjectScreenshotShowcase({
  project,
  screenshots,
  variant = "hero",
}: ProjectScreenshotShowcaseProps) {
  const { t } = useI18n();
  const isHero = variant === "hero";
  const shouldReduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);

  const current = screenshots[index];

  const goTo = useCallback(
    (next: number) => {
      setIndex((next + screenshots.length) % screenshots.length);
    },
    [screenshots.length]
  );

  useEffect(() => {
    preloadImages(screenshots.map((s) => s.src));
    const first = screenshots[0];
    if (!first) {
      setReady(true);
      return;
    }
    const img = new window.Image();
    img.src = first.src;
    if (img.complete) {
      setReady(true);
    } else {
      img.onload = () => setReady(true);
      img.onerror = () => setReady(true);
    }
  }, [screenshots]);

  useEffect(() => {
    if (screenshots.length <= 1) return;
    const prev = (index - 1 + screenshots.length) % screenshots.length;
    const next = (index + 1) % screenshots.length;
    preloadImages([screenshots[prev].src, screenshots[next].src]);
  }, [index, screenshots]);

  useEffect(() => {
    if (paused || hovered || shouldReduceMotion || screenshots.length <= 1) return;
    const timer = setInterval(() => goTo(index + 1), 6000);
    return () => clearInterval(timer);
  }, [index, paused, hovered, shouldReduceMotion, screenshots.length, goTo]);

  const fadeMs = shouldReduceMotion ? 0 : 180;

  return (
    <Box
      onMouseEnter={() => {
        setHovered(true);
        setPaused(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setPaused(false);
      }}
      sx={{
        width: "100%",
        maxWidth: "100%",
        mx: isHero ? undefined : "auto",
      }}
    >
      <Box
        sx={{
          borderRadius: isHero ? 3 : 2.5,
          overflow: "hidden",
          border: 1,
          borderColor: (t) =>
            t.palette.mode === "dark" ? colors.dark.border : colors.light.border,
          bgcolor: (t) =>
            t.palette.mode === "dark" ? colors.dark.surfaceElevated : "#fff",
          boxShadow: (t) =>
            t.palette.mode === "dark"
              ? `0 16px 40px rgba(0,0,0,0.35), 0 0 0 1px ${project.accent}18`
              : `0 12px 32px rgba(0,0,0,0.08)`,
          transition: "box-shadow 0.3s ease, border-color 0.3s ease",
          p: isHero ? { xs: 1.5, md: 2 } : { xs: 1.25, md: 1.5 },
          ...(hovered && {
            borderColor: `${project.accent}44`,
            boxShadow: `0 20px 48px ${project.accent}20`,
          }),
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          spacing={0.75}
          sx={{
            px: 1.5,
            py: 1.125,
            mb: isHero ? 1.5 : 1.25,
            borderRadius: 2,
            border: 1,
            borderColor: "divider",
            bgcolor: (t) =>
              t.palette.mode === "dark"
                ? "rgba(255,255,255,0.03)"
                : "rgba(0,0,0,0.025)",
          }}
        >
          <Stack direction="row" spacing={0.625} sx={{ pl: 0.25 }}>
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
              <Box
                key={c}
                sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: c }}
              />
            ))}
          </Stack>
          <Typography
            sx={{
              flex: 1,
              fontFamily: fontFamilies.mono,
              fontSize: "0.5625rem",
              color: "text.secondary",
              textAlign: "center",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              mx: 1,
            }}
          >
            {current.route}
          </Typography>
          <Box sx={{ width: 44, flexShrink: 0 }} />
        </Stack>

        <Box
          sx={{
            position: "relative",
            bgcolor: (t) =>
              t.palette.mode === "dark" ? "#0c0c12" : "#f4f6fa",
            p: isHero ? { xs: 1.25, md: 1.75 } : 1,
            borderRadius: 2,
            mb: isHero ? 1.5 : 1.25,
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: "100%",
              aspectRatio: SCREENSHOT_ASPECT,
              borderRadius: 1.5,
              overflow: "hidden",
              border: 1,
              borderColor: (t) =>
                t.palette.mode === "dark"
                  ? "rgba(255,255,255,0.06)"
                  : "rgba(0,0,0,0.06)",
              bgcolor: (t) =>
                t.palette.mode === "dark" ? "#0c0c12" : "#f4f6fa",
            }}
          >
            {screenshots.map((shot, i) => (
              <Box
                key={shot.src}
                component="img"
                src={shot.src}
                alt={i === index ? shot.alt : ""}
                aria-hidden={i !== index}
                decoding="async"
                fetchPriority={i === 0 ? "high" : "low"}
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "center",
                  display: "block",
                  opacity: i === index && ready ? 1 : i === index ? 0.6 : 0,
                  transition: `opacity ${fadeMs}ms ease`,
                  willChange: "opacity",
                  pointerEvents: "none",
                }}
              />
            ))}
          </Box>

          {screenshots.length > 1 && (
            <>
              <IconButton
                aria-label={t.common.prevScreenshot}
                onClick={() => goTo(index - 1)}
                size="small"
                sx={{
                  position: "absolute",
                  left: isHero ? 12 : 8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 2,
                  opacity: {
                    xs: 1,
                    md: hovered ? 1 : isHero ? 0.85 : 0,
                  },
                  bgcolor: "rgba(0,0,0,0.5)",
                  color: "#fff",
                  backdropFilter: "blur(6px)",
                  width: isHero ? 36 : 28,
                  height: isHero ? 36 : 28,
                  transition: "opacity 0.2s ease",
                  "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
                }}
              >
                <ChevronLeftIcon sx={{ fontSize: isHero ? 20 : 16 }} />
              </IconButton>

              <IconButton
                aria-label={t.common.nextScreenshot}
                onClick={() => goTo(index + 1)}
                size="small"
                sx={{
                  position: "absolute",
                  right: isHero ? 12 : 8,
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 2,
                  opacity: {
                    xs: 1,
                    md: hovered ? 1 : isHero ? 0.85 : 0,
                  },
                  bgcolor: "rgba(0,0,0,0.5)",
                  color: "#fff",
                  backdropFilter: "blur(6px)",
                  width: isHero ? 36 : 28,
                  height: isHero ? 36 : 28,
                  transition: "opacity 0.2s ease",
                  "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
                }}
              >
                <ChevronRightIcon sx={{ fontSize: isHero ? 20 : 16 }} />
              </IconButton>
            </>
          )}
        </Box>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          alignItems={{ xs: "flex-start", sm: "center" }}
          justifyContent="space-between"
          sx={{
            px: 1.5,
            py: 1.25,
            borderRadius: 2,
            border: 1,
            borderColor: "divider",
            bgcolor: (t) =>
              t.palette.mode === "dark"
                ? "rgba(255,255,255,0.03)"
                : "rgba(0,0,0,0.025)",
            gap: 1.5,
          }}
        >
          <Typography
            sx={{
              fontSize: "0.6875rem",
              fontWeight: 600,
              color: project.accent,
              letterSpacing: "-0.01em",
              whiteSpace: { xs: "normal", sm: "nowrap" },
              maxWidth: "100%",
            }}
          >
            {current.label}
          </Typography>

          <Stack direction="row" spacing={0.5} alignItems="center">
            {screenshots.map((shot, i) => (
              <Box
                key={shot.src}
                component="button"
                onClick={() => setIndex(i)}
                aria-label={`${t.common.viewScreenshot} ${shot.label}`}
                sx={{
                  width: i === index ? 14 : 5,
                  height: 5,
                  borderRadius: 999,
                  border: "none",
                  p: 0,
                  cursor: "pointer",
                  bgcolor: i === index ? project.accent : "divider",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    bgcolor: i === index ? project.accent : `${project.accent}66`,
                  },
                }}
              />
            ))}
          </Stack>

          <Typography
            sx={{
              fontSize: "0.625rem",
              color: "text.secondary",
              fontFamily: fontFamilies.mono,
              whiteSpace: "nowrap",
            }}
          >
            {index + 1}/{screenshots.length}
          </Typography>
        </Stack>
      </Box>

      <Stack
        direction="row"
        flexWrap="wrap"
        gap={0.75}
        justifyContent={isHero ? "center" : "flex-start"}
        sx={{ mt: isHero ? 1.5 : 1.25 }}
      >
        {screenshots.map((shot, i) => (
          <Box
            key={shot.src}
            component="button"
            onClick={() => setIndex(i)}
            sx={{
              border: 1,
              borderColor: i === index ? `${project.accent}55` : "divider",
              bgcolor: i === index ? project.accentMuted : "transparent",
              color: i === index ? project.accent : "text.secondary",
              borderRadius: 999,
              px: isHero ? 1.25 : 1,
              py: isHero ? 0.5 : 0.25,
              fontSize: isHero ? "0.6875rem" : "0.625rem",
              fontWeight: 500,
              cursor: "pointer",
              fontFamily: "inherit",
              transition: "all 0.2s ease",
              "&:hover": { borderColor: `${project.accent}44` },
            }}
          >
            {shot.label}
          </Box>
        ))}
      </Stack>
    </Box>
  );
}
