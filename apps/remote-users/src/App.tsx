import StandaloneLayout from "./layouts/StandaloneLayout";
import UsersRoutes from "./UsersRoutes";

/**
 * Aplicação independente do Remote Users.
 *
 * Utiliza um layout próprio e reutiliza o mesmo
 * conjunto de rotas disponibilizado ao Host
 * por meio do Module Federation.
 */
export default function App() {
  return (
    <StandaloneLayout>
      <UsersRoutes />
    </StandaloneLayout>
  );
}
