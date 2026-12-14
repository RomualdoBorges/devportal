import { createTheme } from "@mui/material/styles";

/**
 * Identidade visual compartilhada do DevPortal.
 *
 * Centraliza as cores utilizadas pelo Host
 * e pelos microfrontends.
 */
export const devPortalColors = {
  primary: "#2563EB",
  primaryLight: "#60A5FA",
  primaryDark: "#1D4ED8",

  secondary: "#7C3AED",

  sidebar: "#0F172A",
  sidebarHover: "#1E293B",
  sidebarText: "#CBD5E1",

  background: "#F1F5F9",
  surface: "#FFFFFF",

  textPrimary: "#0F172A",
  textSecondary: "#64748B",

  border: "#E2E8F0",

  success: "#059669",
  warning: "#D97706",
  error: "#DC2626",
  info: "#0284C7",
} as const;

/**
 * Tema global do Material UI.
 *
 * Define os padrões visuais utilizados
 * por todas as aplicações do DevPortal.
 */
export const devPortalTheme = createTheme({
  // Paleta de cores.
  palette: {
    mode: "light",

    primary: {
      main: devPortalColors.primary,
      light: devPortalColors.primaryLight,
      dark: devPortalColors.primaryDark,
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: devPortalColors.secondary,
    },

    background: {
      default: devPortalColors.background,
      paper: devPortalColors.surface,
    },

    text: {
      primary: devPortalColors.textPrimary,
      secondary: devPortalColors.textSecondary,
    },

    success: {
      main: devPortalColors.success,
    },

    warning: {
      main: devPortalColors.warning,
    },

    error: {
      main: devPortalColors.error,
    },

    info: {
      main: devPortalColors.info,
    },

    divider: devPortalColors.border,
  },

  // Tipografia padrão.
  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',

    h1: {
      fontSize: "2.5rem",
      fontWeight: 700,
      letterSpacing: "-0.03em",
    },

    h2: {
      fontSize: "2rem",
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },

    h3: {
      fontSize: "1.75rem",
      fontWeight: 600,
    },

    h4: {
      fontSize: "1.5rem",
      fontWeight: 600,
    },

    h5: {
      fontSize: "1.25rem",
      fontWeight: 600,
    },

    h6: {
      fontSize: "1.125rem",
      fontWeight: 600,
    },

    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
    },

    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  // Unidade de espaçamento: 8 pixels.
  spacing: 8,

  // Arredondamento padrão.
  shape: {
    borderRadius: 12,
  },

  /**
   * Personalização global dos componentes MUI.
   */
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          margin: 0,
          minWidth: 320,
        },

        "*": {
          boxSizing: "border-box",
        },
      },
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },

      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "10px 20px",
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: `1px solid ${devPortalColors.border}`,
          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.04)",
          backgroundImage: "none",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
        size: "small",
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: "#F8FAFC",
          color: devPortalColors.textSecondary,
          fontWeight: 600,
        },

        root: {
          borderBottom: `1px solid ${devPortalColors.border}`,
          padding: "16px",
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          "&.MuiTableRow-hover:hover": {
            backgroundColor: "#F8FAFC",
          },
        },
      },
    },

    MuiAppBar: {
      defaultProps: {
        elevation: 0,
      },
    },

    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          borderRadius: 6,
          fontSize: "0.75rem",
        },
      },
    },
  },
});
