"use client";

import KeyboardDoubleArrowDownRoundedIcon from "@mui/icons-material/KeyboardDoubleArrowDownRounded";
import KeyboardDoubleArrowUpRoundedIcon from "@mui/icons-material/KeyboardDoubleArrowUpRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import {
  Box,
  Chip,
  Fab,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { StudyCard, StudyMode } from "@/types/prep";

type DifficultyFilter = "All" | StudyCard["difficulty"];

interface PrepLabShellProps {
  cards: StudyCard[];
  isNearBottom: boolean;
  onScrollToggle: () => void;
  sidebar?: {
    search: string;
    onSearchChange: (value: string) => void;
    mode: StudyMode | "All";
    setMode: (value: StudyMode | "All") => void;
    category: string;
    setCategory: (value: string) => void;
    difficulty: DifficultyFilter;
    setDifficulty: (value: DifficultyFilter) => void;
  };
  children: React.ReactNode;
}

export function PrepLabShell({
  cards,
  isNearBottom,
  onScrollToggle,
  sidebar,
  children,
}: PrepLabShellProps) {
  const conceptCount = cards.filter((card) => card.mode === "Concept").length;
  const questionCount = cards.filter((card) => card.mode === "Question").length;
  const practiceCount = cards.filter((card) => card.mode === "Practice").length;

  const modeFilters = [
    "All",
    ...new Set(cards.map((card) => card.mode)),
  ] as Array<StudyMode | "All">;
  const categoryFilters = ["All", ...new Set(cards.map((card) => card.category))];
  const difficultyFilters = [
    "All",
    ...new Set(cards.map((card) => card.difficulty)),
  ] as DifficultyFilter[];

  return (
    <Box sx={{ px: { xs: 2, md: 3 }, py: { xs: 2, md: 3 }, maxWidth: 1800, mx: "auto" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "300px minmax(0, 1fr)" },
          gap: 3,
          alignItems: "start",
        }}
      >
        <Stack spacing={2.25}>
          <PrepPanel>
            <Typography sx={eyebrowSx}>Prep App</Typography>
            <Typography variant="h4" sx={{ mb: 1.25 }}>
              Pair Programming Prep Lab
            </Typography>
            <Typography color="text.secondary" lineHeight={1.7}>
              Practice JavaScript and TypeScript concepts the way product companies
              probe them in collaborative interviews.
            </Typography>
          </PrepPanel>

          <PrepPanel>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Search
            </Typography>
            <TextField
              fullWidth
              disabled={!sidebar}
              placeholder="Closures, promises, generics..."
              value={sidebar?.search ?? ""}
              onChange={(event) => sidebar?.onSearchChange(event.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </PrepPanel>

          <FilterBlock
            title="Study mode"
            options={modeFilters}
            value={sidebar?.mode ?? "All"}
            disabled={!sidebar}
            onChange={(value) => sidebar?.setMode(value as StudyMode | "All")}
          />
          <FilterBlock
            title="Category"
            options={categoryFilters}
            value={sidebar?.category ?? "All"}
            disabled={!sidebar}
            onChange={(value) => sidebar?.setCategory(value)}
          />
          <FilterBlock
            title="Difficulty"
            options={difficultyFilters}
            value={sidebar?.difficulty ?? "All"}
            disabled={!sidebar}
            onChange={(value) => sidebar?.setDifficulty(value as DifficultyFilter)}
          />

          <PrepPanel>
            <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
              Interview lens
            </Typography>
            <Stack component="ul" spacing={1.2} sx={{ pl: 2.5, my: 0, color: "text.secondary" }}>
              <li>Think aloud before you code.</li>
              <li>State tradeoffs and edge cases early.</li>
              <li>Prefer small safe iterations.</li>
              <li>Narrate tests before implementation.</li>
            </Stack>
          </PrepPanel>
        </Stack>

        <Stack spacing={2.25}>
          <PrepPanel sx={{ p: { xs: 2.5, md: 3 }, overflow: "hidden" }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", xl: "minmax(0, 1fr) 300px" },
                gap: 2.5,
                alignItems: "start",
              }}
            >
              <Box>
                <Typography sx={eyebrowSx}>Targeted for 5 YOE</Typography>
                <Typography
                  variant="h3"
                  sx={{
                    maxWidth: 820,
                    mb: 1.25,
                    fontSize: { xs: "2.4rem", md: "3rem", xl: "3.35rem" },
                    lineHeight: 1.08,
                  }}
                >
                  Learn the concept, solve the question, then practice the pairing flow.
                </Typography>
                <Typography color="text.secondary" lineHeight={1.8}>
                  The app is organized around the patterns interviewers repeatedly test:
                  runtime behavior, async correctness, type-safety, API design, and clean
                  problem-solving under collaboration.
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: 1.5,
                  alignSelf: "start",
                }}
              >
                <StatCard label="Concepts" value={conceptCount} />
                <StatCard label="Questions" value={questionCount} />
                <StatCard label="Practice" value={practiceCount} />
              </Box>
            </Box>
          </PrepPanel>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
              gap: 2,
            }}
          >
            {[
              ["Warm-up", "Concept first", "Build the mental model before memorizing answers."],
              ["Interview", "Question second", "Review what a strong answer looks like and why it works."],
              ["Pairing", "Practice last", "Simulate follow-ups, tradeoffs, and edge-case thinking."],
            ].map(([eyebrow, title, body]) => (
              <PrepPanel key={title} sx={{ backgroundColor: "sand.light" }}>
                <Typography sx={eyebrowSx}>{eyebrow}</Typography>
                <Typography variant="h6" sx={{ mb: 0.75 }}>
                  {title}
                </Typography>
                <Typography color="text.secondary" lineHeight={1.7}>
                  {body}
                </Typography>
              </PrepPanel>
            ))}
          </Box>

          {children}
        </Stack>
      </Box>

      <Fab
        color={isNearBottom ? "secondary" : "primary"}
        aria-label={isNearBottom ? "Scroll to top" : "Scroll to bottom"}
        onClick={onScrollToggle}
        sx={{
          position: "fixed",
          right: { xs: 16, md: 24 },
          bottom: { xs: 16, md: 24 },
          boxShadow: "0 20px 38px rgba(72, 31, 18, 0.22)",
        }}
      >
        {isNearBottom ? (
          <KeyboardDoubleArrowUpRoundedIcon />
        ) : (
          <KeyboardDoubleArrowDownRoundedIcon />
        )}
      </Fab>
    </Box>
  );
}

