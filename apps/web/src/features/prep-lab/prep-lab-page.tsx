"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import KeyboardDoubleArrowDownRoundedIcon from "@mui/icons-material/KeyboardDoubleArrowDownRounded";
import KeyboardDoubleArrowUpRoundedIcon from "@mui/icons-material/KeyboardDoubleArrowUpRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import {
  Alert,
  Box,
  Chip,
  Fab,
  InputAdornment,
  Paper,
  Skeleton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { StudyCard, StudyMode } from "@/types/prep";
import { fetchPrepContent } from "@/features/prep-lab/prep-lab.api";
import {
  getNextVisibleCount,
  matchesStudyCard,
} from "@/features/prep-lab/prep-lab.utils";

const INITIAL_BATCH = 6;
const BATCH_SIZE = 6;
const SKELETON_COUNT = 6;
const MIN_SKELETON_MS = 500;

type DifficultyFilter = "All" | StudyCard["difficulty"];

export function PrepLabPage() {
  const [mode, setMode] = useState<StudyMode | "All">("All");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_BATCH);
  const [minimumSkeletonElapsed, setMinimumSkeletonElapsed] = useState(false);
  const [isNearBottom, setIsNearBottom] = useState(false);

  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const contentQuery = useQuery({
    queryKey: ["prep-content"],
    queryFn: fetchPrepContent,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMinimumSkeletonElapsed(true);
    }, MIN_SKELETON_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const cards = useMemo(() => contentQuery.data?.cards ?? [], [contentQuery.data]);
  const modeFilters = useMemo(
    () => ["All", ...new Set(cards.map((card) => card.mode))] as Array<
      StudyMode | "All"
    >,
    [cards]
  );
  const categoryFilters = useMemo(
    () => ["All", ...new Set(cards.map((card) => card.category))],
    [cards]
  );
  const difficultyFilters = useMemo(
    () => ["All", ...new Set(cards.map((card) => card.difficulty))] as DifficultyFilter[],
    [cards]
  );

  const filteredCards = useMemo(
    () =>
      cards.filter(
        (card) =>
          (mode === "All" || card.mode === mode) &&
          (category === "All" || card.category === category) &&
          (difficulty === "All" || card.difficulty === difficulty) &&
          matchesStudyCard(card, search)
      ),
    [cards, mode, category, difficulty, search]
  );

  const visibleCards = filteredCards.slice(0, visibleCount);
  const showSkeletons = contentQuery.isPending || !minimumSkeletonElapsed;

  useEffect(() => {
    setVisibleCount(Math.min(INITIAL_BATCH, filteredCards.length));
  }, [filteredCards.length, mode, category, difficulty, search]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || showSkeletons) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleCount((current) =>
              getNextVisibleCount(current, BATCH_SIZE, filteredCards.length)
            );
          }
        });
      },
      {
        rootMargin: "320px 0px",
        threshold: 0.01,
      }
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [filteredCards.length, showSkeletons]);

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

  const conceptCount = cards.filter((card) => card.mode === "Concept").length;
  const questionCount = cards.filter((card) => card.mode === "Question").length;
  const practiceCount = cards.filter((card) => card.mode === "Practice").length;

  const handleScrollToggle = () => {
    window.scrollTo({
      top: isNearBottom ? 0 : document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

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
            <Typography
              sx={{
                fontFamily: "var(--font-ibm-plex-mono), monospace",
                fontSize: 13,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "primary.dark",
                mb: 1,
              }}
            >
              Prep App
            </Typography>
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
              placeholder="Closures, promises, generics..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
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
            value={mode}
            onChange={(value) => setMode(value as StudyMode | "All")}
          />
          <FilterBlock
            title="Category"
            options={categoryFilters}
            value={category}
            onChange={(value) => setCategory(value)}
          />
          <FilterBlock
            title="Difficulty"
            options={difficultyFilters}
            value={difficulty}
            onChange={(value) => setDifficulty(value as DifficultyFilter)}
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
                <Typography
                  sx={{
                    fontFamily: "var(--font-ibm-plex-mono), monospace",
                    fontSize: 13,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "primary.dark",
                    mb: 1,
                  }}
                >
                  Targeted for 5 YOE
                </Typography>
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

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", md: "flex-end" },
              gap: 1.5,
              flexDirection: { xs: "column", md: "row" },
            }}
          >
            <Box>
              <Typography sx={eyebrowSx}>Curated content</Typography>
              <Typography variant="h5">
                {mode === "All" ? "All learning cards" : `${mode} cards`}
              </Typography>
            </Box>
            <Typography color="text.secondary">
              {filteredCards.length} result{filteredCards.length === 1 ? "" : "s"}
            </Typography>
          </Box>

          {contentQuery.isError ? (
            <Alert severity="error">{(contentQuery.error as Error).message}</Alert>
          ) : null}

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
              },
              gap: 2.25,
            }}
          >
            {showSkeletons
              ? Array.from({ length: SKELETON_COUNT }).map((_, index) => (
                  <SkeletonCard key={index} />
                ))
              : visibleCards.map((card, index) => (
                  <StudyCardView key={card.id} card={card} index={index} />
                ))}
          </Box>

          {!showSkeletons && filteredCards.length === 0 ? (
            <PrepPanel sx={{ textAlign: "center" }}>
              <Typography sx={eyebrowSx}>No matches</Typography>
              <Typography variant="h6" sx={{ mb: 0.75 }}>
                Try widening the filters.
              </Typography>
              <Typography color="text.secondary">
                Search by concept name, category, or remove one of the active chips.
              </Typography>
            </PrepPanel>
          ) : null}

          <Box ref={sentinelRef} sx={{ height: 1, visibility: "hidden" }} />
        </Stack>
      </Box>

      <Fab
        color={isNearBottom ? "secondary" : "primary"}
        aria-label={isNearBottom ? "Scroll to top" : "Scroll to bottom"}
        onClick={handleScrollToggle}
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

