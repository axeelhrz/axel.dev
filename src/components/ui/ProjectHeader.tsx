"use client";

import { Box, Typography, Stack } from "@mui/material";
import { motion } from "framer-motion";
import type { Project } from "@/types";

type ProjectHeaderProps = {
  project: Project;
  hovered: boolean;
  large?: boolean;
};

export default function ProjectHeader({ project, hovered, large }: ProjectHeaderProps) {
  return (
    <Stack direction="row" alignItems="flex-start" spacing={2} sx={{ minWidth: 0 }}>
      <Box
        component={motion.div}
        animate={{
          scale: hovered ? 1.04 : 1,
          boxShadow: hovered ? `0 0 28px ${project.accent}40` : "0 0 0px transparent",
        }}
        transition={{ duration: 0.3 }}
        sx={{
          flexShrink: 0,
          width: large ? { xs: 52, md: 56 } : { xs: 48, md: 52 },
          height: large ? { xs: 52, md: 56 } : { xs: 48, md: 52 },
          borderRadius: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: (t) =>
            t.palette.mode === "dark"
              ? "rgba(255,255,255,0.04)"
              : "rgba(0,0,0,0.02)",
          border: 1,
          borderColor: hovered ? `${project.accent}44` : "divider",
          transition: "border-color 0.3s ease",
          p: 1,
        }}
      >
        <Box
          component="img"
          src={project.logo}
          alt={project.name}
          sx={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </Box>

      <Box sx={{ minWidth: 0, pt: 0.25 }}>
        {project.category && (
          <Typography
            sx={{
              fontSize: "0.6875rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: project.accent,
              mb: 0.5,
            }}
          >
            {project.category}
          </Typography>
        )}
        <Typography
          component="h3"
          sx={{
            fontSize: large
              ? { xs: "1.25rem", md: "1.5rem" }
              : { xs: "1.125rem", md: "1.25rem" },
            fontWeight: 700,
            letterSpacing: "-0.025em",
            lineHeight: 1.2,
          }}
        >
          {project.name}
        </Typography>
      </Box>
    </Stack>
  );
}
