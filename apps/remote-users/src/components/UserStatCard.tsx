import { Box, Card, CardContent, Typography } from "@mui/material";
import type { SvgIconComponent } from "@mui/icons-material";

/**
 * Propriedades do card de indicador.
 */
interface UserStatCardProps {
  title: string;
  value: number;
  description: string;
  icon: SvgIconComponent;
  color: string;
  backgroundColor: string;
}

/**
 * Componente reutilizável para apresentar
 * os indicadores do módulo de usuários.
 *
 * Recebe os dados por propriedades, mantendo
 * a apresentação separada das regras de negócio.
 */
export default function UserStatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
  backgroundColor,
}: UserStatCardProps) {
  return (
    <Card
      variant="outlined"
      sx={{
        height: "100%",
        borderRadius: 3,
        borderColor: "#E2E8F0",
        bgcolor: "background.paper",
      }}>
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 2,
          p: 3,

          "&:last-child": {
            pb: 3,
          },
        }}>
        {/* Ícone do indicador */}
        <Box
          sx={{
            width: 48,
            height: 48,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 2.5,
            bgcolor: backgroundColor,
            color,
          }}>
          <Icon aria-hidden="true" sx={{ fontSize: 26 }} />
        </Box>

        {/* Informações do indicador */}
        <Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              fontWeight: 500,
              mb: 1,
            }}>
            {title}
          </Typography>

          <Typography
            variant="h4"
            component="p"
            sx={{
              fontWeight: 700,
              color: "text.primary",
              fontVariantNumeric: "tabular-nums",
              mb: 0.75,
            }}>
            {value.toLocaleString("pt-BR")}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            {description}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
