import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Typography,
} from "@mui/material";

import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import ExtensionRoundedIcon from "@mui/icons-material/ExtensionRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import SchoolRoundedIcon from "@mui/icons-material/SchoolRounded";

/**
 * Principais características da arquitetura.
 */
const features = [
  {
    title: "Arquitetura modular",
    description: "Módulos desenvolvidos de forma independente.",
    icon: ExtensionRoundedIcon,
  },
  {
    title: "Interface integrada",
    description: "Experiência visual consistente em todo o portal.",
    icon: DashboardRoundedIcon,
  },
  {
    title: "Evolução contínua",
    description: "Builds e disponibilização independentes.",
    icon: RocketLaunchRoundedIcon,
  },
];

/**
 * Principais tecnologias utilizadas no projeto.
 */
const technologies = [
  "React",
  "TypeScript",
  "Vite",
  "Material UI",
  "Module Federation",
  "React Router",
  "Docker",
  "Nginx",
];

/**
 * Seção institucional do DevPortal.
 *
 * Apresenta a proposta da plataforma,
 * os benefícios da arquitetura e as
 * principais tecnologias utilizadas.
 */
export default function AboutPortal() {
  return (
    <Card
      component="section"
      aria-labelledby="about-portal-title"
      variant="outlined"
      sx={{
        borderRadius: 3,
        borderColor: "#E2E8F0",
      }}>
      <CardContent
        sx={{
          p: { xs: 3, md: 4 },

          "&:last-child": {
            pb: { xs: 3, md: 4 },
          },
        }}>
        {/* Cabeçalho institucional */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 3,
          }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              flexShrink: 0,
              borderRadius: 2.5,
              bgcolor: "#DBEAFE",
              color: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
            <LayersRoundedIcon sx={{ fontSize: 30 }} />
          </Box>

          <Box>
            <Typography
              id="about-portal-title"
              variant="h5"
              component="h2"
              sx={{
                fontWeight: 700,
                mb: 0.5,
              }}>
              Sobre o DevPortal
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Tecnologia, modularidade e integração.
            </Typography>
          </Box>
        </Box>

        {/* Apresentação da plataforma */}
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            lineHeight: 1.8,
            mb: 3,
          }}>
          O DevPortal é uma plataforma corporativa desenvolvida com arquitetura
          de microfrontends, permitindo que diferentes módulos sejam
          desenvolvidos, mantidos e disponibilizados de forma independente, sem
          comprometer a experiência integrada do usuário.
        </Typography>

        {/* Benefícios da arquitetura */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "minmax(0, 1fr)",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(3, minmax(0, 1fr))",
            },
            gap: 2,
            mb: 3,
          }}>
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Box
                key={feature.title}
                sx={{
                  bgcolor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: 2,
                  p: 2.5,
                }}>
                <Icon
                  sx={{
                    color: "#2563EB",
                    fontSize: 28,
                    mb: 1.5,
                  }}
                />

                <Typography
                  variant="subtitle1"
                  component="h3"
                  sx={{
                    fontWeight: 700,
                    mb: 0.75,
                  }}>
                  {feature.title}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    lineHeight: 1.7,
                  }}>
                  {feature.description}
                </Typography>
              </Box>
            );
          })}
        </Box>

        <Divider sx={{ mb: 3 }} />

        {/* Tecnologias utilizadas */}
        <Typography
          variant="subtitle1"
          component="h3"
          sx={{
            fontWeight: 700,
            mb: 2,
          }}>
          Tecnologias utilizadas
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 1,
            mb: 3,
          }}>
          {technologies.map((technology) => (
            <Chip
              key={technology}
              label={technology}
              variant="outlined"
              sx={{
                bgcolor: "#F8FAFC",
                borderColor: "#E2E8F0",
                color: "#475569",
                fontWeight: 500,
              }}
            />
          ))}
        </Box>

        <Divider sx={{ mb: 2.5 }} />

        {/* Identificação acadêmica */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            color: "text.secondary",
          }}>
          <SchoolRoundedIcon
            sx={{
              fontSize: 22,
              flexShrink: 0,
            }}
          />

          <Typography
            variant="caption"
            sx={{
              lineHeight: 1.6,
            }}>
            Projeto acadêmico • FIAP Pós-Tech • Engenharia de Front-end
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
