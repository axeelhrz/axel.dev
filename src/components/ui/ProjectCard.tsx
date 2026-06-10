"use client";

import { useState } from "react";
import { Box, Paper, Typography, Stack, Chip, Divider } from "@mui/material";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import NotificationsOutlinedIcon from "@mui/icons-material/NotificationsOutlined";
import SubscriptionsOutlinedIcon from "@mui/icons-material/SubscriptionsOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import CardGiftcardOutlinedIcon from "@mui/icons-material/CardGiftcardOutlined";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import LoyaltyOutlinedIcon from "@mui/icons-material/LoyaltyOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import PetsOutlinedIcon from "@mui/icons-material/PetsOutlined";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import { motion, AnimatePresence } from "framer-motion";
import ProjectHeader from "@/components/ui/ProjectHeader";
import ProjectScreenshotShowcase from "@/components/ui/ProjectScreenshotShowcase";
import TechStackPills from "@/components/ui/TechStackPills";
import { colors } from "@/theme/colors";
import type { Project } from "@/types";
import { useI18n } from "@/i18n/I18nProvider";

const featureIcons: Record<string, React.ReactNode> = {
  analytics_dashboard: <DashboardOutlinedIcon sx={{ fontSize: 14 }} />,
  client_management: <PeopleOutlinedIcon sx={{ fontSize: 14 }} />,
  policy_management: <DescriptionOutlinedIcon sx={{ fontSize: 14 }} />,
  tasks: <TaskAltOutlinedIcon sx={{ fontSize: 14 }} />,
  validations: <VerifiedOutlinedIcon sx={{ fontSize: 14 }} />,
  contacts: <ContactsOutlinedIcon sx={{ fontSize: 14 }} />,
  notifications: <NotificationsOutlinedIcon sx={{ fontSize: 14 }} />,
  subscriptions: <SubscriptionsOutlinedIcon sx={{ fontSize: 14 }} />,
  multi_user: <GroupsOutlinedIcon sx={{ fontSize: 14 }} />,
  users: <PeopleOutlinedIcon sx={{ fontSize: 14 }} />,
  stores: <StorefrontOutlinedIcon sx={{ fontSize: 14 }} />,
  benefits: <CardGiftcardOutlinedIcon sx={{ fontSize: 14 }} />,
  administration: <AdminPanelSettingsOutlinedIcon sx={{ fontSize: 14 }} />,
  scheduling: <CalendarMonthOutlinedIcon sx={{ fontSize: 14 }} />,
  memberships: <LoyaltyOutlinedIcon sx={{ fontSize: 14 }} />,
  online_store: <ShoppingBagOutlinedIcon sx={{ fontSize: 14 }} />,
  pet_management: <PetsOutlinedIcon sx={{ fontSize: 14 }} />,
  support: <HeadsetMicOutlinedIcon sx={{ fontSize: 14 }} />,
};

type ProjectPanel = "features" | "metrics" | "case";

type ProjectCardProps = {
  project: Project;
  index: number;
  featured?: boolean;
};

function FeatureChips({ project }: { project: Project }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.875 }}>
      {project.features.map((feature, index) => {
        const key = project.featureKeys?.[index] ?? feature;
        return (
        <Chip
          key={key}
          icon={
            <Box sx={{ display: "flex", color: project.accent, ml: 0.5 }}>
              {featureIcons[key] ?? (
                <AutoAwesomeOutlinedIcon sx={{ fontSize: 14 }} />
              )}
            </Box>
          }
          label={feature}
          size="small"
          sx={{
            height: 28,
            fontSize: "0.75rem",
            fontWeight: 500,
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
              borderColor: `${project.accent}44`,
              bgcolor: project.accentMuted,
            },
          }}
        />
      );
      })}
    </Box>
  );
}

