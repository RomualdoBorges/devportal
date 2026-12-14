import { Card, CardContent, Typography } from "@mui/material";
import { BarChart } from "@mui/x-charts/BarChart";

interface UsersComparisonProps {
  active: number;
  inactive: number;
}

/**
 * Compara a quantidade de usuários por situação cadastral.
 */
export function UsersComparison({ active, inactive }: UsersComparisonProps) {
  return (
    <Card variant="outlined" sx={{ height: "100%", minWidth: 0 }}>
      <CardContent sx={{ p: 3 }}>
        <Typography variant="h6" component="h2">
          Comparativo de usuários
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Quantidade de usuários por situação cadastral.
        </Typography>

        <BarChart
          xAxis={[
            {
              scaleType: "band",
              data: ["Ativos", "Inativos"],
              colorMap: {
                type: "ordinal",
                values: ["Ativos", "Inativos"],
                colors: ["#10B981", "#EF4444"],
              },
            },
          ]}
          yAxis={[
            {
              min: 0,
              max: Math.max(active, inactive, 1),
              tickMinStep: 1,
            },
          ]}
          series={[
            {
              data: [active, inactive],
              label: "Usuários",
            },
          ]}
          height={340}
          borderRadius={6}
          hideLegend
          skipAnimation
          grid={{ horizontal: true }}
        />
      </CardContent>
    </Card>
  );
}
