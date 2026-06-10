"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import TechLogo from "@/components/ui/TechLogo";
import { techLogos } from "@/lib/techLogos";
import type { TechItem } from "@/types";

type TechTileProps = {
  item: TechItem;
  accent: string;
};

export default function TechTile({ item, accent }: TechTileProps) {
  const [hovered, setHovered] = useState(false);
  const meta = techLogos[item.name];
  const color = meta?.color ?? accent;

  return (
    <Box
      component={motion.div}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ y: hovered ? -2 : 0 }}
      transition={{ duration: 0.2 }}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.25,
        p: 1.25,
        borderRadius: 2,
        border: 1,
        borderColor: hovered ? `${color}44` : "divider",
        bgcolor: (t) =>
          hovered
            ? `${color}08`
            : t.palette.mode === "dark"
              ? "rgba(255,255,255,0.02)"
              : "rgba(0,0,0,0.015)",
        transition: "border-color 0.2s ease, background-color 0.2s ease",
        cursor: "default",
      }}
    >
      <Box
        sx={{
          flexShrink: 0,
          width: 36,
          height: 36,
          borderRadius: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: (t) =>
            t.palette.mode === "dark"
              ? "rgba(255,255,255,0.04)"
              : "rgba(0,0,0,0.03)",
          border: 1,
          borderColor: hovered ? `${color}33` : "divider",
          transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          boxShadow: hovered ? `0 0 16px ${color}22` : "none",
        }}
      >
        <TechLogo tech={item.name} size={20} />
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: "0.8125rem",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            lineHeight: 1.2,
          }}
        >
          {item.name}
        </Typography>
        <Typography
          sx={{
            fontSize: "0.6875rem",
            color: "text.secondary",
            letterSpacing: "-0.01em",
            lineHeight: 1.3,
            mt: 0.125,
          }}
        >
          {item.description}
        </Typography>
      </Box>
    </Box>
  );
}
