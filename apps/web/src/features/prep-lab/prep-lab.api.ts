import type { PrepContentResponse } from "@/types/prep";

export async function fetchPrepContent(): Promise<PrepContentResponse> {
  const response = await fetch("/api/prep-content");

  if (!response.ok) {
    throw new Error("Failed to load prep content.");
  }

  return response.json() as Promise<PrepContentResponse>;
}
