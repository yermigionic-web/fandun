"use client";

import { useHunterTheme } from "@/context/ThemeProvider";
import { getHunter } from "@/data/hunters";
import { useMounted } from "@/lib/useMounted";

export function useFavoriteHunter() {
  const mounted = useMounted();
  const { hunterId } = useHunterTheme();
  if (!mounted || !hunterId) return null;
  return getHunter(hunterId) ?? null;
}
