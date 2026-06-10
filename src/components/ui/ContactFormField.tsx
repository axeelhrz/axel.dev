"use client";

import { Box, TextField, Typography } from "@mui/material";
import { colors } from "@/theme/colors";

type ContactFormFieldProps = {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  placeholder?: string;
  error?: string;
};

export default function ContactFormField({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  multiline = false,
  rows = 4,
  placeholder,
  error,
}: ContactFormFieldProps) {
  const fieldId = `contact-${name}`;

  return (
    <Box>
      <Typography
        component="label"
        htmlFor={fieldId}
        sx={{
          display: "block",
          fontSize: "0.875rem",
          fontWeight: 500,
          letterSpacing: "-0.01em",
          color: "text.primary",
          mb: 0.75,
        }}
      >
        {label}
        {required && (
          <Box component="span" sx={{ color: "primary.main", ml: 0.25 }}>
            *
          </Box>
        )}
      </Typography>
      <TextField
        id={fieldId}
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        required={required}
        multiline={multiline}
        rows={rows}
        placeholder={placeholder}
        fullWidth
        error={Boolean(error)}
        helperText={error}
        slotProps={{
          input: {
            "aria-label": label,
          },
        }}
        sx={{
          "& .MuiOutlinedInput-root": {
            borderRadius: 2,
            bgcolor: (t) =>
              t.palette.mode === "dark"
                ? "rgba(255,255,255,0.02)"
                : colors.light.surfaceElevated,
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            "& fieldset": {
              borderColor: "divider",
            },
            "&:hover fieldset": {
              borderColor: colors.alpha.primary30,
            },
            "&.Mui-focused fieldset": {
              borderColor: "primary.main",
              borderWidth: 1,
            },
            "&.Mui-focused": {
              boxShadow: `0 0 0 3px ${colors.alpha.primary12}`,
            },
            "&.Mui-error fieldset": {
              borderColor: "error.main",
            },
          },
          "& .MuiOutlinedInput-input": {
            fontSize: "0.9375rem",
            letterSpacing: "-0.01em",
            py: multiline ? 1.5 : 1.375,
            px: 1.5,
          },
          "& .MuiFormHelperText-root": {
            mx: 0,
            mt: 0.75,
            fontSize: "0.75rem",
          },
        }}
      />
    </Box>
  );
}
