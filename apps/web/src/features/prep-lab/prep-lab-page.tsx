"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { Alert, Box, Button, Chip, IconButton, Paper, Skeleton, Stack, Tooltip, Typography } from "@mui/material";
import { fetchPrepContent } from "@/features/prep-lab/prep-lab.api";
import { InlineRichText } from "@/features/prep-lab/prep-lab-rich-text";
import { PrepLabShell, PrepPanel, eyebrowSx } from "@/features/prep-lab/prep-lab-shell";
import { getNextVisibleCount, matchesStudyCard } from "@/features/prep-lab/prep-lab.utils";
import type { StudyCard, StudyMode } from "@/types/prep";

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

  const handleScrollToggle = () => {
    window.scrollTo({
      top: isNearBottom ? 0 : document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <PrepLabShell
      cards={cards}
      isNearBottom={isNearBottom}
      onScrollToggle={handleScrollToggle}
      sidebar={{
        search,
        onSearchChange: setSearch,
        mode,
        setMode,
        category,
        setCategory,
        difficulty,
        setDifficulty,
      }}
    >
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
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25} alignItems={{ xs: "flex-start", sm: "center" }}>
          <Typography color="text.secondary">
            {filteredCards.length} result{filteredCards.length === 1 ? "" : "s"}
          </Typography>
          <Button component={Link} href="/en/write" variant="outlined" color="primary">
            Open code workspace
          </Button>
        </Stack>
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
              <StudyCardPreview key={card.id} card={card} index={index} />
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
    </PrepLabShell>
  );
}

function StudyCardPreview({ card, index }: { card: StudyCard; index: number }) {
  return (
    <Paper
      sx={{
        p: 2.5,
        borderRadius: "32px",
        display: "flex",
        flexDirection: "column",
        gap: 1.8,
        position: "relative",
        minHeight: 280,
        opacity: 0,
        animation: "prepCardReveal 420ms ease forwards",
        animationDelay: `${index * 55}ms`,
      }}
    >
      <Box sx={{ position: "absolute", right: 18, top: 18 }}>
        <Tooltip title="Read more">
          <IconButton
            component={Link}
            href={`/en/cards/${card.id}`}
            color="primary"
            sx={{
              bgcolor: "rgba(223, 91, 53, 0.12)",
              "&:hover": { bgcolor: "rgba(223, 91, 53, 0.2)" },
            }}
          >
            <ArrowOutwardRoundedIcon />
          </IconButton>
        </Tooltip>
      </Box>

      <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ pr: 7 }}>
        <Chip label={card.mode} color="primary" size="small" />
        <Chip label={card.category} color="secondary" size="small" variant="outlined" />
        <Chip label={card.difficulty} size="small" variant="outlined" />
      </Stack>

      <Box sx={{ pr: 6 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          <InlineRichText text={card.title} />
        </Typography>
        <Typography color="text.secondary" lineHeight={1.8}>
          <InlineRichText text={card.summary} />
        </Typography>
      </Box>

      <Box
        sx={{
          mt: "auto",
          pt: 2,
          borderTop: "1px solid rgba(67, 47, 30, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="subtitle2" sx={{ mb: 0.4 }}>
            Why it matters
          </Typography>
          <Typography
            color="text.secondary"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            <InlineRichText text={card.whyItMatters} />
          </Typography>
        </Box>
        <Typography
          component={Link}
          href={`/en/cards/${card.id}`}
          color="primary.main"
          sx={{ fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }}
        >
          Read more
        </Typography>
      </Box>
    </Paper>
  );
}

function SkeletonCard() {
  return (
    <Paper sx={{ p: 2.5, borderRadius: "32px", minHeight: 280 }}>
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
      </Stack>
    </Paper>
  );
}
