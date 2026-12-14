import type { RefObject } from "react";

import {
  AppBar,
  Avatar,
  Box,
  Breadcrumbs,
  Divider,
  IconButton,
  Link,
  Toolbar,
  Tooltip,
  Typography,
} from "@mui/material";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import NavigateNextRoundedIcon from "@mui/icons-material/NavigateNextRounded";

import { Link as RouterLink, useLocation } from "react-router-dom";

import { navigationItems } from "../config/navigation";

/**
 * Propriedades do cabeçalho principal.
 */
interface AppHeaderProps {
  onToggleSidebar: () => void;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
  sidebarExpanded: boolean;
}

/**
 * Cabeçalho principal do DevPortal.
 *
 * Apresenta o controle do menu lateral,
 * a localização atual e o perfil demonstrativo
 * do administrador.
 */
export default function AppHeader({
  onToggleSidebar,
  menuButtonRef,
  sidebarExpanded,
}: AppHeaderProps) {
  const { pathname } = useLocation();

  // Identifica a seção atual, incluindo suas subrotas.
  const currentPage = navigationItems.find((item) =>
    item.path === "/"
      ? pathname === "/"
      : pathname === item.path || pathname.startsWith(`${item.path}/`),
  );

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{
        top: 0,
        bgcolor: "#FFFFFF",
        borderBottom: "1px solid #E2E8F0",
      }}>
      <Toolbar
        sx={{
          minHeight: { xs: 64, md: 72 },
          gap: { xs: 1, md: 2 },
        }}>
        {/* Controle do menu lateral */}
        <Tooltip title="Alternar menu lateral">
          <IconButton
            ref={menuButtonRef}
            onClick={onToggleSidebar}
            aria-label="Alternar menu lateral"
            aria-expanded={sidebarExpanded}
            sx={{ color: "#475569" }}>
            <MenuRoundedIcon />
          </IconButton>
        </Tooltip>

        <Divider orientation="vertical" flexItem sx={{ my: 2 }} />

        {/* Navegação contextual */}
        <Breadcrumbs
          aria-label="Localização atual"
          separator={<NavigateNextRoundedIcon fontSize="small" />}
          sx={{
            flex: 1,
            minWidth: 0,
          }}>
          <Link
            component={RouterLink}
            to="/"
            underline="hover"
            color="text.secondary"
            aria-label="Página inicial do portal"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.75,
            }}>
            <HomeRoundedIcon fontSize="small" />

            <Box
              component="span"
              sx={{
                display: { xs: "none", sm: "inline" },
              }}>
              Portal
            </Box>
          </Link>

          <Typography
            variant="body2"
            color="text.primary"
            aria-current="page"
            sx={{
              fontWeight: 600,
            }}>
            {currentPage?.label ?? "Página"}
          </Typography>
        </Breadcrumbs>

        {/* Perfil demonstrativo do administrador */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}>
          <Avatar
            sx={{
              width: 40,
              height: 40,
              bgcolor: "#DBEAFE",
              color: "#2563EB",
              fontSize: 14,
              fontWeight: 700,
            }}>
            AD
          </Avatar>

          <Box
            sx={{
              display: { xs: "none", sm: "block" },
            }}>
            <Typography
              variant="body2"
              color="text.primary"
              sx={{
                fontWeight: 600,
              }}>
              Administrador
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Gestão do portal
            </Typography>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
