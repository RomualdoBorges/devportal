import { Box, Typography } from "@mui/material";

import { navigationItems } from "../../config/navigation";

import ModuleCard from "./ModuleCard";

/**
 * Configuração visual dos módulos disponíveis.
 *
 * As rotas, os nomes e os ícones são reaproveitados
 * da configuração principal de navegação.
 */
const moduleStyles = {
  "/usuarios": {
    color: "#2563EB",
    backgroundColor: "#DBEAFE",
    description:
      "Gerencie cadastros, consulte informações e acompanhe a situação dos usuários.",
  },

  "/dashboard": {
    color: "#059669",
    backgroundColor: "#D1FAE5",
    description:
      "Acompanhe indicadores, visualize métricas e analise informações de desempenho.",
  },

  "/relatorios": {
    color: "#7C3AED",
    backgroundColor: "#EDE9FE",
    description:
      "Consulte, filtre e exporte informações para apoiar suas decisões.",
  },
};

/**
 * Módulos disponíveis para acesso rápido.
 *
 * A página inicial não faz parte dessa seção.
 */
const modules = navigationItems.flatMap((item) => {
  const style = moduleStyles[item.path as keyof typeof moduleStyles];

  if (!style) {
    return [];
  }

  return [
    {
      ...item,
      ...style,
    },
  ];
});

/**
 * Seção de acesso rápido aos microfrontends.
 *
 * Organiza os módulos em um grid responsivo,
 * permitindo a navegação para cada área do portal.
 */
export default function QuickAccess() {
  return (
    <Box
      component="section"
      id="quick-access"
      aria-labelledby="quick-access-title"
      tabIndex={-1}
      sx={{
        scrollMarginTop: "96px",
      }}>
      {/* Cabeçalho da seção */}
      <Box sx={{ mb: 3 }}>
        <Typography
          id="quick-access-title"
          variant="h5"
          component="h2"
          sx={{
            fontWeight: 700,
            color: "text.primary",
            mb: 0.75,
          }}>
          Acesso rápido
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Explore os módulos disponíveis e acesse as principais funcionalidades
          do DevPortal.
        </Typography>
      </Box>

      {/* Grid responsivo dos módulos */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(3, minmax(0, 1fr))",
          },
          gap: {
            xs: 2,
            md: 3,
          },
        }}>
        {modules.map((module) => (
          <ModuleCard
            key={module.path}
            title={module.label}
            description={module.description}
            path={module.path}
            icon={module.icon}
            color={module.color}
            backgroundColor={module.backgroundColor}
          />
        ))}
      </Box>
    </Box>
  );
}
