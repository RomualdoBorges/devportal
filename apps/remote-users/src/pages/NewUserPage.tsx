import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import PersonAddAlt1RoundedIcon from "@mui/icons-material/PersonAddAlt1Rounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

import { useUsers } from "../hooks/useUsers";

import UserStatusChip from "../components/UserStatusChip";

import { validateUser, type UserFormErrors } from "../utils/validateUser";

/**
 * Página de cadastro de usuários.
 *
 * Utiliza o estado compartilhado do microfrontend
 * para realizar cadastros simulados, sem requisições HTTP.
 */
export default function NewUserPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [errors, setErrors] = useState<UserFormErrors>({});

  const { users, addUser } = useUsers();

  const navigate = useNavigate();

  /**
   * Atualiza o nome e revalida o campo
   * caso exista um erro anterior.
   */
  function handleNameChange(value: string) {
    setName(value);

    if (errors.name) {
      const validation = validateUser({ name: value, email }, users);

      setErrors((previous) => {
        const nextErrors = { ...previous };

        if (validation.name) {
          nextErrors.name = validation.name;
        } else {
          delete nextErrors.name;
        }

        return nextErrors;
      });
    }
  }

  /**
   * Atualiza o e-mail e revalida o campo
   * caso exista um erro anterior.
   */
  function handleEmailChange(value: string) {
    setEmail(value);

    if (errors.email) {
      const validation = validateUser({ name, email: value }, users);

      setErrors((previous) => {
        const nextErrors = { ...previous };

        if (validation.email) {
          nextErrors.email = validation.email;
        } else {
          delete nextErrors.email;
        }

        return nextErrors;
      });
    }
  }

  /**
   * Valida os dados e realiza o cadastro.
   */
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateUser({ name, email }, users);

    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    const nextId = Math.max(0, ...users.map((user) => user.id)) + 1;

    addUser({
      id: nextId,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      status: "active",
    });

    navigate("..", {
      relative: "path",
      state: {
        registeredUserName: name.trim(),
      },
    });
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        width: "100%",
        maxWidth: 900,
        mx: "auto",
      }}>
      <Box>
        <Button
          component={Link}
          to=".."
          relative="path"
          startIcon={<ArrowBackRoundedIcon />}
          sx={{
            px: 0,
            textTransform: "none",
          }}>
          Voltar para usuários
        </Button>
      </Box>

      <Box>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontSize: {
              xs: "1.75rem",
              md: "2rem",
            },
            fontWeight: 700,
            mb: 0.75,
          }}>
          Cadastrar usuário
        </Typography>

        <Typography variant="body1" color="text.secondary">
          Adicione um novo usuário à plataforma DevPortal.
        </Typography>
      </Box>

      <Card
        component="section"
        aria-labelledby="user-form-title"
        variant="outlined"
        sx={{
          borderRadius: 3,
          borderColor: "#E2E8F0",
        }}>
        <CardContent
          sx={{
            p: {
              xs: 2.5,
              sm: 4,
            },
            "&:last-child": {
              pb: {
                xs: 2.5,
                sm: 4,
              },
            },
          }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              mb: 3,
            }}>
            <Box
              sx={{
                width: 52,
                height: 52,
                borderRadius: 2.5,
                bgcolor: "#DBEAFE",
                color: "#2563EB",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}>
              <PersonAddAlt1RoundedIcon sx={{ fontSize: 28 }} />
            </Box>

            <Box>
              <Typography
                id="user-form-title"
                variant="h6"
                component="h2"
                sx={{ fontWeight: 600 }}>
                Informações do usuário
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Preencha os dados para realizar o cadastro.
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ mb: 4 }} />

          {/* Formulário com validação personalizada */}
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
            }}>
            <TextField
              id="name"
              name="name"
              label="Nome"
              placeholder="Digite o nome completo"
              type="text"
              value={name}
              onChange={(event) => handleNameChange(event.target.value)}
              error={Boolean(errors.name)}
              helperText={errors.name}
              autoComplete="name"
              fullWidth
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineRoundedIcon
                        sx={{ color: "text.secondary" }}
                      />
                    </InputAdornment>
                  ),
                },
                htmlInput: {
                  "aria-label": "Nome",
                },
                formHelperText: {
                  "aria-live": "polite",
                },
              }}
            />

            <TextField
              id="email"
              name="email"
              label="E-mail"
              placeholder="usuario@exemplo.com"
              type="email"
              value={email}
              onChange={(event) => handleEmailChange(event.target.value)}
              error={Boolean(errors.email)}
              helperText={errors.email}
              autoComplete="email"
              fullWidth
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                },
                htmlInput: {
                  "aria-label": "E-mail",
                },
                formHelperText: {
                  "aria-live": "polite",
                },
              }}
            />

            <Box>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  mb: 1,
                }}>
                Status inicial
              </Typography>

              <UserStatusChip status="active" />

              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: "block",
                  mt: 1,
                }}>
                Novos usuários são cadastrados como ativos.
              </Typography>
            </Box>

            <Alert
              severity="info"
              sx={{
                borderRadius: 2,
                alignItems: "center",
              }}>
              Os campos identificados com asterisco são obrigatórios.
            </Alert>

            <Divider />

            <Box
              sx={{
                display: "flex",
                flexDirection: {
                  xs: "column-reverse",
                  sm: "row",
                },
                justifyContent: "flex-end",
                gap: 2,
              }}>
              <Button
                component={Link}
                to=".."
                relative="path"
                variant="outlined"
                color="inherit"
                sx={{
                  minHeight: 44,
                  px: 3,
                  borderColor: "#CBD5E1",
                  color: "text.secondary",
                }}>
                Cancelar
              </Button>

              <Button
                type="submit"
                variant="contained"
                startIcon={<PersonAddAlt1RoundedIcon />}
                sx={{
                  minHeight: 44,
                  px: 3,
                }}>
                Cadastrar
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