export function PrepPanel({
  children,
  sx,
}: {
  children: React.ReactNode;
  sx?: Record<string, unknown>;
}) {
  return <Paper sx={{ p: 2.5, borderRadius: "32px", ...sx }}>{children}</Paper>;
}

function FilterBlock({
  title,
  options,
  value,
  disabled,
  onChange,
}: {
  title: string;
  options: string[];
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <PrepPanel>
      <Typography variant="subtitle2" sx={{ mb: 1.25 }}>
        {title}
      </Typography>
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
        {options.map((option) => (
          <Chip
            key={option}
            label={option}
            clickable={!disabled}
            color={option === value ? "primary" : "default"}
            onClick={() => !disabled && onChange(option)}
            sx={{
              borderRadius: 999,
              px: 0.4,
              opacity: disabled ? 0.72 : 1,
            }}
          />
        ))}
      </Stack>
    </PrepPanel>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Paper
      sx={{
        p: 2,
        borderRadius: "28px",
        textAlign: "center",
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(255, 243, 228, 0.86))",
        minHeight: 132,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Typography variant="h4" color="secondary.main">
        {value}
      </Typography>
      <Typography color="text.secondary">{label}</Typography>
    </Paper>
  );
}

export const eyebrowSx = {
  fontFamily: "var(--font-ibm-plex-mono), monospace",
  fontSize: 13,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "primary.dark",
  mb: 1,
} as const;
