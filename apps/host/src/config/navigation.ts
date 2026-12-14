import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import AssessmentRoundedIcon from "@mui/icons-material/AssessmentRounded";

import type { SvgIconComponent } from "@mui/icons-material";

/**
 * Define a estrutura dos itens de navegação.
 */
export interface NavigationItem {
  label: string;
  path: string;
  description: string;
  icon: SvgIconComponent;
}

/**
 * Configuração centralizada da navegação do DevPortal.
 *
 * Pode ser reutilizada no menu lateral,
 * breadcrumbs e cards da página inicial.
 */
export const navigationItems: NavigationItem[] = [
  {
    label: "Início",
    path: "/",
    description: "Visão geral do portal",
    icon: HomeRoundedIcon,
  },
  {
    label: "Usuários",
    path: "/usuarios",
    description: "Gerenciamento de usuários",
    icon: PeopleAltRoundedIcon,
  },
  {
    label: "Dashboard",
    path: "/dashboard",
    description: "Indicadores e métricas",
    icon: DashboardRoundedIcon,
  },
  {
    label: "Relatórios",
    path: "/relatorios",
    description: "Consulta e exportação de dados",
    icon: AssessmentRoundedIcon,
  },
];
