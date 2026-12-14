import { Box, Typography } from "@mui/material";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

/**
 * Banner de apresentação do módulo de relatórios.
 */
export function ReportsBanner() {
  return (
    <Box
      component="section"
      aria-labelledby="reports-banner-title"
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
          DevPortal Reports
        </Typography>

        <Typography
          id="reports-banner-title"
          variant="h4"
          component="h2"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontSize: { xs: "1.5rem", md: "2rem" },
          }}>
          Dados que geram conhecimento
        </Typography>

        <Typography variant="body1" sx={{ color: "#DBEAFE", maxWidth: 600 }}>
          Consulte, filtre e exporte informações dos usuários cadastrados na
          plataforma de forma simples e organizada.
        </Typography>
      </Box>

      <AssessmentRoundedIcon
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
