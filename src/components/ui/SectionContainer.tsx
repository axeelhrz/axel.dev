"use client";

import { Box, Container, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";
import { colors } from "@/theme/colors";

type SectionContainerProps = {
  id?: string;
  children: ReactNode;
  sx?: SxProps<Theme>;
  dark?: boolean;
};

export default function SectionContainer({
  id,
  children,
  sx,
  dark = false,
}: SectionContainerProps) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        py: { xs: 10, md: 16 },
        ...(dark && {
          bgcolor: (theme) =>
            theme.palette.mode === "dark" ? colors.dark.surface : colors.light.surfaceElevated,
        }),
        ...sx,
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        {children}
      </Container>
    </Box>
  );
}
