"use client";

import { Typography, Box } from "@mui/material";
import FadeInUp from "@/components/motion/FadeInUp";

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionHeader({
  title,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  return (
    <FadeInUp>
      <Box
        sx={{
          mb: { xs: 5, md: 8 },
          textAlign: align,
          maxWidth: align === "center" ? 720 : 640,
          mx: align === "center" ? "auto" : 0,
        }}
      >
        <Typography
          variant="h2"
          component="h2"
          sx={{
            fontSize: { xs: "1.375rem", sm: "1.75rem", md: "2.25rem" },
            mb: subtitle ? 2 : 0,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ fontSize: { xs: "0.9375rem", md: "1.0625rem" }, lineHeight: 1.6 }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </FadeInUp>
  );
}
