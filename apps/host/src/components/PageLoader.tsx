import {
  Box,
  CircularProgress,
  LinearProgress,
  Typography,
} from "@mui/material";

interface PageLoaderProps {
  title?: string;
  description?: string;
}

/**
 * Indicador de carregamento dos microfrontends.
 *
 * Utilizado pelo Suspense enquanto o Module Federation
 * realiza o carregamento dinâmico de um módulo.
 */
export default function PageLoader({
  title = "Carregando módulo",
  description = "Aguarde enquanto preparamos o conteúdo para você.",
}: PageLoaderProps) {
  return (
    <Box
      role="status"
      aria-live="polite"
      aria-busy={true}
      sx={{
        minHeight: 320,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        p: 3,
        textAlign: "center",
      }}>
      <CircularProgress
        size={48}
        thickness={4}
        color="primary"
        aria-hidden="true"
      />

      <Typography
        variant="h6"
        color="text.primary"
        sx={{
          fontWeight: 600,
          mt: 1,
        }}>
        {title}
      </Typography>

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{
          maxWidth: 360,
        }}>
        {description}
      </Typography>

      <LinearProgress
        color="primary"
        aria-hidden="true"
        sx={{
          width: 180,
          maxWidth: "100%",
          height: 4,
          borderRadius: 2,
          mt: 1,
        }}
      />
    </Box>
  );
}
