"use client";

import { createTheme, type PaletteMode } from "@mui/material/styles";
import { fontFamilies } from "./fonts";
import { colors } from "./colors";

const getDesignTokens = (mode: PaletteMode) => ({
  palette: {
    mode,
    ...(mode === "dark"
      ? {
          background: {
            default: colors.dark.bg,
            paper: colors.dark.surface,
          },
          text: {
            primary: colors.dark.text,
            secondary: colors.dark.textMuted,
          },
          divider: colors.dark.border,
          primary: {
            main: colors.brand.primary,
            light: colors.brand.primaryLight,
            dark: colors.brand.primaryDark,
            contrastText: "#ffffff",
          },
          secondary: {
            main: colors.brand.accent,
          },
        }
      : {
          background: {
            default: colors.light.bg,
            paper: colors.light.surface,
          },
          text: {
            primary: colors.light.text,
            secondary: colors.light.textMuted,
          },
          divider: colors.light.border,
          primary: {
            main: colors.brand.primaryDark,
            light: colors.brand.primary,
            dark: "#16a34a",
            contrastText: "#ffffff",
          },
          secondary: {
            main: colors.brand.accentDark,
          },
        }),
  },
  typography: {
    fontFamily: fontFamilies.sans,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: {
      fontWeight: 600,
      letterSpacing: "-0.045em",
      lineHeight: 1.02,
      fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
    },
    h2: {
      fontWeight: 600,
      letterSpacing: "-0.04em",
      lineHeight: 1.08,
      fontSize: "clamp(1.875rem, 4vw, 2.75rem)",
    },
    h3: {
      fontWeight: 600,
      letterSpacing: "-0.03em",
      lineHeight: 1.15,
    },
    h4: {
      fontWeight: 600,
      letterSpacing: "-0.025em",
      lineHeight: 1.2,
    },
    h5: {
      fontWeight: 600,
      letterSpacing: "-0.02em",
    },
    h6: {
      fontWeight: 600,
      letterSpacing: "-0.015em",
    },
    subtitle1: {
      fontWeight: 500,
      letterSpacing: "-0.018em",
      lineHeight: 1.5,
    },
    subtitle2: {
      fontWeight: 500,
      letterSpacing: "-0.012em",
      lineHeight: 1.45,
    },
    body1: {
      fontSize: "1.0625rem",
      lineHeight: 1.7,
      letterSpacing: "-0.014em",
    },
    body2: {
      fontSize: "0.9375rem",
      lineHeight: 1.65,
      letterSpacing: "-0.01em",
    },
    overline: {
      fontFamily: fontFamilies.mono,
      fontWeight: 500,
      fontSize: "0.6875rem",
      letterSpacing: "0.14em",
      lineHeight: 1.6,
      textTransform: "uppercase" as const,
    },
    caption: {
      letterSpacing: "-0.008em",
      lineHeight: 1.5,
    },
    button: {
      textTransform: "none" as const,
      fontWeight: 500,
      letterSpacing: "-0.015em",
      fontSize: "0.9375rem",
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
        },
        body: {
          fontFamily: fontFamilies.sans,
          scrollbarColor:
            mode === "dark" ? "#3f3f46 #12121a" : "#d4d4d8 #f1f3f9",
        },
        "::selection": {
          backgroundColor: colors.alpha.selection,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 20px",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        containedPrimary: {
          background:
            mode === "dark" ? colors.gradients.primary : undefined,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          border: `1px solid ${mode === "dark" ? colors.dark.border : colors.light.border}`,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: fontFamilies.mono,
          fontWeight: 500,
          fontSize: "0.75rem",
          letterSpacing: "-0.02em",
          border: `1px solid ${mode === "dark" ? "rgba(255,255,255,0.1)" : colors.light.border}`,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow: "none",
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFeatureSettings: '"cv01", "cv02"',
        },
      },
    },
  },
});

export const createAppTheme = (mode: PaletteMode) =>
  createTheme(getDesignTokens(mode));
