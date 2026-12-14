import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Typography,
} from "@mui/material";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import type { SvgIconComponent } from "@mui/icons-material";

import { Link as RouterLink } from "react-router-dom";

/**
 * Propriedades do cartão de acesso aos módulos.
 */
interface ModuleCardProps {
  title: string;
  description: string;
  path: string;
  icon: SvgIconComponent;
  color: string;
  backgroundColor: string;
}

/**
 * Cartão reutilizável de acesso aos microfrontends.
 *
 * Cada módulo possui sua própria identidade visual,
 * descrição e rota de navegação.
 */
export default function ModuleCard({
  title,
  description,
  path,
  icon: Icon,
  color,
  backgroundColor,
}: ModuleCardProps) {
  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        borderRadius: 3,
        borderColor: "#E2E8F0",
        bgcolor: "background.paper",
        transition:
          "transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease",

        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: color,
          boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
        },

        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": {
            transform: "none",
          },
        },
      }}>
      <CardActionArea
        component={RouterLink}
        to={path}
        aria-label={`Acessar módulo de ${title}`}
        sx={{
          height: "100%",
          display: "flex",
          alignItems: "stretch",

          "&.Mui-focusVisible": {
            outline: `2px solid ${color}`,
            outlineOffset: -2,
          },
        }}>
        <CardContent
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            p: 3,

            "&:last-child": {
              pb: 3,
            },
          }}>
          {/* Ícone representativo do módulo */}
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: 2.5,
              bgcolor: backgroundColor,
              color,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
            <Icon sx={{ fontSize: 28 }} />
          </Box>

          {/* Nome do módulo */}
          <Typography
            variant="h6"
            component="h3"
            sx={{
              fontWeight: 700,
              color: "text.primary",
            }}>
            {title}
          </Typography>

          {/* Descrição das funcionalidades */}
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              lineHeight: 1.7,
              flexGrow: 1,
            }}>
            {description}
          </Typography>

          {/* Indicador visual de navegação */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #E2E8F0",
              pt: 2,
              mt: 1,
              color,
            }}>
            <Typography
              variant="body2"
              sx={{
                fontWeight: 600,
              }}>
              Acessar módulo
            </Typography>

            <ArrowForwardRoundedIcon sx={{ fontSize: 20 }} />
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
