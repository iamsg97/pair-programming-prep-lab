"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CssBaseline, GlobalStyles, ThemeProvider } from "@mui/material";
import { prepLabTheme } from "@/theme";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={prepLabTheme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            ":root": {
              colorScheme: "light",
            },
            body: {
              background:
                "radial-gradient(circle at top left, rgba(223, 91, 53, 0.22), transparent 30%), radial-gradient(circle at top right, rgba(29, 124, 116, 0.18), transparent 28%), linear-gradient(180deg, #fbf4e8 0%, #f6efe3 100%)",
              minHeight: "100vh",
            },
            "@keyframes prepCardReveal": {
              "0%": {
                opacity: 0,
                transform: "translateY(18px) scale(0.985)",
              },
              "100%": {
                opacity: 1,
                transform: "translateY(0) scale(1)",
              },
            },
          }}
        />
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
}
