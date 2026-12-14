/// <reference path="../../assets/assets.d.ts" />

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import devPortalIcon from "../../assets/devportal-icon.svg";
import { devPortalColors } from "../../theme/theme";

/**
 * Variações visuais disponíveis para o logo.
 */
export type LogoVariant = "light" | "dark";

/**
 * Propriedades do componente Logo.
 */
export interface LogoProps {
  variant?: LogoVariant;
  compact?: boolean;
  size?: number;
  showSubtitle?: boolean;
}

/**
 * Logo oficial do DevPortal.
 *
 * Componente compartilhado entre o Host
 * e os microfrontends.
 *
 * Suporta fundos claros, fundos escuros
 * e apresentação compacta.
 */
export function Logo({
  variant = "light",
  compact = false,
  size = 48,
  showSubtitle = true,
}: LogoProps) {
  // Identifica se o logo será utilizado em fundo escuro.
  const isDark = variant === "dark";

  // Define as cores conforme a variação selecionada.
  const titleColor = isDark ? "#FFFFFF" : devPortalColors.textPrimary;

  const highlightColor = isDark
    ? devPortalColors.primaryLight
    : devPortalColors.primary;

  const subtitleColor = isDark ? "#94A3B8" : devPortalColors.textSecondary;

  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1.5,
        flexShrink: 0,
        userSelect: "none",
      }}>
      {/* Ícone oficial do DevPortal. */}
      <Box
        component="img"
        src={devPortalIcon}
        alt={compact ? "DevPortal" : ""}
        sx={{
          width: size,
          height: size,
          display: "block",
          flexShrink: 0,
        }}
      />

      {/* Oculta os textos na apresentação compacta. */}
      {!compact && (
        <Box>
          <Typography
            component="span"
            sx={{
              display: "block",
              fontSize: size * 0.46,
              fontWeight: 700,
              lineHeight: 1.2,
              letterSpacing: "-0.04em",
              color: titleColor,
              whiteSpace: "nowrap",
            }}>
            Dev
            <Box
              component="span"
              sx={{
                color: highlightColor,
              }}>
              Portal
            </Box>
          </Typography>

          {/* Slogan da identidade visual. */}
          {showSubtitle && (
            <Typography
              component="span"
              sx={{
                display: "block",
                fontSize: size * 0.19,
                fontWeight: 400,
                color: subtitleColor,
                whiteSpace: "nowrap",
              }}>
              Gestão inteligente e integrada
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
}
