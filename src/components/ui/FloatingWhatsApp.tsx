"use client";

import { Box, IconButton, Tooltip } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/site";
import { useI18n } from "@/i18n/I18nProvider";

export default function FloatingWhatsApp() {
  const { t } = useI18n();

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: {
          xs: "calc(16px + env(safe-area-inset-bottom, 0px))",
          md: "calc(24px + env(safe-area-inset-bottom, 0px))",
        },
        right: {
          xs: "calc(16px + env(safe-area-inset-right, 0px))",
          md: "calc(24px + env(safe-area-inset-right, 0px))",
        },
        zIndex: 1250,
      }}
    >
      <Tooltip title={t.common.whatsapp} placement="left" arrow>
        <IconButton
          component={motion.a}
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t.common.whatsappAria} ${siteConfig.whatsapp}`}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          sx={{
            width: { xs: 52, md: 56 },
            height: { xs: 52, md: 56 },
            bgcolor: "#25D366",
            color: "#fff",
            boxShadow: "0 6px 24px rgba(37, 211, 102, 0.4)",
            transition: "box-shadow 0.2s ease",
            "&:hover": {
              bgcolor: "#20BD5A",
              boxShadow: "0 8px 28px rgba(37, 211, 102, 0.5)",
            },
          }}
        >
          <WhatsAppIcon sx={{ fontSize: { xs: 28, md: 30 } }} />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
