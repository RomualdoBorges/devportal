import type { ReactNode } from "react";

import {
  AppBar,
  Box,
  Chip,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";

import { Logo } from "@devportal/ui";

/**
 * Propriedades do layout independente.
 */
interface StandaloneLayoutProps {
  children: ReactNode;
}

/**
 * Layout utilizado exclusivamente na execução
 * independente do Remote Dashboard.
 *
 * Quando integrado ao Host, o microfrontend
 * utiliza o layout disponibilizado pelo portal.
 */
export default function StandaloneLayout({ children }: StandaloneLayoutProps) {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.default",
      }}>
      {/* Cabeçalho principal */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          bgcolor: "#0F172A",
          color: "#FFFFFF",
          backgroundImage: "none",
        }}>
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              minHeight: {
                xs: 72,
                md: 80,
              },
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
            }}>
            {/* Identidade visual compartilhada */}
            <Logo variant="dark" showSubtitle={false} size={40} />

            {/* Identificação do modo de execução */}
            <Chip
              label="Modo independente"
              size="small"
              icon={
                <Box
                  component="span"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "#10B981",
                  }}
                />
              }
              sx={{
                bgcolor: "#1E293B",
                color: "#CBD5E1",
                border: "1px solid #334155",
                fontWeight: 500,

                "& .MuiChip-icon": {
                  ml: 1,
                },

                "& .MuiChip-label": {
                  px: 1,
                  fontSize: {
                    xs: "0.7rem",
                    sm: "0.75rem",
                  },
                },
              }}
            />
          </Toolbar>
        </Container>
      </AppBar>

      {/* Identificação do microfrontend */}
      <Box
        sx={{
          bgcolor: "background.paper",
          borderBottom: "1px solid #E2E8F0",
        }}>
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 1,
              py: 2,
            }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}>
              <DashboardRoundedIcon
                sx={{
                  color: "primary.main",
                  fontSize: 24,
                }}
              />

              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 600,
                }}>
                Módulo de indicadores
              </Typography>
            </Box>

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                display: {
                  xs: "none",
                  sm: "block",
                },
              }}>
              Remote Dashboard
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Conteúdo das rotas internas */}
      <Container
        component="main"
        maxWidth="xl"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          py: {
            xs: 3,
            md: 4,
          },
        }}>
        {children}
      </Container>

      {/* Rodapé institucional */}
      <Box
        component="footer"
        sx={{
          bgcolor: "background.paper",
          borderTop: "1px solid #E2E8F0",
        }}>
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1.5,
              py: 2.5,
            }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                color: "text.secondary",
              }}>
              <SchoolRoundedIcon sx={{ fontSize: 20 }} />

              <Typography variant="caption">
                DevPortal • FIAP Pós-Tech
              </Typography>
            </Box>

            <Typography variant="caption" color="text.secondary">
              Remote Dashboard • v1.0.0
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
