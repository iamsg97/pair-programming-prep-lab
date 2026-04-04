"use client";

import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    sand: {
      light: string;
      main: string;
      dark: string;
    };
  }

  interface PaletteOptions {
    sand?: {
      light: string;
      main: string;
      dark: string;
    };
  }
}

export const prepLabTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#df5b35",
      dark: "#9b3b20",
      light: "#ef8b6f",
    },
    secondary: {
      main: "#1d7c74",
      dark: "#155f59",
      light: "#53a79f",
    },
    background: {
      default: "#f6efe3",
      paper: "rgba(255, 250, 243, 0.88)",
    },
    text: {
      primary: "#1d170f",
      secondary: "#655847",
    },
    sand: {
      light: "#fff9ef",
      main: "#f0e2cf",
      dark: "#dcc5aa",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: "var(--font-space-grotesk), sans-serif",
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    button: {
      textTransform: "none",
      fontWeight: 700,
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(67, 47, 30, 0.12)",
          boxShadow: "0 18px 45px rgba(58, 36, 20, 0.12)",
          backgroundImage: "none",
        },
      },
    },
  },
});
