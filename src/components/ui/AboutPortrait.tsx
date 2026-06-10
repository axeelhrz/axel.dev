"use client";

import { useState } from "react";
import Image from "next/image";
import { Box } from "@mui/material";
import { motion } from "framer-motion";
import { colors } from "@/theme/colors";

type AboutPortraitProps = {
  src: string;
  alt: string;
};

export default function AboutPortrait({ src, alt }: AboutPortraitProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Box
      component={motion.div}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ y: hovered ? -4 : 0 }}
      transition={{ duration: 0.3 }}
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: 360,
        mx: { xs: "auto", md: 0 },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: -12,
          borderRadius: 4,
          background: colors.gradients.primary,
          opacity: hovered ? 0.35 : 0.18,
          filter: "blur(24px)",
          transition: "opacity 0.35s ease",
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "relative",
          borderRadius: 3,
          overflow: "hidden",
          border: 1,
          borderColor: hovered ? "primary.main" : "divider",
          bgcolor: (t) =>
            t.palette.mode === "dark"
              ? colors.dark.surfaceElevated
              : colors.light.surfaceElevated,
          boxShadow: hovered
            ? `0 24px 56px ${colors.alpha.primary20}`
            : "0 12px 32px rgba(0, 0, 0, 0.12)",
          transition: "border-color 0.3s ease, box-shadow 0.3s ease",
        }}
      >
        <Box
          sx={{
            position: "relative",
            aspectRatio: "4 / 5",
            overflow: "hidden",
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 900px) 80vw, 360px"
            style={{
              objectFit: "cover",
              objectPosition: "center top",
              filter: "grayscale(100%)",
              transition: "filter 0.4s ease, transform 0.4s ease",
              transform: hovered ? "scale(1.02)" : "scale(1)",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.35) 100%)",
              pointerEvents: "none",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}
