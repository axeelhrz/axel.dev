"use client";

import { useState, useRef, useCallback } from "react";
import {
  Box,
  Paper,
  Typography,
  Stack,
  IconButton,
} from "@mui/material";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { fontFamilies } from "@/theme/fonts";
import { colors } from "@/theme/colors";
import { useI18n } from "@/i18n/I18nProvider";

type Tab = "overview" | "analytics" | "users";

const chartData = [35, 52, 41, 68, 55, 82, 64, 91, 72, 88, 60, 95];

export default function InteractiveDashboard() {
  const { t } = useI18n();
  const shouldReduceMotion = useReducedMotion();

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: t.dashboard.tabs.overview },
    { id: "analytics", label: t.dashboard.tabs.analytics },
    { id: "users", label: t.dashboard.tabs.users },
  ];

  const sidebarItems = Object.values(t.dashboard.sidebar);
  const overviewStats = Object.values(t.dashboard.stats);
  const tableRows = Object.values(t.dashboard.activity);
  const analyticsMetrics = [
    { l: t.dashboard.analytics.sessions, v: "12.4k" },
    { l: t.dashboard.analytics.bounce, v: "24%" },
    { l: t.dashboard.analytics.avgTime, v: "4m 32s" },
  ];
  const dashboardUsers = Object.values(t.dashboard.users);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [activeSidebar, setActiveSidebar] = useState(0);
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: y * -8, y: x * 8 });
    },
    [shouldReduceMotion]
  );

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <Box
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      sx={{
        perspective: 1200,
        width: "100%",
        maxWidth: 520,
        mx: { xs: "auto", md: 0 },
      }}
    >
      <Box
        component={motion.div}
        animate={
          shouldReduceMotion
            ? {}
            : { rotateX: tilt.x, rotateY: tilt.y, y: [0, -6, 0] }
        }
        transition={
          shouldReduceMotion
            ? { rotateX: { duration: 0.3 }, rotateY: { duration: 0.3 } }
            : {
                rotateX: { duration: 0.15 },
                rotateY: { duration: 0.15 },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              }
        }
        sx={{ transformStyle: "preserve-3d" }}
      >
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3.5,
            overflow: "hidden",
            bgcolor: (t) =>
              t.palette.mode === "dark" ? colors.dark.surfaceElevated : "#fff",
            border: 1,
            borderColor: (t) =>
              t.palette.mode === "dark"
                ? "rgba(255,255,255,0.08)"
                : "rgba(0,0,0,0.06)",
            boxShadow: (t) =>
              t.palette.mode === "dark"
                ? "0 32px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.04), inset 0 1px 0 rgba(255,255,255,0.06)"
                : "0 32px 64px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.04)",
          }}
        >
          {/* Window chrome */}
          <Stack
            direction="row"
            alignItems="center"
            sx={{
              px: { xs: 1.5, sm: 2.5 },
              py: { xs: 1.25, sm: 1.75 },
              gap: { xs: 1, sm: 2 },
              minHeight: 48,
              borderBottom: 1,
              borderColor: "divider",
              bgcolor: (t) =>
                t.palette.mode === "dark"
                  ? "rgba(255,255,255,0.02)"
                  : "rgba(0,0,0,0.02)",
            }}
          >
            <Stack
              direction="row"
              spacing={1}
              alignItems="center"
              sx={{ flexShrink: 0, pl: 0.25 }}
            >
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                <Box
                  key={c}
                  sx={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    bgcolor: c,
                    opacity: 0.9,
                    boxShadow: "inset 0 -1px 1px rgba(0,0,0,0.12)",
                  }}
                />
              ))}
            </Stack>

            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                height: 28,
                px: 2,
                borderRadius: 2,
                bgcolor: (t) =>
                  t.palette.mode === "dark"
                    ? "rgba(255,255,255,0.04)"
                    : "rgba(0,0,0,0.04)",
                border: 1,
                borderColor: (t) =>
                  t.palette.mode === "dark"
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(0,0,0,0.05)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontFamilies.mono,
                  fontSize: "0.6875rem",
                  color: "text.secondary",
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                app.dashboard.io
              </Typography>
            </Box>

            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                alignItems: "center",
                gap: 0.625,
                flexShrink: 0,
                px: 1.25,
                py: 0.5,
                borderRadius: 999,
                bgcolor: "rgba(34, 197, 94, 0.12)",
                border: "1px solid rgba(34, 197, 94, 0.25)",
              }}
            >
              <Box
                component={motion.span}
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  bgcolor: "#22c55e",
                }}
              />
              <Typography sx={{ fontSize: "0.625rem", color: "#22c55e", fontWeight: 500 }}>
                {t.dashboard.live}
              </Typography>
            </Box>
          </Stack>

          <Box
            sx={{
              display: "flex",
              minHeight: { xs: 260, sm: 300, md: 340 },
              p: { xs: 1, sm: 1.25 },
              gap: { xs: 1, sm: 1.25 },
            }}
          >
            {/* Sidebar */}
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                width: { sm: 48, md: 60 },
                flexShrink: 0,
                py: 1.25,
                px: 1,
                borderRadius: 2,
                border: 1,
                borderColor: "divider",
                bgcolor: (t) =>
                  t.palette.mode === "dark"
                    ? "rgba(255,255,255,0.02)"
                    : "rgba(0,0,0,0.02)",
                flexDirection: "column",
                gap: 0.75,
                alignItems: "center",
              }}
            >
              {sidebarItems.map((item, i) => (
                <IconButton
                  key={item}
                  size="small"
                  onClick={() => setActiveSidebar(i)}
                  aria-label={item}
                  sx={{
                    width: { sm: 32, md: 36 },
                    height: { sm: 32, md: 36 },
                    borderRadius: 2,
                    bgcolor:
                      activeSidebar === i ? colors.alpha.primary15 : "transparent",
                    border: activeSidebar === i ? 1 : 0,
                    borderColor: "primary.main",
                    "&:hover": {
                      bgcolor: (t) =>
                        t.palette.mode === "dark"
                          ? "rgba(255,255,255,0.05)"
                          : "rgba(0,0,0,0.04)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 14,
                      height: 14,
                      borderRadius: 1,
                      bgcolor: activeSidebar === i ? "primary.main" : "divider",
                      opacity: activeSidebar === i ? 1 : 0.5,
                    }}
                  />
                </IconButton>
              ))}
            </Box>

            {/* Main */}
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                p: { xs: 1.75, sm: 2.25 },
                borderRadius: 2,
                border: 1,
                borderColor: "divider",
                bgcolor: (t) =>
                  t.palette.mode === "dark"
                    ? "rgba(255,255,255,0.015)"
                    : "rgba(0,0,0,0.015)",
              }}
            >
              {/* Tabs */}
              <Stack
                direction="row"
                spacing={0.75}
                sx={{
                  mb: 2.25,
                  flexWrap: "wrap",
                  gap: 0.75,
                }}
              >
                {tabs.map((tab) => (
                  <Box
                    key={tab.id}
                    component="button"
                    onClick={() => setActiveTab(tab.id)}
                    sx={{
                      border: "none",
                      cursor: "pointer",
                      px: 1.75,
                      py: 0.625,
                      borderRadius: 2,
                      fontSize: "0.7rem",
                      fontWeight: activeTab === tab.id ? 500 : 400,
                      fontFamily: fontFamilies.mono,
                      color: activeTab === tab.id ? "primary.main" : "text.secondary",
                      bgcolor:
                        activeTab === tab.id ? colors.alpha.primary12 : "transparent",
                      transition: "all 0.2s ease",
                      "&:hover": { color: "text.primary" },
                    }}
                  >
                    {tab.label}
                  </Box>
                ))}
              </Stack>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {activeTab === "overview" && (
                    <>
                      <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1.25}
                        sx={{ mb: 2.5 }}
                      >
                        {overviewStats.map((stat) => (
                          <Paper
                            key={stat.label}
                            elevation={0}
                            sx={{
                              flex: 1,
                              minWidth: 0,
                              p: 1.5,
                              borderRadius: 2.5,
                              bgcolor: (t) =>
                                t.palette.mode === "dark"
                                  ? "rgba(255,255,255,0.03)"
                                  : "rgba(0,0,0,0.02)",
                              border: 1,
                              borderColor: "divider",
                              cursor: "default",
                              transition: "border-color 0.2s",
                              "&:hover": { borderColor: "primary.main" },
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "0.6rem",
                                color: "text.secondary",
                                fontFamily: fontFamilies.mono,
                              }}
                            >
                              {stat.label}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.95rem",
                                fontWeight: 600,
                                fontFamily: fontFamilies.mono,
                                letterSpacing: "-0.03em",
                              }}
                            >
                              {stat.value}
                            </Typography>
                            <Typography sx={{ fontSize: "0.6rem", color: "#22c55e" }}>
                              {stat.delta}
                            </Typography>
                          </Paper>
                        ))}
                      </Stack>

                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "flex-end",
                          gap: 0.5,
                          height: { xs: 64, sm: 80 },
                          mb: 2.5,
                          p: 1.5,
                          borderRadius: 2.5,
                          border: 1,
                          borderColor: "divider",
                          bgcolor: (t) =>
                            t.palette.mode === "dark"
                              ? "rgba(255,255,255,0.02)"
                              : "rgba(0,0,0,0.02)",
                        }}
                      >
                        {chartData.map((h, i) => (
                          <Box
                            key={i}
                            onMouseEnter={() => setHoveredBar(i)}
                            onMouseLeave={() => setHoveredBar(null)}
                            component={motion.div}
                            animate={{
                              height: hoveredBar === i ? `${h + 15}%` : `${h}%`,
                            }}
                            transition={{ duration: 0.2 }}
                            sx={{
                              flex: 1,
                              borderRadius: "3px 3px 0 0",
                              bgcolor:
                                hoveredBar === i
                                  ? "primary.main"
                                  : i === chartData.length - 1
                                    ? "primary.dark"
                                    : "divider",
                              opacity: hoveredBar === i || i === chartData.length - 1 ? 1 : 0.45,
                              cursor: "pointer",
                              minHeight: 4,
                            }}
                          />
                        ))}
                      </Box>

                      <Box
                        sx={{
                          borderRadius: 2.5,
                          border: 1,
                          borderColor: "divider",
                          overflow: "hidden",
                        }}
                      >
                      <Stack spacing={0}>
                        {tableRows.map((row, i) => (
                          <Stack
                            key={row.name}
                            direction={{ xs: "column", sm: "row" }}
                            justifyContent="space-between"
                            alignItems={{ xs: "flex-start", sm: "center" }}
                            spacing={{ xs: 0.5, sm: 0 }}
                            sx={{
                              px: 1.5,
                              py: 1,
                              borderTop: i > 0 ? 1 : 0,
                              borderColor: "divider",
                              "&:hover": {
                                bgcolor: (t) =>
                                  t.palette.mode === "dark"
                                    ? "rgba(255,255,255,0.02)"
                                    : "rgba(0,0,0,0.02)",
                              },
                            }}
                          >
                            <Typography
                              sx={{
                                fontSize: "0.7rem",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: { xs: "normal", sm: "nowrap" },
                                maxWidth: "100%",
                              }}
                            >
                              {row.name}
                            </Typography>
                            <Stack direction="row" spacing={1} alignItems="center">
                              <Typography
                                sx={{
                                  fontSize: "0.65rem",
                                  color:
                                    row.tone === "active"
                                      ? "primary.main"
                                      : "#22c55e",
                                  fontFamily: fontFamilies.mono,
                                }}
                              >
                                {row.status}
                              </Typography>
                              <Typography sx={{ fontSize: "0.6rem", color: "text.secondary" }}>
                                {row.time}
                              </Typography>
                            </Stack>
                          </Stack>
                        ))}
                      </Stack>
                      </Box>
                    </>
                  )}

                  {activeTab === "analytics" && (
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "0.7rem",
                          color: "text.secondary",
                          mb: 2,
                          fontFamily: fontFamilies.mono,
                        }}
                      >
                        {t.dashboard.analytics.subtitle}
                      </Typography>
                      <Box
                        sx={{
                          height: 128,
                          p: 1.5,
                          borderRadius: 2.5,
                          background: `linear-gradient(180deg, ${colors.alpha.primary20} 0%, transparent 100%)`,
                          border: 1,
                          borderColor: "divider",
                          position: "relative",
                          overflow: "hidden",
                        }}
                      >
                        <svg width="100%" height="100%" preserveAspectRatio="none">
                          <path
                            d="M0,80 Q60,60 120,70 T240,40 T360,55 T480,20"
                            fill="none"
                            stroke="url(#lineGrad)"
                            strokeWidth="2"
                          />
                          <defs>
                            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor={colors.brand.primary} stopOpacity="0.3" />
                              <stop offset="100%" stopColor={colors.brand.accent} />
                            </linearGradient>
                          </defs>
                        </svg>
                      </Box>
                      <Stack
                        direction="row"
                        spacing={2}
                        flexWrap="wrap"
                        useFlexGap
                        sx={{ mt: 2, gap: 1.5 }}
                      >
                        {analyticsMetrics.map((m) => (
                          <Box key={m.l}>
                            <Typography sx={{ fontSize: "0.6rem", color: "text.secondary" }}>
                              {m.l}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.85rem",
                                fontWeight: 600,
                                fontFamily: fontFamilies.mono,
                              }}
                            >
                              {m.v}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  )}

                  {activeTab === "users" && (
                    <Stack spacing={1}>
                      {dashboardUsers.map((user, index) => (
                        <Stack
                          key={`${user.name}-${index}`}
                          direction="row"
                          alignItems="center"
                          spacing={1.5}
                          sx={{
                            p: 1.5,
                            borderRadius: 2.5,
                            border: 1,
                            borderColor: "divider",
                            "&:hover": {
                              borderColor: "primary.main",
                              bgcolor: (t) =>
                                t.palette.mode === "dark"
                                  ? "rgba(255,255,255,0.02)"
                                  : "rgba(0,0,0,0.02)",
                            },
                          }}
                        >
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: "50%",
                              bgcolor: "primary.main",
                              opacity: 0.7,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "0.65rem",
                              fontWeight: 600,
                              color: "#fff",
                            }}
                          >
                            {user.name[0]}
                          </Box>
                          <Box sx={{ flex: 1 }}>
                            <Typography sx={{ fontSize: "0.75rem", fontWeight: 500 }}>
                              {user.name}
                            </Typography>
                            <Typography sx={{ fontSize: "0.65rem", color: "text.secondary" }}>
                              {user.role}
                            </Typography>
                          </Box>
                          <Box
                            sx={{
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              bgcolor: index < 2 ? "#22c55e" : "divider",
                            }}
                          />
                        </Stack>
                      ))}
                    </Stack>
                  )}
                </motion.div>
              </AnimatePresence>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
