import { useCallback, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Box, Drawer, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";

import AppHeader from "../components/AppHeader";
import AppSidebar, { SIDEBAR_WIDTH } from "../components/AppSidebar";

interface MainLayoutProps {
  children: ReactNode;
}

/**
 * Layout principal do DevPortal.
 *
 * Organiza o menu lateral, o cabeçalho
 * e a área de conteúdo dos microfrontends.
 *
 * Em dispositivos móveis, o menu lateral
 * é apresentado como um Drawer temporário.
 */
export default function MainLayout({ children }: MainLayoutProps) {
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);

  /**
   * Alterna o comportamento do menu de acordo
   * com o tamanho da tela.
   */
  const handleToggleSidebar = useCallback(() => {
    if (isMobile) {
      // Remove o foco antes que o Drawer oculte
      // a aplicação das tecnologias assistivas.
      menuButtonRef.current?.blur();

      setMobileOpen((previous) => !previous);
      return;
    }

    setSidebarCollapsed((previous) => !previous);
  }, [isMobile]);

  /**
   * Fecha o menu móvel após uma navegação
   * ou interação com o fundo do Drawer.
   */
  const handleCloseMobileSidebar = useCallback(() => {
    setMobileOpen(false);
  }, []);

  /**
   * Restaura o foco após a transição de fechamento.
   *
   * Permite que usuários de teclado continuem
   * navegando a partir do botão do menu.
   */
  const handleRestoreFocus = useCallback(() => {
    menuButtonRef.current?.focus({
      preventScroll: true,
    });
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100dvh",
        bgcolor: "background.default",
      }}>
      {!isMobile && (
        <Box
          sx={{
            position: "sticky",
            top: 0,
            height: "100dvh",
            flexShrink: 0,
            overflowY: "auto",
          }}>
          <AppSidebar collapsed={sidebarCollapsed} />
        </Box>
      )}

      {isMobile && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleCloseMobileSidebar}
          slotProps={{
            paper: {
              sx: {
                width: SIDEBAR_WIDTH,
                bgcolor: "#0F172A",
                border: 0,
              },
            },

            // Restaura o foco após o fechamento do Drawer.
            transition: {
              onExited: handleRestoreFocus,
            },
          }}>
          <AppSidebar onNavigate={handleCloseMobileSidebar} />
        </Drawer>
      )}

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flex: 1,
          minWidth: 0,
          minHeight: "100dvh",
        }}>
        <AppHeader
          onToggleSidebar={handleToggleSidebar}
          menuButtonRef={menuButtonRef}
          sidebarExpanded={isMobile ? mobileOpen : !sidebarCollapsed}
        />

        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            p: {
              xs: 2,
              sm: 3,
              lg: 4,
            },
          }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}
