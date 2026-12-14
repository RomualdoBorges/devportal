import { useCallback } from "react";

import { Box, Typography } from "@mui/material";

import WelcomeBanner from "../components/home/WelcomeBanner";
import QuickAccess from "../components/home/QuickAccess";
import AboutPortal from "../components/home/AboutPortal";

/**
 * Página inicial do DevPortal.
 *
 * Apresenta a plataforma, disponibiliza atalhos
 * para os microfrontends e destaca os benefícios
 * da arquitetura utilizada no projeto.
 */
export default function HomePage() {
  /**
   * Direciona o usuário para a seção de acesso rápido.
   *
   * Respeita a preferência de movimento reduzido
   * e transfere o foco para a seção de destino.
   */
  const handleExploreModules = useCallback(() => {
    const section = document.getElementById("quick-access");

    if (!section) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    section.focus({
      preventScroll: true,
    });

    section.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
      block: "start",
    });
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: {
          xs: 3,
          md: 4,
        },
        width: "100%",
        maxWidth: 1600,
        mx: "auto",
      }}>
      {/* Cabeçalho da página */}
      <Box>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontSize: {
              xs: "1.75rem",
              md: "2rem",
            },
            fontWeight: 700,
            color: "text.primary",
            mb: 0.75,
          }}>
          Visão geral
        </Typography>

        <Typography variant="body1" color="text.secondary">
          Seu ambiente de gestão inteligente e integrada.
        </Typography>
      </Box>

      {/* Banner de boas-vindas */}
      <WelcomeBanner onExploreModules={handleExploreModules} />

      {/* Acesso aos microfrontends */}
      <QuickAccess />

      {/* Informações institucionais */}
      <AboutPortal />
    </Box>
  );
}
