import { Avatar } from "@mui/material";

/**
 * Propriedades do avatar de usuário.
 */
interface UserAvatarProps {
  name: string;
  size?: number;
}

/**
 * Paleta de cores utilizada nos avatares.
 */
const avatarColors = [
  {
    color: "#2563EB",
    backgroundColor: "#DBEAFE",
  },
  {
    color: "#059669",
    backgroundColor: "#D1FAE5",
  },
  {
    color: "#7C3AED",
    backgroundColor: "#EDE9FE",
  },
  {
    color: "#D97706",
    backgroundColor: "#FEF3C7",
  },
  {
    color: "#DB2777",
    backgroundColor: "#FCE7F3",
  },
  {
    color: "#0891B2",
    backgroundColor: "#CFFAFE",
  },
];

/**
 * Obtém as iniciais do primeiro e do último nome.
 */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return "?";
  }

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Seleciona uma cor de maneira determinística.
 *
 * O mesmo nome sempre receberá a mesma cor.
 */
function getAvatarColor(name: string) {
  const hash = Array.from(name.trim().toLowerCase()).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );

  return avatarColors[hash % avatarColors.length];
}

/**
 * Avatar reutilizável para representar um usuário
 * através das iniciais do seu nome.
 */
export default function UserAvatar({ name, size = 40 }: UserAvatarProps) {
  const initials = getInitials(name);
  const colors = getAvatarColor(name);

  return (
    <Avatar
      aria-hidden="true"
      sx={{
        width: size,
        height: size,
        bgcolor: colors.backgroundColor,
        color: colors.color,
        fontSize: size * 0.35,
        fontWeight: 600,
        flexShrink: 0,
      }}>
      {initials}
    </Avatar>
  );
}
