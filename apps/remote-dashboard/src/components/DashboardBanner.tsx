import { Box, Typography } from "@mui/material";
import InsightsRoundedIcon from "@mui/icons-material/InsightsRounded";

/**
 * Banner de apresentação dos indicadores.
 */
export function DashboardBanner() {
  return (
    <Box
      component="section"
      aria-labelledby="dashboard-banner-title"
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 4,
        p: { xs: 3, md: 4 },
        background: "linear-gradient(120deg, #1E40AF 0%, #2563EB 100%)",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 3,
      }}>
      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Typography
          variant="overline"
          sx={{ color: "#BFDBFE", fontWeight: 600 }}>
          DevPortal Analytics
        </Typography>

        <Typography
          id="dashboard-banner-title"
          variant="h4"
          component="h2"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontSize: { xs: "1.5rem", md: "2rem" },
          }}>
          Visão geral da plataforma
        </Typography>

        <Typography variant="body1" sx={{ color: "#DBEAFE", maxWidth: 600 }}>
          Acompanhe os principais indicadores e compreenda a distribuição dos
          usuários cadastrados no portal.
        </Typography>
      </Box>

      <InsightsRoundedIcon
        aria-hidden="true"
        sx={{
          fontSize: { xs: 64, md: 120 },
          color: "#BFDBFE",
          opacity: 0.8,
          display: { xs: "none", sm: "block" },
        }}
      />
    </Box>
  );
}
