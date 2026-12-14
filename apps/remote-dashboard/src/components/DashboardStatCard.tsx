import type { ReactNode } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";

interface DashboardStatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: ReactNode;
  color: string;
  backgroundColor: string;
}

/**
 * Componente reutilizável para os indicadores.
 */
export function DashboardStatCard({
  title,
  value,
  description,
  icon,
  color,
  backgroundColor,
}: DashboardStatCardProps) {
  return (
    <Card
      component="article"
      aria-label={title}
      variant="outlined"
      sx={{ height: "100%", minWidth: 0 }}>
      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2,
            bgcolor: backgroundColor,
            color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}>
          {icon}
        </Box>

        <Typography
          variant="body2"
          component="h2"
          color="text.secondary"
          sx={{ fontWeight: 500 }}>
          {title}
        </Typography>

        <Typography variant="h4" component="p" sx={{ fontWeight: 700, my: 1 }}>
          {value}
        </Typography>

        <Typography variant="caption" color="text.secondary">
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}
