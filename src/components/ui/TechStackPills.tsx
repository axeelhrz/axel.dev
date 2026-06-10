"use client";

import { Box, Typography } from "@mui/material";
import TechLogo from "@/components/ui/TechLogo";
import { techLogos } from "@/lib/techLogos";
import { colors } from "@/theme/colors";

type TechStackPillsProps = {
  stack: string[];
  accent?: string;
};

export default function TechStackPills({ stack, accent }: TechStackPillsProps) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
      {stack.map((tech) => {
        const meta = techLogos[tech];
        const color = meta?.color ?? accent ?? colors.brand.primary;

        return (
          <Box
            key={tech}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 0.625,
              px: 1.125,
              py: 0.5,
              borderRadius: 999,
              border: 1,
              borderColor: "divider",
              bgcolor: (t) =>
                t.palette.mode === "dark"
                  ? "rgba(255,255,255,0.03)"
                  : "rgba(0,0,0,0.02)",
              transition: "border-color 0.2s ease, transform 0.2s ease",
              "&:hover": {
                borderColor: `${color}44`,
                transform: "translateY(-1px)",
              },
            }}
          >
            {meta?.logo && <TechLogo tech={tech} size={14} />}
            <Typography
              sx={{
                fontSize: "0.6875rem",
                fontWeight: 500,
                letterSpacing: "-0.01em",
              }}
            >
              {tech}
            </Typography>
          </Box>
        );
      })}
    </Box>
  );
}
