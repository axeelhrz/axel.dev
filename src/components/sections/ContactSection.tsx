"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Stack,
  Chip,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import Grid2 from "@mui/material/Grid2";
import SendIcon from "@mui/icons-material/Send";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import { motion } from "framer-motion";
import SectionContainer from "@/components/ui/SectionContainer";
import ContactFormField from "@/components/ui/ContactFormField";
import ContactChannelCard from "@/components/ui/ContactChannelCard";
import FadeInUp from "@/components/motion/FadeInUp";
import { siteConfig } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";
import { getContactFormSchema } from "@/lib/validators";
import { colors } from "@/theme/colors";
import type { ContactFormData } from "@/types";

const initialForm: ContactFormData = {
  name: "",
  company: "",
  email: "",
  budget: "",
  message: "",
};

export default function ContactSection() {
  const { t, budgetOptions, locale } = useI18n();
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBudgetSelect = (value: string) => {
    setForm((prev) => ({ ...prev, budget: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const parsed = getContactFormSchema(locale).safeParse(form);
      if (!parsed.success) {
        throw new Error(parsed.error.issues[0]?.message ?? t.contact.error);
      }

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? t.contact.error);
      }

      setForm(initialForm);
      setSnackbar({
        open: true,
        message: t.contact.success,
        severity: "success",
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err instanceof Error ? err.message : t.contact.error,
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SectionContainer id="contacto" dark>
      <FadeInUp>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            gap: 2,
            mb: { xs: 3.5, md: 5 },
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: "1.375rem", md: "1.5rem" },
              fontWeight: 600,
              letterSpacing: "-0.025em",
              lineHeight: 1.2,
            }}
          >
            {t.contact.title}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              fontSize: { xs: "0.8125rem", md: "0.875rem" },
              lineHeight: 1.5,
              maxWidth: 420,
              letterSpacing: "-0.01em",
              textAlign: { xs: "left", sm: "right" },
            }}
          >
            {t.contact.subtitle}
          </Typography>
        </Box>
      </FadeInUp>

      <Box sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: "10%",
            left: "4%",
            width: { xs: 180, md: 300 },
            height: { xs: 180, md: 300 },
            borderRadius: "50%",
            background: colors.gradients.glowIndigo,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.4,
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "8%",
            right: "6%",
            width: { xs: 150, md: 260 },
            height: { xs: 150, md: 260 },
            borderRadius: "50%",
            background: colors.gradients.glowCyan,
            filter: "blur(48px)",
            pointerEvents: "none",
            opacity: 0.3,
          }}
        />

        <Grid2
          container
          spacing={{ xs: 3, md: 4 }}
          alignItems="flex-start"
          sx={{ position: "relative" }}
        >
          <Grid2 size={{ xs: 12, lg: 7 }}>
            <FadeInUp>
              <Paper
                component="form"
                onSubmit={handleSubmit}
                elevation={0}
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  p: { xs: 2.5, md: 3.5 },
                  borderRadius: 3,
                  bgcolor: (t) =>
                    t.palette.mode === "dark"
                      ? "rgba(255,255,255,0.02)"
                      : "background.paper",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(ellipse 80% 60% at 100% 0%, ${colors.alpha.primary15} 0%, transparent 70%)`,
                    pointerEvents: "none",
                  },
                }}
              >
                <Grid2 container spacing={2} sx={{ position: "relative", zIndex: 1 }}>
                  <Grid2 size={{ xs: 12, sm: 6 }}>
                    <ContactFormField
                      label={t.contact.form.name}
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder={t.contact.form.namePlaceholder}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, sm: 6 }}>
                    <ContactFormField
                      label={t.contact.form.company}
                      name="company"
                      value={form.company ?? ""}
                      onChange={handleChange}
                      required
                      placeholder={t.contact.form.companyPlaceholder}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, sm: 6 }}>
                    <ContactFormField
                      label={t.contact.form.email}
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder={t.contact.form.emailPlaceholder}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12, sm: 6 }}>
                    <Box>
                      <Typography
                        sx={{
                          display: "block",
                          fontSize: "0.875rem",
                          fontWeight: 500,
                          letterSpacing: "-0.01em",
                          color: "text.primary",
                          mb: 0.75,
                        }}
                      >
                        {t.contact.form.budget}
                        <Box
                          component="span"
                          sx={{ color: "primary.main", ml: 0.25 }}
                        >
                          *
                        </Box>
                      </Typography>
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                          },
                          gap: 0.75,
                        }}
                      >
                        {budgetOptions.map((opt) => {
                          const selected = form.budget === opt.value;
                          return (
                            <Chip
                              key={opt.value}
                              label={opt.label}
                              onClick={() => handleBudgetSelect(opt.value)}
                              sx={{
                                height: "auto",
                                py: 1,
                                px: 0.5,
                                fontSize: "0.75rem",
                                fontWeight: 500,
                                borderRadius: 2,
                                cursor: "pointer",
                                lineHeight: 1.35,
                                whiteSpace: "normal",
                                "& .MuiChip-label": {
                                  whiteSpace: "normal",
                                  px: 1,
                                },
                                bgcolor: selected
                                  ? colors.alpha.primary15
                                  : (t) =>
                                      t.palette.mode === "dark"
                                        ? "rgba(255,255,255,0.03)"
                                        : colors.light.surfaceElevated,
                                color: selected ? "primary.main" : "text.secondary",
                                border: 1,
                                borderColor: selected
                                  ? `${colors.brand.primary}55`
                                  : "divider",
                                transition: "all 0.2s ease",
                                "&:hover": {
                                  borderColor: "primary.main",
                                  bgcolor: colors.alpha.primary12,
                                },
                              }}
                            />
                          );
                        })}
                      </Box>
                    </Box>
                  </Grid2>
                  <Grid2 size={{ xs: 12 }}>
                    <ContactFormField
                      label={t.contact.form.message}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      multiline
                      rows={5}
                      placeholder={t.contact.form.messagePlaceholder}
                    />
                  </Grid2>
                  <Grid2 size={{ xs: 12 }}>
                    <Button
                      component={motion.button}
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={loading || !form.budget}
                      endIcon={
                        loading ? (
                          <CircularProgress size={18} color="inherit" />
                        ) : (
                          <SendIcon />
                        )
                      }
                      whileHover={{ scale: loading ? 1 : 1.01 }}
                      whileTap={{ scale: loading ? 1 : 0.99 }}
                      sx={{
                        py: 1.5,
                        borderRadius: 2.5,
                        fontWeight: 600,
                        fontSize: "0.9375rem",
                        background: (t) =>
                          t.palette.mode === "dark"
                            ? colors.gradients.primary
                            : undefined,
                        boxShadow: (t) =>
                          t.palette.mode === "dark"
                            ? colors.shadows.primaryDark
                            : colors.shadows.primaryLight,
                        "&:hover": {
                          background: (t) =>
                            t.palette.mode === "dark"
                              ? colors.gradients.primaryHover
                              : undefined,
                          boxShadow: (t) =>
                            t.palette.mode === "dark"
                              ? colors.shadows.primaryDarkHover
                              : colors.shadows.primaryLightHover,
                        },
                        "&.Mui-disabled": { opacity: 0.55 },
                      }}
                    >
                      {t.common.sendMessage}
                    </Button>
                  </Grid2>
                </Grid2>
              </Paper>
            </FadeInUp>
          </Grid2>

          <Grid2 size={{ xs: 12, lg: 5 }}>
            <FadeInUp delay={0.12}>
              <Stack
                spacing={2.5}
                sx={{
                  position: { xl: "sticky" },
                  top: { xl: 96 },
                }}
              >
                <Box
                  sx={{
                    p: { xs: 2.5, md: 3 },
                    borderRadius: 3,
                    border: 1,
                    borderColor: "divider",
                    bgcolor: (t) =>
                      t.palette.mode === "dark"
                        ? "rgba(255,255,255,0.02)"
                        : "background.paper",
                  }}
                >
                  <Chip
                    icon={
                      <WorkOutlineOutlinedIcon
                        sx={{ fontSize: "16px !important" }}
                      />
                    }
                    label={t.brand.availability}
                    size="small"
                    sx={{
                      mb: 2,
                      height: 28,
                      fontWeight: 600,
                      borderRadius: 2,
                      bgcolor: colors.alpha.primary12,
                      color: "primary.main",
                      border: 1,
                      borderColor: `${colors.brand.primary}33`,
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: "0.6875rem",
                      fontWeight: 600,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: "text.secondary",
                      mb: 1.5,
                    }}
                  >
                    {t.contact.asideLabel}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: { xs: "1.125rem", md: "1.25rem" },
                      fontWeight: 600,
                      letterSpacing: "-0.03em",
                      lineHeight: 1.35,
                      mb: 1.25,
                      background: colors.gradients.primary,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {t.contact.asideHeadline}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{
                      fontSize: "0.875rem",
                      lineHeight: 1.7,
                      letterSpacing: "-0.01em",
                      mb: 2.5,
                    }}
                  >
                    {t.contact.aside}
                  </Typography>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                      },
                      gap: 1.25,
                    }}
                  >
                    {Object.values(t.contact.stats).map((stat) => (
                      <Box
                        key={stat.label}
                        sx={{
                          p: 1.5,
                          borderRadius: 2,
                          border: 1,
                          borderColor: "divider",
                          bgcolor: (t) =>
                            t.palette.mode === "dark"
                              ? "rgba(255,255,255,0.02)"
                              : colors.light.surfaceElevated,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "0.625rem",
                            color: "text.secondary",
                            letterSpacing: "0.04em",
                            textTransform: "uppercase",
                            mb: 0.25,
                          }}
                        >
                          {stat.label}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: "0.875rem",
                            fontWeight: 700,
                            letterSpacing: "-0.02em",
                            color: "primary.main",
                          }}
                        >
                          {stat.value}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>

                <Stack spacing={1.25}>
                  <ContactChannelCard
                    href={`mailto:${siteConfig.email}`}
                    label={t.common.email}
                    value={siteConfig.email}
                    icon={<EmailOutlinedIcon sx={{ fontSize: 20 }} />}
                    external={false}
                  />
                  <ContactChannelCard
                    href={siteConfig.github}
                    label={t.common.github}
                    value="@axeelhrz"
                    icon={<GitHubIcon sx={{ fontSize: 20 }} />}
                  />
                  <ContactChannelCard
                    href={siteConfig.linkedin}
                    label={t.common.linkedin}
                    value="Axel Hernández"
                    icon={<LinkedInIcon sx={{ fontSize: 20 }} />}
                  />
                </Stack>
              </Stack>
            </FadeInUp>
          </Grid2>
        </Grid2>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </SectionContainer>
  );
}
