"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import MenuBookRoundedIcon from "@mui/icons-material/MenuBookRounded";
import { Alert, Box, Button, Chip, Divider, Paper, Skeleton, Stack, Typography } from "@mui/material";
import { fetchPrepCard, fetchPrepContent } from "@/features/prep-lab/prep-lab.api";
import { InlineRichText } from "@/features/prep-lab/prep-lab-rich-text";
import { PrepLabShell, PrepPanel, eyebrowSx } from "@/features/prep-lab/prep-lab-shell";

export function PrepLabCardPage({ cardId }: { cardId: string }) {
  const [isNearBottom, setIsNearBottom] = useState(false);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const cardsQuery = useQuery({
    queryKey: ["prep-content"],
    queryFn: fetchPrepContent,
  });

  const cardQuery = useQuery({
    queryKey: ["prep-card", cardId],
    queryFn: () => fetchPrepCard(cardId),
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

  useEffect(() => {
    if (!cardQuery.data || !contentRef.current) {
      return;
    }

    const timer = window.setTimeout(() => {
      contentRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [cardQuery.data]);

  const handleScrollToggle = () => {
    window.scrollTo({
      top: isNearBottom ? 0 : document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <PrepLabShell cards={cards} isNearBottom={isNearBottom} onScrollToggle={handleScrollToggle}>
      <Box>
        <Typography sx={eyebrowSx}>Card route</Typography>
        <Typography variant="h5" sx={{ mb: 0.75 }}>
          Deep dive
        </Typography>
        <Typography color="text.secondary">
          Open one card at a time to study the full explanation, interview framing, and follow-up prompts.
        </Typography>
      </Box>

      {cardQuery.isError ? (
        <Alert severity="error">{(cardQuery.error as Error).message}</Alert>
      ) : null}

      {cardQuery.isPending ? <CardDetailSkeleton /> : null}

      {cardQuery.data ? (
        <Paper
          ref={contentRef}
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: "32px",
            scrollMarginTop: { xs: "16px", md: "24px" },
          }}
        >
          <Stack spacing={2.5}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", md: "center" }}
              gap={2}
            >
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                <Chip label={cardQuery.data.mode} color="primary" />
                <Chip label={cardQuery.data.category} color="secondary" variant="outlined" />
                <Chip label={cardQuery.data.difficulty} variant="outlined" />
              </Stack>
              <Button
                component={Link}
                href="/en/home"
                startIcon={<ArrowBackRoundedIcon />}
                variant="outlined"
                color="primary"
              >
                Back to all cards
              </Button>
              <Button component={Link} href="/en/write" variant="contained" color="primary">
                Write code
              </Button>
            </Stack>

            <Box>
              <Typography sx={eyebrowSx}>Study card</Typography>
              <Typography variant="h4" sx={{ mb: 1 }}>
                <InlineRichText text={cardQuery.data.title} />
              </Typography>
              <Typography color="text.secondary" lineHeight={1.85}>
                <InlineRichText text={cardQuery.data.summary} />
              </Typography>
            </Box>

            <Divider />

            <SectionBlock title="Why it matters">
              <Typography color="text.secondary" lineHeight={1.85}>
                <InlineRichText text={cardQuery.data.whyItMatters} />
              </Typography>
            </SectionBlock>

            <SectionBlock title="Fundamentals">
              <BulletList items={cardQuery.data.fundamentals} />
            </SectionBlock>

            <SectionBlock title="Interview question">
              <Paper
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: "24px",
                  bgcolor: "rgba(255,255,255,0.55)",
                  borderColor: "rgba(67, 47, 30, 0.12)",
                }}
              >
                <Stack direction="row" spacing={1.25} alignItems="flex-start">
                  <MenuBookRoundedIcon color="primary" sx={{ mt: 0.2 }} />
                  <Typography color="text.secondary" lineHeight={1.8}>
                    <InlineRichText text={cardQuery.data.interviewQuestion} />
                  </Typography>
                </Stack>
              </Paper>
            </SectionBlock>

            <SectionBlock title="Solution / explanation">
              <BulletList items={cardQuery.data.solution} />
            </SectionBlock>

            <SectionBlock title="Pair-programming prompts">
              <BulletList items={cardQuery.data.prompts} />
            </SectionBlock>
          </Stack>
        </Paper>
      ) : null}
    </PrepLabShell>
  );
}

function SectionBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 1.2, fontWeight: 700 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <Stack component="ul" spacing={1.1} sx={{ my: 0, pl: 2.5, color: "text.secondary" }}>
      {items.map((item) => (
        <Typography component="li" key={item} lineHeight={1.85}>
          <InlineRichText text={item} />
        </Typography>
      ))}
    </Stack>
  );
}

function CardDetailSkeleton() {
  return (
    <PrepPanel>
      <Stack spacing={2}>
        <Stack direction="row" spacing={1}>
          <Skeleton variant="rounded" width={90} height={32} />
          <Skeleton variant="rounded" width={140} height={32} />
          <Skeleton variant="rounded" width={90} height={32} />
        </Stack>
        <Skeleton variant="text" width="60%" height={48} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="86%" />
        <Skeleton variant="rectangular" height={1} />
        <Skeleton variant="text" width={140} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="94%" />
        <Skeleton variant="text" width={160} />
        <Skeleton variant="text" width="100%" />
        <Skeleton variant="text" width="92%" />
      </Stack>
    </PrepPanel>
  );
}