function PrepPanel({
  children,
  sx,
}: {
  children: React.ReactNode;
  sx?: Record<string, unknown>;
}) {
  return (
    <Paper sx={{ p: 2.5, borderRadius: "32px", ...sx }}>
      {children}
    </Paper>
  );
}

function FilterBlock({
  title,
  options,
  value,
  onChange,
}: {
  title: string;
  options: string[];
  value: string;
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
            clickable
            color={option === value ? "primary" : "default"}
            onClick={() => onChange(option)}
            sx={{
              borderRadius: 999,
              px: 0.4,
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

function StudyCardView({ card, index }: { card: StudyCard; index: number }) {
  return (
    <Paper
      sx={{
        p: 2.5,
        borderRadius: "32px",
        display: "flex",
        flexDirection: "column",
        gap: 2,
        opacity: 0,
        animation: `prepCardReveal 420ms ease forwards`,
        animationDelay: `${index * 55}ms`,
      }}
    >
      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
        <Chip label={card.mode} color="primary" size="small" />
        <Chip label={card.category} color="secondary" size="small" variant="outlined" />
        <Chip label={card.difficulty} size="small" variant="outlined" />
      </Stack>

      <Box>
        <Typography variant="h6" sx={{ mb: 0.75 }}>
          {card.title}
        </Typography>
        <Typography color="text.secondary" lineHeight={1.75}>
          {card.summary}
        </Typography>
      </Box>

      <DetailSection title="Why it matters">
        <Typography color="text.secondary" lineHeight={1.75}>
          {card.whyItMatters}
        </Typography>
      </DetailSection>

      <DetailSection title="Fundamentals">
        <BulletList items={card.fundamentals} />
      </DetailSection>

      <DetailSection title="Interview question">
        <Typography color="text.secondary" lineHeight={1.75}>
          {card.interviewQuestion}
        </Typography>
      </DetailSection>

      <DetailSection title="Solution / explanation">
        <BulletList items={card.solution} />
      </DetailSection>

      <DetailSection title="Pair-programming prompts">
        <BulletList items={card.prompts} />
      </DetailSection>
    </Paper>
  );
}

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ borderTop: "1px solid rgba(67, 47, 30, 0.08)", pt: 2 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <Stack component="ul" spacing={1} sx={{ my: 0, pl: 2.5, color: "text.secondary" }}>
      {items.map((item) => (
        <Typography component="li" key={item} lineHeight={1.75}>
          {item}
        </Typography>
      ))}
    </Stack>
  );
}

function SkeletonCard() {
  return (
    <Paper sx={{ p: 2.5, borderRadius: "32px" }}>
      <Stack spacing={1.5}>
        <Stack direction="row" spacing={1}>
          <Skeleton variant="rounded" width={80} height={28} />
          <Skeleton variant="rounded" width={120} height={28} />
          <Skeleton variant="rounded" width={90} height={28} />
        </Stack>
        <Skeleton variant="text" width="72%" height={40} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="86%" />
        <Box sx={{ pt: 1.25, borderTop: "1px solid rgba(67, 47, 30, 0.08)" }}>
          <Skeleton variant="text" width={120} />
          <Skeleton variant="text" width="100%" />
          <Skeleton variant="text" width="88%" />
        </Box>
        <Box sx={{ pt: 1.25, borderTop: "1px solid rgba(67, 47, 30, 0.08)" }}>
          <Skeleton variant="text" width={140} />
          <Skeleton variant="text" width="100%" />
          <Skeleton variant="text" width="94%" />
          <Skeleton variant="text" width="80%" />
        </Box>
      </Stack>
    </Paper>
  );
}

const eyebrowSx = {
  fontFamily: "var(--font-ibm-plex-mono), monospace",
  fontSize: 13,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "primary.dark",
  mb: 1,
} as const;
