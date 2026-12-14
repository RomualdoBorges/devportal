import { Box, Button, Stack, Typography } from "@mui/material";

import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";

import welcomeIllustration from "../../assets/welcome-illustration.svg";

/**
 * Propriedades do banner de boas-vindas.
 */
interface WelcomeBannerProps {
  onExploreModules: () => void;
}

/**
 * Banner principal da página inicial.
 *
 * Apresenta a proposta do DevPortal,
 * sua identidade visual e um atalho
 * para os módulos disponíveis.
 */
export default function WelcomeBanner({
  onExploreModules,
}: WelcomeBannerProps) {
  return (
    <Box
      component="section"
      aria-labelledby="welcome-banner-title"
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: 4,
        background: "linear-gradient(120deg, #1E40AF 0%, #2563EB 100%)",
        color: "#FFFFFF",
        p: {
          xs: 3,
          sm: 4,
          lg: 5,
        },
      }}>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 3, md: 4 }}
        sx={{
          alignItems: "center",
          justifyContent: "space-between",
        }}>
        {/* Conteúdo textual do banner */}
        <Box
          sx={{
            flex: 1,
            minWidth: 0,
            maxWidth: 620,
          }}>
          <Typography
            variant="overline"
            sx={{
              color: "#BFDBFE",
              fontWeight: 700,
              letterSpacing: 1.5,
            }}>
            Bem-vindo ao DevPortal
          </Typography>

          <Typography
            id="welcome-banner-title"
            component="h2"
            sx={{
              fontSize: {
                xs: "1.875rem",
                sm: "2.25rem",
                lg: "2.75rem",
              },
              fontWeight: 700,
              lineHeight: 1.2,
              mt: 1,
              mb: 2,
              color: "#FFFFFF",
            }}>
            Simplifique sua gestão.
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "#DBEAFE",
              lineHeight: 1.8,
              maxWidth: 480,
              mb: 3,
            }}>
            Gerencie usuários, acompanhe indicadores e transforme informações em
            decisões. Tudo em uma única plataforma.
          </Typography>

          {/* Atalho para os módulos disponíveis */}
          <Button
            variant="contained"
            size="large"
            onClick={onExploreModules}
            endIcon={<ArrowDownwardRoundedIcon />}
            disableElevation
            sx={{
              bgcolor: "#FFFFFF",
              color: "#1D4ED8",
              fontWeight: 600,
              px: 3,
              py: 1.5,
              borderRadius: 2,
              textTransform: "none",
              "&:hover": {
                bgcolor: "#EFF6FF",
              },
            }}>
            Explorar módulos
          </Button>
        </Box>

        {/* Ilustração responsiva */}
        <Box
          sx={{
            flexShrink: 0,
            width: {
              xs: "100%",
              sm: "65%",
              md: "40%",
            },
            maxWidth: 440,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <Box
            component="img"
            src={welcomeIllustration}
            alt=""
            width={480}
            height={320}
            sx={{
              display: "block",
              width: "100%",
              height: "auto",
              objectFit: "contain",
            }}
          />
        </Box>
      </Stack>
    </Box>
  );
}
