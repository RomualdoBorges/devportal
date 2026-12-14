import { Link } from "react-router-dom";

import { Box, Button, Card, CardContent, Typography } from "@mui/material";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import PersonSearchRoundedIcon from "@mui/icons-material/PersonSearchRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";

/**
 * Apresenta um estado visual quando o usuário
 * solicitado não é encontrado.
 *
 * Permite retornar à listagem sem interromper
 * a navegação dentro do módulo.
 */
export default function UserNotFound() {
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
          sx={{
            px: 1,
          }}>
          Voltar para usuários
        </Button>
      </Box>

      {/* Estado de usuário não encontrado */}
      <Card
        component="section"
        variant="outlined"
        aria-labelledby="user-not-found-title">
        <CardContent
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 2,
            px: {
              xs: 3,
              sm: 5,
            },
            py: {
              xs: 5,
              sm: 8,
            },
          }}>
          {/* Ilustração decorativa */}
          <Box
            aria-hidden="true"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: {
                xs: 112,
                sm: 144,
              },
              height: {
                xs: 112,
                sm: 144,
              },
              borderRadius: "50%",
              bgcolor: "#EFF6FF",
              color: "#2563EB",
              mb: 1,
            }}>
            <PersonSearchRoundedIcon
              sx={{
                fontSize: {
                  xs: 64,
                  sm: 80,
                },
              }}
            />
          </Box>

          {/* Identificação visual do estado */}
          <Typography
            component="p"
            sx={{
              fontSize: {
                xs: "2.5rem",
                sm: "3.5rem",
              },
              fontWeight: 700,
              color: "primary.main",
              lineHeight: 1,
            }}>
            404
          </Typography>

          <Typography
            id="user-not-found-title"
            variant="h5"
            component="h1"
            sx={{
              fontWeight: 700,
            }}>
            Usuário não encontrado
          </Typography>

          <Typography color="text.secondary">
            Não encontramos um usuário com esse identificador.
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              maxWidth: 420,
            }}>
            O usuário pode não existir ou o endereço informado pode estar
            incorreto. Retorne à listagem para consultar os usuários
            disponíveis.
          </Typography>

          {/* Ação principal */}
          <Button
            component={Link}
            to=".."
            relative="path"
            variant="contained"
            size="large"
            startIcon={<PeopleAltRoundedIcon />}
            sx={{
              mt: 2,
              width: {
                xs: "100%",
                sm: "auto",
              },
            }}>
            Ir para lista de usuários
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
