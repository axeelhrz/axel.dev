"use client";

import { useState } from "react";
import { Box, Paper, Typography, Stack } from "@mui/material";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import { motion } from "framer-motion";
import TechTile from "@/components/ui/TechTile";
import type { TechCategory } from "@/types";

const categoryIcons: Record<string, React.ReactNode> = {
  CodeOutlined: <CodeOutlinedIcon sx={{ fontSize: 22 }} />,
  StorageOutlined: <StorageOutlinedIcon sx={{ fontSize: 22 }} />,
  CloudOutlined: <CloudOutlinedIcon sx={{ fontSize: 22 }} />,
  PaymentsOutlined: <PaymentsOutlinedIcon sx={{ fontSize: 22 }} />,
  BuildOutlined: <BuildOutlinedIcon sx={{ fontSize: 22 }} />,
};

type TechCategoryCardProps = {
  category: TechCategory;
  index: number;
};

export default function TechCategoryCard({ category, index }: TechCategoryCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Paper
      component={motion.article}
      elevation={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      sx={{
        position: "relative",
        overflow: "hidden",
        p: { xs: 2.25, md: 2.5 },
        height: "100%",
        borderRadius: 3,
        bgcolor: (t) =>
          t.palette.mode === "dark"
            ? "rgba(255,255,255,0.02)"
            : "background.paper",
        border: 1,
        borderColor: hovered ? `${category.accent}55` : "divider",
        transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        boxShadow: hovered
          ? `0 20px 48px ${category.accent}18, 0 0 0 1px ${category.accent}22`
          : "none",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 80% 60% at 100% 0%, ${category.accentMuted} 0%, transparent 70%)`,
          opacity: hovered ? 1 : 0.35,
          transition: "opacity 0.35s ease",
          pointerEvents: "none",
        },
      }}
    >
      <Stack spacing={2} sx={{ position: "relative", zIndex: 1 }}>
        <Stack direction="row" spacing={1.5} alignItems="flex-start">
          <Box
            component={motion.div}
            animate={{
              scale: hovered ? 1.04 : 1,
              boxShadow: hovered
                ? `0 0 24px ${category.accent}35`
                : "0 0 0px transparent",
            }}
            transition={{ duration: 0.3 }}
            sx={{
              flexShrink: 0,
              width: 44,
              height: 44,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: category.accentMuted,
              color: category.accent,
              border: 1,
              borderColor: `${category.accent}33`,
            }}
          >
            {categoryIcons[category.icon]}
          </Box>

          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: category.accent,
                mb: 0.375,
              }}
            >
              {category.name}
            </Typography>
            <Typography
              color="text.secondary"
              sx={{
                fontSize: "0.8125rem",
                lineHeight: 1.5,
                letterSpacing: "-0.01em",
              }}
            >
              {category.description}
            </Typography>
          </Box>
        </Stack>

        <Stack spacing={0.875}>
          {category.items.map((item) => (
            <TechTile key={item.name} item={item} accent={category.accent} />
          ))}
        </Stack>
      </Stack>
    </Paper>
  );
}
