import { Box } from "@mui/material";

export function InlineRichText({ text }: { text: string }) {
  const segments = text.split(/(`[^`]+`)/g).filter(Boolean);

  return (
    <>
      {segments.map((segment, index) => {
        const isCode = segment.startsWith("`") && segment.endsWith("`");

        if (!isCode) {
          return <Box key={`${segment}-${index}`} component="span">{segment}</Box>;
        }

        return (
          <Box
            key={`${segment}-${index}`}
            component="code"
            sx={{
              fontFamily: "var(--font-ibm-plex-mono), monospace",
              fontSize: "0.92em",
              px: 0.65,
              py: 0.18,
              borderRadius: "8px",
              bgcolor: "rgba(29, 23, 15, 0.08)",
              color: "primary.dark",
            }}
          >
            {segment.slice(1, -1)}
          </Box>
        );
      })}
    </>
  );
}
