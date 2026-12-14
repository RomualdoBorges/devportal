import {
  Box,
  Card,
  CardContent,
  LinearProgress,
  Typography,
} from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";

interface UsersDistributionProps {
  active: number;
  inactive: number;
}

/**
 * Apresenta a distribuição percentual dos usuários.
 */
export function UsersDistribution({
  active,
  inactive,
}: UsersDistributionProps) {
  const total = active + inactive;

  const activePercentage = total > 0 ? (active / total) * 100 : 0;

  const inactivePercentage = total > 0 ? (inactive / total) * 100 : 0;

  return (
    <Card variant="outlined" sx={{ height: "100%", minWidth: 0 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" component="h2">
          Distribuição de usuários
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Proporção de usuários ativos e inativos.
        </Typography>

        <Box
          sx={{
            position: "relative",
            height: 260,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
          {total > 0 ? (
            <>
              <PieChart
                series={[
                  {
                    data: [
                      {
                        id: 0,
                        value: active,
                        label: "Ativos",
                        color: "#10B981",
                      },
                      {
                        id: 1,
                        value: inactive,
                        label: "Inativos",
                        color: "#EF4444",
                      },
                    ],
                    innerRadius: 65,
                    outerRadius: 95,
                    paddingAngle: 2,
                    cornerRadius: 5,
                  },
                ]}
                height={260}
                hideLegend
                margin={{
                  top: 10,
                  bottom: 10,
                  left: 10,
                  right: 10,
                }}
                skipAnimation
              />

              <Box
                sx={{
                  position: "absolute",
                  textAlign: "center",
                  pointerEvents: "none",
                }}>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                  {total}
                </Typography>

                <Typography variant="caption" color="text.secondary">
                  Usuários
                </Typography>
              </Box>
            </>
          ) : (
            <Typography color="text.secondary">
              Nenhum usuário cadastrado.
            </Typography>
          )}
        </Box>

        <Box sx={{ display: "grid", gap: 2 }}>
          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Ativos: {active} ({activePercentage.toFixed(2)}%)
            </Typography>

            <LinearProgress
              variant="determinate"
              value={activePercentage}
              aria-label="Usuários ativos"
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: "#D1FAE5",
                "& .MuiLinearProgress-bar": {
                  bgcolor: "#10B981",
                  borderRadius: 4,
                },
              }}
            />
          </Box>

          <Box>
            <Typography variant="body2" sx={{ mb: 1 }}>
              Inativos: {inactive} ({inactivePercentage.toFixed(2)}%)
            </Typography>

            <LinearProgress
              variant="determinate"
              value={inactivePercentage}
              aria-label="Usuários inativos"
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: "#FEE2E2",
                "& .MuiLinearProgress-bar": {
                  bgcolor: "#EF4444",
                  borderRadius: 4,
                },
              }}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}
