export const theme = {
  colors: {
    primary: "#2A4C51",
    primaryHover: "#1F3C40",
    accent: "#C8A96A",

    background: "#F8FAFB",
    surface: "#FFFFFF",

    text: {
      primary: "#111827",
      secondary: "#6B7280",
    },

    border: "#E5E7EB",

    success: "#16A34A",
    warning: "#F59E0B",
    danger: "#DC2626",
  },

  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
  },

  shadow: {
    sm: "0 1px 3px rgb(0 0 0 / 0.08)",
    md: "0 8px 20px rgb(0 0 0 / 0.08)",
    lg: "0 16px 40px rgb(0 0 0 / 0.12)",
  },
} as const;

export type AppTheme = typeof theme;
