import type { StudyCard } from "@/types/prep";

export function matchesStudyCard(card: StudyCard, search: string) {
  if (!search) {
    return true;
  }

  const haystack = [
    card.title,
    card.summary,
    card.category,
    card.whyItMatters,
    card.interviewQuestion,
    ...card.fundamentals,
    ...card.solution,
    ...card.prompts,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(search.toLowerCase());
}

export function getNextVisibleCount(
  current: number,
  batchSize: number,
  total: number
) {
  return Math.min(current + batchSize, total);
}
