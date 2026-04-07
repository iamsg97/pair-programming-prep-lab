"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import CodeRoundedIcon from "@mui/icons-material/CodeRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import PlayDisabledRoundedIcon from "@mui/icons-material/PlayDisabledRounded";
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  FormControl,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { fetchPrepContent } from "@/features/prep-lab/prep-lab.api";
import { PrepLabShell, PrepPanel, eyebrowSx } from "@/features/prep-lab/prep-lab-shell";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <Paper sx={{ height: 520, borderRadius: "28px", bgcolor: "rgba(29, 23, 15, 0.04)" }} />
  ),
});

const starterTemplates = {
  typescript: `type Interval = [number, number];

export function mergeIntervals(intervals: Interval[]): Interval[] {
  // Think aloud:
  // 1. Clarify whether touching intervals should merge.
  // 2. Sort by start time.
  // 3. Walk once and merge into the result.
  return [];
}
`,
  javascript: `/**
 * @param {Array<[number, number]>} intervals
 * @returns {Array<[number, number]>}
 */
export function mergeIntervals(intervals) {
  // Think aloud:
  // 1. Clarify whether touching intervals should merge.
  // 2. Sort by start time.
  // 3. Walk once and merge into the result.
  return [];
}
`,
};

export function WriteCodePage() {
  const [isNearBottom, setIsNearBottom] = useState(false);
  const [language, setLanguage] = useState<"typescript" | "javascript">("typescript");
  const [code, setCode] = useState(starterTemplates.typescript);

  const cardsQuery = useQuery({
    queryKey: ["prep-content"],
    queryFn: fetchPrepContent,
  });

  const cards = useMemo(() => cardsQuery.data?.cards ?? [], [cardsQuery.data]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight;
      setIsNearBottom(scrollTop + viewportHeight >= fullHeight - 140);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleScrollToggle = () => {
    window.scrollTo({
      top: isNearBottom ? 0 : document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  const handleLanguageChange = (nextLanguage: "typescript" | "javascript") => {
    setLanguage(nextLanguage);
    setCode(starterTemplates[nextLanguage]);
  };

  return (
    <PrepLabShell
      cards={cards}
      isNearBottom={isNearBottom}
      onScrollToggle={handleScrollToggle}
      sidebarContent={
        <>
          <PrepPanel>
            <Typography sx={eyebrowSx}>Write mode</Typography>
            <Typography variant="h4" sx={{ mb: 1.25 }}>
              Interview coding workspace
            </Typography>
            <Typography color="text.secondary" lineHeight={1.7}>
              A focused place to sketch, iterate, and explain your solution before we add
              secure execution infrastructure.
            </Typography>
          </PrepPanel>

          <PrepPanel>
            <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
              Security posture
            </Typography>
            <Stack spacing={1.1} color="text.secondary">
              <Stack direction="row" spacing={1} alignItems="flex-start">
                <LockRoundedIcon fontSize="small" color="primary" sx={{ mt: 0.2 }} />
                <Typography lineHeight={1.7}>
                  Editor-only for now. No `eval`, sandbox, shell bridge, or remote execution path.
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="flex-start">
                <PlayDisabledRoundedIcon fontSize="small" color="primary" sx={{ mt: 0.2 }} />
                <Typography lineHeight={1.7}>
                  Future execution can be added behind an isolated service boundary instead of the UI process.
                </Typography>
              </Stack>
            </Stack>
          </PrepPanel>

          <PrepPanel>
            <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
              Interview cues
            </Typography>
            <Stack component="ul" spacing={1.2} sx={{ pl: 2.5, my: 0, color: "text.secondary" }}>
              <li>State assumptions before typing.</li>
              <li>List edge cases you will test.</li>
              <li>Start with a correct version before optimizing.</li>
              <li>Keep your function boundaries easy to explain.</li>
            </Stack>
          </PrepPanel>
        </>
      }
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "center" },
          gap: 1.5,
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        <Box>
          <Typography sx={eyebrowSx}>Write code</Typography>
          <Typography variant="h5" sx={{ mb: 0.75 }}>
            Monaco editor workspace
          </Typography>
          <Typography color="text.secondary">
            Start with a prompt, structure your solution, and get ready for a later secure execution layer.
          </Typography>
        </Box>

        <Button component={Link} href="/en/home" variant="outlined" color="primary">
          Back to prep lab
        </Button>
      </Box>

      {cardsQuery.isError ? (
        <Alert severity="error">{(cardsQuery.error as Error).message}</Alert>
      ) : null}

      <Paper sx={{ p: { xs: 2.5, md: 3 }, borderRadius: "32px" }}>
        <Stack spacing={2.5}>
          <Stack
            direction={{ xs: "column", lg: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", lg: "center" }}
            gap={2}
          >
            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <CodeRoundedIcon color="primary" />
                <Typography variant="h5">Practice prompt</Typography>
              </Stack>
              <Typography color="text.secondary" lineHeight={1.8}>
                Implement interval merging and narrate the tradeoffs as though you are pair-programming with an interviewer.
              </Typography>
            </Box>

            <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
              <Chip label="No execution yet" color="primary" />
              <Chip label="Client-only editor" variant="outlined" />
              <Chip label="Ready for isolated runner later" color="secondary" variant="outlined" />
            </Stack>
          </Stack>

          <Divider />

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", xl: "320px minmax(0, 1fr)" },
              gap: 2.5,
            }}
          >
            <PrepPanel sx={{ bgcolor: "sand.light", height: "fit-content" }}>
              <Typography sx={eyebrowSx}>Prompt</Typography>
              <Typography variant="h6" sx={{ mb: 1 }}>
                Merge intervals
              </Typography>
              <Typography color="text.secondary" lineHeight={1.75} sx={{ mb: 2 }}>
                Given an array of intervals, merge the overlapping ones and return the compacted result.
              </Typography>

              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Things to clarify
              </Typography>
              <Stack component="ul" spacing={1.1} sx={{ pl: 2.5, my: 0, color: "text.secondary", mb: 2 }}>
                <li>Should touching ranges like `[1, 2]` and `[2, 3]` merge?</li>
                <li>Can the input be unsorted?</li>
                <li>Do we mutate the input or return a new collection?</li>
              </Stack>

              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Suggested tests
              </Typography>
              <Stack component="ul" spacing={1.1} sx={{ pl: 2.5, my: 0, color: "text.secondary" }}>
                <li>Empty input</li>
                <li>Single interval</li>
                <li>Already merged input</li>
                <li>Fully overlapping ranges</li>
                <li>Touching endpoints</li>
              </Stack>
            </PrepPanel>

            <Stack spacing={1.5}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                gap={1.5}
              >
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  Editor
                </Typography>
                <FormControl size="small" sx={{ minWidth: 180 }}>
                  <Select
                    value={language}
                    onChange={(event) =>
                      handleLanguageChange(event.target.value as "typescript" | "javascript")
                    }
                  >
                    <MenuItem value="typescript">TypeScript</MenuItem>
                    <MenuItem value="javascript">JavaScript</MenuItem>
                  </Select>
                </FormControl>
              </Stack>

              <Paper
                variant="outlined"
                sx={{
                  overflow: "hidden",
                  borderRadius: "28px",
                  borderColor: "rgba(67, 47, 30, 0.12)",
                  bgcolor: "#161311",
                }}
              >
                <MonacoEditor
                  height="520px"
                  theme="vs-dark"
                  language={language}
                  value={code}
                  onChange={(value) => setCode(value ?? "")}
                  options={{
                    minimap: { enabled: false },
                    fontSize: 15,
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                    wordWrap: "on",
                    glyphMargin: false,
                    lineNumbersMinChars: 3,
                    padding: { top: 18, bottom: 18 },
                    scrollbar: {
                      alwaysConsumeMouseWheel: false,
                    },
                  }}
                />
              </Paper>
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </PrepLabShell>
  );
}
