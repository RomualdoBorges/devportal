import type { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  Typography,
} from "@mui/material";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";

import { useUsers } from "../hooks/useUsers";

import UserAvatar from "../components/UserAvatar";
import UserStatusChip from "../components/UserStatusChip";
import UserNotFound from "../components/UserNotFound";

/**
 * Propriedades de uma informação cadastral.
 */
interface UserInfoItemProps {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}

/**
 * Componente interno responsável por apresentar
 * uma informação cadastral do usuário.
 *
 * Centraliza a estrutura visual dos cartões
 * para evitar duplicação de código.
 */
function UserInfoItem({ label, icon, children }: UserInfoItemProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "flex-start",
        gap: 2,
        p: 2.5,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        minWidth: 0,
      }}>
      <Box
        aria-hidden="true"
        sx={{
          display: "flex",
          color: "text.secondary",
          mt: 0.5,
          flexShrink: 0,
        }}>
        {icon}
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          component="dt"
          variant="body2"
          color="text.secondary"
          sx={{ mb: 0.5 }}>
          {label}
        </Typography>

        <Box
          component="dd"
          sx={{
            m: 0,
            fontWeight: 600,
            overflowWrap: "anywhere",
          }}>
          {children}
        </Box>
      </Box>
    </Box>
  );
}

/**
 * Página de detalhes de um usuário.
 *
 * O identificador é recebido pela URL, permitindo
 * consultar diferentes usuários com o mesmo componente.
 *
 * Os dados são consultados diretamente no estado
 * compartilhado do módulo de usuários.
 */
export default function UserDetailsPage() {
  const { id } = useParams<{ id: string }>();

  // Obtém a lista atualizada do estado compartilhado.
  const { users } = useUsers();

  // Busca o usuário, incluindo os cadastrados
  // durante a sessão atual.
  const user = users.find((user) => user.id === Number(id));

  // Apresenta a interface de usuário não encontrado.
  if (!user) {
    return <UserNotFound />;
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        width: "100%",
        maxWidth: 1000,
        mx: "auto",
      }}>
      {/* Navegação de retorno */}
      <Box>
        <Button
          component={Link}
          to=".."
          relative="path"
          startIcon={<ArrowBackRoundedIcon />}
          sx={{ px: 1 }}>
          Voltar para usuários
        </Button>
      </Box>

      {/* Cabeçalho da página */}
      <Box>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 1,
          }}>
          Detalhes do usuário
        </Typography>

        <Typography color="text.secondary">
          Consulte as informações do usuário cadastrado na plataforma DevPortal.
        </Typography>
      </Box>

      {/* Cartão de perfil */}
      <Card
        component="section"
        variant="outlined"
        aria-labelledby="user-profile-title"
        sx={{
          overflow: "hidden",
        }}>
        {/* Banner decorativo do perfil */}
        <Box
          aria-hidden="true"
          sx={{
            height: {
              xs: 100,
              sm: 140,
            },
            position: "relative",
            overflow: "hidden",
            background:
              "linear-gradient(120deg, #1E40AF 0%, #2563EB 60%, #60A5FA 100%)",
          }}>
          <Box
            sx={{
              position: "absolute",
              width: 220,
              height: 220,
              borderRadius: "50%",
              border: "1px solid rgba(255,255,255,0.2)",
              top: -100,
              right: -30,
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 180,
              height: 180,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.08)",
              bottom: -100,
              right: 100,
            }}
          />
        </Box>

        <CardContent
          sx={{
            p: {
              xs: 3,
              sm: 4,
            },
            pt: 2,
          }}>
          {/* Identificação principal do usuário */}
          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              alignItems: "flex-start",
              gap: 2,
              mb: 4,
            }}>
            {/* Somente o avatar sobrepõe o banner. */}
            <Box
              sx={{
                p: 0.75,
                mt: -7,
                position: "relative",
                borderRadius: "50%",
                bgcolor: "background.paper",
                boxShadow: 2,
                flexShrink: 0,
              }}>
              <UserAvatar name={user.name} size={88} />
            </Box>

            {/* Nome e status permanecem abaixo do banner. */}
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                maxWidth: "100%",
              }}>
              <Typography
                id="user-profile-title"
                variant="h5"
                component="h2"
                sx={{
                  fontWeight: 700,
                  overflowWrap: "anywhere",
                  mb: 1,
                }}>
                {user.name}
              </Typography>

              <UserStatusChip status={user.status} />
            </Box>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Título das informações cadastrais */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              mb: 3,
            }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 44,
                height: 44,
                borderRadius: 2,
                bgcolor: "#DBEAFE",
                color: "#2563EB",
                flexShrink: 0,
              }}>
              <BadgeOutlinedIcon />
            </Box>

            <Box>
              <Typography variant="h6" component="h3" sx={{ fontWeight: 600 }}>
                Informações cadastrais
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Dados registrados na plataforma.
              </Typography>
            </Box>
          </Box>

          {/* Informações do usuário */}
          <Box
            component="dl"
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              gap: 2,
              m: 0,
            }}>
            <UserInfoItem
              label="Nome completo"
              icon={<PersonOutlineRoundedIcon />}>
              {user.name}
            </UserInfoItem>

            <UserInfoItem label="E-mail" icon={<EmailOutlinedIcon />}>
              {user.email}
            </UserInfoItem>

            <UserInfoItem
              label="Identificador do usuário"
              icon={<FingerprintRoundedIcon />}>
              {user.id}
            </UserInfoItem>

            <UserInfoItem
              label="Situação cadastral"
              icon={<BadgeOutlinedIcon />}>
              <UserStatusChip status={user.status} />
            </UserInfoItem>
          </Box>

          <Divider sx={{ my: 3 }} />

          {/* Mensagem informativa */}
          <Alert severity="info">
            Esta página apresenta as informações cadastrais do usuário na
            plataforma DevPortal.
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
}
