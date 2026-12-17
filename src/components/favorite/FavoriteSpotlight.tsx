"use client";

import { useFavoriteHunter } from "@/lib/useFavoriteHunter";

export function FavoriteSpotlight({ children }: { children: React.ReactNode }) {
  const hunter = useFavoriteHunter();
  if (!hunter) return null;

  return (
    <section
      className="mb-8 rounded-[28px] border p-4 sm:p-5"
      style={{
        background: "color-mix(in srgb, var(--theme-soft) 62%, white)",
        borderColor: "color-mix(in srgb, var(--theme-primary) 46%, white)",
      }}
    >
      <div className="mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-secondary">내 최애! ★</p>
        <p className="text-sm font-semibold">{hunter.nameKo}</p>
      </div>
      {children}
    </section>
  );
}
