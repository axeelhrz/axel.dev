"use client";

import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import BusinessCenterOutlinedIcon from "@mui/icons-material/BusinessCenterOutlined";
import AutoFixHighOutlinedIcon from "@mui/icons-material/AutoFixHighOutlined";
import WebOutlinedIcon from "@mui/icons-material/WebOutlined";
import CheckIcon from "@mui/icons-material/Check";
import SectionContainer from "@/components/ui/SectionContainer";
import SectionHeader from "@/components/ui/SectionHeader";
import HoverScale from "@/components/motion/HoverScale";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { useI18n } from "@/i18n/I18nProvider";
import type { Service } from "@/types";
import { colors } from "@/theme/colors";

const iconMap: Record<string, React.ReactNode> = {
  CloudOutlined: <CloudOutlinedIcon />,
  BusinessCenterOutlined: <BusinessCenterOutlinedIcon />,
  AutoFixHighOutlined: <AutoFixHighOutlinedIcon />,
  WebOutlined: <WebOutlinedIcon />,
};

function ServiceCard({ service }: { service: Service }) {
  return (
    <HoverScale>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          height: "100%",
          transition: "border-color 0.2s",
          "&:hover": { borderColor: "primary.main" },
        }}
      >
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: colors.alpha.primary12,
            color: "primary.main",
            mb: 2,
          }}
        >
          {iconMap[service.icon]}
        </Box>
        <Typography
          variant="h5"
          component="h3"
          sx={{ mb: 1, fontSize: { xs: "1.0625rem", md: "1.25rem" } }}
        >
          {service.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {service.description}
        </Typography>
        <List dense disablePadding>
          {service.items.map((item) => (
            <ListItem key={item} disableGutters sx={{ py: 0.25 }}>
              <ListItemIcon sx={{ minWidth: 28 }}>
                <CheckIcon sx={{ fontSize: 16, color: "primary.main" }} />
              </ListItemIcon>
              <ListItemText primary={item} primaryTypographyProps={{ variant: "body2" }} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </HoverScale>
  );
}

export default function ServicesSection() {
  const { services, t } = useI18n();

  return (
    <SectionContainer id="servicios" dark>
      <SectionHeader title={t.services.title} />
      <StaggerContainer>
        <Grid container spacing={3}>
          {services.map((service) => (
            <Grid key={service.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <StaggerItem>
                <ServiceCard service={service} />
              </StaggerItem>
            </Grid>
          ))}
        </Grid>
      </StaggerContainer>
    </SectionContainer>
  );
}
