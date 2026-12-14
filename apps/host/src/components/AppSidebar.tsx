import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
} from "@mui/material";

import { Link, useLocation } from "react-router-dom";
import { Logo } from "@devportal/ui";

import { navigationItems } from "../config/navigation";

/**
 * Propriedades do menu lateral.
 */
interface AppSidebarProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

/**
 * Dimensões do menu lateral.
 */
export const SIDEBAR_WIDTH = 280;
export const SIDEBAR_COLLAPSED_WIDTH = 80;

/**
 * Menu lateral principal do DevPortal.
 *
 * Responsável por apresentar a navegação,
 * identificar a rota ativa e exibir a
 * identidade visual do portal.
 */
export default function AppSidebar({
  collapsed = false,
  onNavigate,
}: AppSidebarProps) {
  const { pathname } = useLocation();

  return (
    <Box
      component="aside"
      sx={{
        width: collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH,
        minHeight: "100dvh",
        bgcolor: "#0F172A",
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        flexShrink: 0,
        overflow: "hidden",
        transition: "width 200ms ease",
      }}>
      {/* Identidade visual */}
      <Box
        sx={{
          minHeight: 96,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          px: collapsed ? 1 : 3,
          py: 3,
        }}>
        <Logo variant="dark" compact={collapsed} showSubtitle={!collapsed} />
      </Box>

      <Divider sx={{ borderColor: "#334155", mx: 2 }} />

      {/* Navegação principal */}
      <Box
        component="nav"
        aria-label="Menu principal"
        sx={{
          flex: 1,
          px: 1.5,
          py: 3,
        }}>
        {!collapsed && (
          <Typography
            variant="caption"
            sx={{
              color: "#94A3B8",
              fontWeight: 600,
              letterSpacing: 1,
              px: 1.5,
            }}>
            MENU PRINCIPAL
          </Typography>
        )}

        <List disablePadding sx={{ mt: 2 }}>
          {navigationItems.map((item) => {
            const Icon = item.icon;

            // Mantém o menu ativo também nas subrotas.
            const isActive =
              item.path === "/"
                ? pathname === "/"
                : pathname === item.path ||
                  pathname.startsWith(`${item.path}/`);

            return (
              <Tooltip
                key={item.path}
                title={collapsed ? item.label : ""}
                placement="right"
                arrow>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  selected={isActive}
                  aria-label={item.label}
                  aria-current={isActive ? "page" : undefined}
                  onClick={onNavigate}
                  sx={{
                    minHeight: 48,
                    mb: 1,
                    px: collapsed ? 1 : 1.5,
                    borderRadius: 2,
                    justifyContent: collapsed ? "center" : "flex-start",
                    color: "#CBD5E1",

                    "&:hover": {
                      bgcolor: "#1E293B",
                      color: "#FFFFFF",
                    },

                    "&.Mui-selected": {
                      bgcolor: "#2563EB",
                      color: "#FFFFFF",

                      "&:hover": {
                        bgcolor: "#1D4ED8",
                      },
                    },
                  }}>
                  <ListItemIcon
                    sx={{
                      minWidth: collapsed ? 0 : 40,
                      color: isActive ? "#FFFFFF" : "#94A3B8",
                      justifyContent: "center",
                    }}>
                    <Icon fontSize="small" />
                  </ListItemIcon>

                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      sx={{
                        "& .MuiListItemText-primary": {
                          fontSize: 14,
                          fontWeight: isActive ? 600 : 500,
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>
      </Box>

      {/* Rodapé institucional */}
      <Divider sx={{ borderColor: "#334155", mx: 2 }} />

      <Box
        sx={{
          p: collapsed ? 2 : 3,
          textAlign: collapsed ? "center" : "left",
        }}>
        {!collapsed && (
          <Typography
            variant="body2"
            sx={{
              color: "#CBD5E1",
              fontWeight: 600,
            }}>
            FIAP Pós-Tech
          </Typography>
        )}

        <Typography variant="caption" sx={{ color: "#94A3B8" }}>
          {collapsed ? "v1.0" : "DevPortal • v1.0.0"}
        </Typography>
      </Box>
    </Box>
  );
}
