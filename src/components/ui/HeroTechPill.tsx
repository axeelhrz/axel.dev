"use client";

import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { fontFamilies } from "@/theme/fonts";
import TechLogo from "@/components/ui/TechLogo";

type HeroTechPillProps = {
  name: string;
  color: string;
  logo: string;
  index: number;
};

export default function HeroTechPill({ name, color, logo, index }: HeroTechPillProps) {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 + index * 0.06, duration: 0.4 }}
      whileHover={{ y: -2, scale: 1.03 }}
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.875,
        px: 1.5,
        py: 0.75,
        borderRadius: 999,
        border: 1,
        borderColor: (t) =>
          t.palette.mode === "dark"
            ? "rgba(255,255,255,0.1)"
            : "rgba(0,0,0,0.08)",
        bgcolor: (t) =>
          t.palette.mode === "dark"
            ? "rgba(255,255,255,0.03)"
            : "rgba(255,255,255,0.8)",
        backdropFilter: "blur(8px)",
        cursor: "default",
        transition: "border-color 0.2s, box-shadow 0.2s",
        "&:hover": {
          borderColor: color,
          boxShadow: `0 0 20px ${color}22`,
        },
      }}
    >
      <Box
        sx={{
          width: 18,
          height: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          borderRadius: 0.75,
          overflow: "hidden",
        }}
      >
        <TechLogo tech={name} logo={logo} size={18} />
      </Box>
      <Typography
        sx={{
          fontFamily: fontFamilies.mono,
          fontSize: "0.75rem",
          fontWeight: 500,
          letterSpacing: "-0.02em",
        }}
      >
        {name}
      </Typography>
    </Box>
  );
}