export default function ProjectCard({ project, index, featured }: ProjectCardProps) {
  const { t } = useI18n();
  const [hovered, setHovered] = useState(false);
  const [panel, setPanel] = useState<ProjectPanel>("features");

  const panels: { id: ProjectPanel; label: string; show: boolean }[] = [
    { id: "features", label: t.projects.panel.features, show: true },
    { id: "metrics", label: t.projects.panel.metrics, show: !!project.metrics },
    { id: "case", label: t.projects.panel.caseStudy, show: !!project.caseStudy },
  ];

  const visiblePanels = panels.filter((p) => p.show);

  return (
    <Paper
      component={motion.article}
      elevation={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      sx={{
        position: "relative",
        overflow: "hidden",
        height: "100%",
        borderRadius: 3,
        bgcolor: (t) =>
          t.palette.mode === "dark"
            ? "rgba(255,255,255,0.02)"
            : "background.paper",
        border: 1,
        borderColor: hovered ? `${project.accent}55` : "divider",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered
          ? `0 20px 48px ${project.accent}18, 0 0 0 1px ${project.accent}22`
          : "none",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 100% 0%, ${project.accentMuted} 0%, transparent 70%)`,
          opacity: hovered ? 1 : 0.35,
          transition: "opacity 0.35s ease",
          pointerEvents: "none",
        },
      }}
    >
      <Box sx={{ position: "relative", zIndex: 1 }}>
        {project.screenshots && project.screenshots.length > 0 && (
          <Box
            sx={{
              px: { xs: 2, md: featured ? 2.5 : 2 },
              pt: { xs: 2, md: featured ? 2.5 : 2 },
              pb: { xs: 2, md: featured ? 2.5 : 2 },
              borderBottom: 1,
              borderColor: "divider",
            }}
          >
            <ProjectScreenshotShowcase
              project={project}
              screenshots={project.screenshots}
              variant={featured ? "hero" : "compact"}
            />
          </Box>
        )}

        <Stack
          spacing={2.5}
          sx={{
            p: { xs: 2.5, md: 3 },
          }}
        >
          <ProjectHeader project={project} hovered={hovered} large={featured} />

          <Typography
            color="text.secondary"
            sx={{
              fontSize: { xs: "0.875rem", md: "0.9375rem" },
              lineHeight: 1.65,
              letterSpacing: "-0.01em",
            }}
          >
            {project.description}
          </Typography>

          {featured && visiblePanels.length > 1 && (
            <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
              {visiblePanels.map((p) => (
                <Box
                  key={p.id}
                  component="button"
                  onClick={() => setPanel(p.id)}
                  sx={{
                    border: 1,
                    borderColor: panel === p.id ? `${project.accent}55` : "divider",
                    bgcolor: panel === p.id ? project.accentMuted : "transparent",
                    color: panel === p.id ? project.accent : "text.secondary",
                    borderRadius: 999,
                    px: 1.5,
                    py: 0.5,
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    cursor: "pointer",
                    fontFamily: "inherit",
                    transition: "all 0.2s ease",
                    "&:hover": { borderColor: `${project.accent}44` },
                  }}
                >
                  {p.label}
                </Box>
              ))}
            </Stack>
          )}

          <AnimatePresence mode="wait">
            {(!featured || panel === "features") && (
              <motion.div
                key="features"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <FeatureChips project={project} />
              </motion.div>
            )}

            {featured && panel === "metrics" && project.metrics && (
              <motion.div
                key="metrics"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, 1fr)",
                    },
                    gap: 1,
                  }}
                >
                  {project.metrics.map((m) => (
                    <Box
                      key={m.label}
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
                        sx={{ fontSize: "0.6875rem", color: "text.secondary", mb: 0.25 }}
                      >
                        {m.label}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "0.9375rem",
                          fontWeight: 700,
                          color: project.accent,
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {m.value}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </motion.div>
            )}

            {featured && panel === "case" && project.caseStudy && (
              <motion.div
                key="case"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <Typography
                  sx={{
                    fontSize: "0.875rem",
                    lineHeight: 1.75,
                    color: "text.secondary",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {project.caseStudy}
                </Typography>
              </motion.div>
            )}
          </AnimatePresence>

          <Divider sx={{ borderColor: "divider", opacity: 0.6 }} />

          <Box>
            <Typography
              sx={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "text.secondary",
                mb: 1,
              }}
            >
              Stack
            </Typography>
            <TechStackPills stack={project.stack} accent={project.accent} />
          </Box>
        </Stack>
      </Box>
    </Paper>
  );
}
