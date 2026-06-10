"use client";

import { useState } from "react";
import { Box, Typography, Stack } from "@mui/material";
import ArrowForwardOutlinedIcon from "@mui/icons-material/ArrowForwardOutlined";
import { motion } from "framer-motion";
import { colors } from "@/theme/colors";

type ContactChannelCardProps = {
  href: string;
  label: string;
  value: string;
  icon: React.ReactNode;
  external?: boolean;
};

export default function ContactChannelCard({
  href,
  label,
  value,
  icon,
  external = true,
}: ContactChannelCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      component={motion.a}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ x: hovered ? 4 : 0 }}
      transition={{ duration: 0.2 }}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 1.75,
        borderRadius: 2.5,
        border: 1,
        borderColor: hovered ? `${colors.brand.primary}44` : "divider",
        bgcolor: (t) =>
          hovered
            ? colors.alpha.primary12
            : t.palette.mode === "dark"
              ? "rgba(255,255,255,0.02)"
              : colors.light.surfaceElevated,
        textDecoration: "none",
        color: "inherit",
        transition: "border-color 0.25s ease, background-color 0.25s ease",
        cursor: "pointer",
      }}
    >
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          bgcolor: colors.alpha.primary12,
          color: "primary.main",
          border: 1,
          borderColor: `${colors.brand.primary}22`,
        }}
      >
        {icon}
      </Box>

      <Stack spacing={0.125} sx={{ flex: 1, minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: "0.625rem",
            fontWeight: 600,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "text.secondary",
          }}
        >
          {label}
        </Typography>
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            lineHeight: 1.3,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {value}
        </Typography>
      </Stack>

      <ArrowForwardOutlinedIcon
        sx={{
          fontSize: 16,
          color: hovered ? "primary.main" : "text.secondary",
          opacity: hovered ? 1 : 0.5,
          transition: "color 0.2s ease, opacity 0.2s ease",
          flexShrink: 0,
        }}
      />
    </Box>
  );
}
