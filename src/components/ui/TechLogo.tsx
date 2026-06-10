"use client";

import { Box, useTheme } from "@mui/material";
import { techLogos } from "@/lib/techLogos";

type TechLogoProps = {
  tech: string;
  size?: number;
  logo?: string;
};

const themeAwareLogos = new Set(["Next.js", "Vercel", "GitHub"]);

export default function TechLogo({ tech, size = 18, logo }: TechLogoProps) {
  const theme = useTheme();
  const meta = techLogos[tech];

  let src = logo ?? meta?.logo;
  if (!src) return null;

  if (themeAwareLogos.has(tech) && meta?.logoLight) {
    src = theme.palette.mode === "dark" ? meta.logo : meta.logoLight;
  }

  return (
    <Box
      component="img"
      src={src}
      alt={`${tech} logo`}
      sx={{ width: size, height: size, objectFit: "contain", display: "block" }}
    />
  );
}
