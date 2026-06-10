"use client";

import { useState } from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import TechLogo from "@/components/ui/TechLogo";
import { techLogos } from "@/lib/techLogos";
import { colors } from "@/theme/colors";

type TechStackStripProps = {
  items: readonly string[];
};

export default function TechStackStrip({ items }: TechStackStripProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 1,
        justifyContent: "center",
      }}
    >
      {items.map((tech, i) => (
        <TechStripPill key={tech} tech={tech} index={i} />
      ))}
    </Box>
  );
}

function TechStripPill({ tech, index }: { tech: string; index: number }) {
  const [hovered, setHovered] = useState(false);
  const meta = techLogos[tech];
  const color = meta?.color ?? colors.brand.primary;

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ y: hovered ? -3 : 0 }}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.875,
        px: 1.5,
        py: 0.875,
        borderRadius: 999,
        border: 1,
        borderColor: hovered ? `${color}55` : "divider",
        bgcolor: (t) =>
          hovered
            ? `${color}10`
            : t.palette.mode === "dark"
              ? "rgba(255,255,255,0.03)"
              : "rgba(0,0,0,0.02)",
        transition: "border-color 0.2s ease, background-color 0.2s ease",
        cursor: "default",
        boxShadow: hovered ? `0 8px 24px ${color}18` : "none",
      }}
    >
      {meta?.logo && <TechLogo tech={tech} size={18} />}
      <Typography
        sx={{
          fontSize: "0.75rem",
          fontWeight: 600,
          letterSpacing: "-0.02em",
        }}
      >
        {tech}
      </Typography>
    </Box>
  );
}
