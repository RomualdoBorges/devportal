import { Alert, AlertTitle, Snackbar } from "@mui/material";

/**
 * Propriedades da notificação de cadastro.
 */
interface UserRegistrationSnackbarProps {
  open: boolean;
  userName: string;
  onClose: () => void;
}

/**
 * Apresenta uma confirmação temporária
 * após o cadastro de um novo usuário.
 */
export default function UserRegistrationSnackbar({
  open,
  userName,
  onClose,
}: UserRegistrationSnackbarProps) {
  return (
    <Snackbar
      open={open}
      autoHideDuration={6000}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      onClose={(_, reason) => {
        // Evita fechar ao clicar fora da notificação.
        if (reason === "clickaway") {
          return;
        }

        onClose();
      }}>
      <Alert
        severity="success"
        variant="filled"
        onClose={onClose}
        closeText="Fechar notificação"
        sx={{
          width: "100%",
          maxWidth: 480,
          borderRadius: 2,
          boxShadow: 3,
          alignItems: "flex-start",
        }}>
        <AlertTitle sx={{ fontWeight: 600 }}>
          Usuário cadastrado com sucesso!
        </AlertTitle>
        {userName} foi adicionado à plataforma.
      </Alert>
    </Snackbar>
  );
}
