"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { chibiSrc } from "@/data/chibiImages";
import { CHIBI_DIALOGUES, tabKeyFromPath } from "@/data/chibiWidgetData";
import { useFavoriteHunter } from "@/lib/useFavoriteHunter";
import { cn } from "@/lib/cn";

export function FavoriteChibiWidget() {
  const hunter = useFavoriteHunter();
  const pathname = usePathname();
  const [collapsedFor, setCollapsedFor] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const [bubble, setBubble] = useState<{ text: string; phase: "in" | "out" } | null>(null);
  const jellyRef = useRef<HTMLSpanElement>(null);
  const lastClick = useRef<string | null>(null);
  const prevTab = useRef<string | null>(null);
  const prevHunter = useRef<string | null>(null);
  const gen = useRef(0);
  const hideTimer = useRef<number | undefined>(undefined);
  const doneTimer = useRef<number | undefined>(undefined);

  const playJelly = useCallback(() => {
    const el = jellyRef.current;
    if (!el) return;
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "chibi-jelly 0.55s ease";
  }, []);

  const reveal = useCallback(
    (text: string) => {
      const id = ++gen.current;
      window.clearTimeout(hideTimer.current);
      window.clearTimeout(doneTimer.current);
      setBubble({ text, phase: "in" });
      hideTimer.current = window.setTimeout(() => {
        if (gen.current !== id) return;
        setBubble((current) => (current ? { ...current, phase: "out" } : current));
      }, 4500);
      doneTimer.current = window.setTimeout(() => {
        if (gen.current !== id) return;
        setBubble(null);
      }, 4820);
      playJelly();
    },
    [playJelly],
  );

  useEffect(() => {
    return () => {
      window.clearTimeout(hideTimer.current);
      window.clearTimeout(doneTimer.current);
    };
  }, []);

  useEffect(() => {
    setFailed(false);
    lastClick.current = null;
  }, [hunter?.id]);

  useEffect(() => {
    if (!hunter) return;
    const tab = tabKeyFromPath(pathname);
    if (!tab) return;
    const changed = prevTab.current !== tab || prevHunter.current !== hunter.id;
    prevTab.current = tab;
    prevHunter.current = hunter.id;
    if (!changed) return;
    reveal(CHIBI_DIALOGUES[hunter.id].tabLines[tab]);
  }, [hunter, pathname, reveal]);

  if (!hunter) return null;

  const dialogue = CHIBI_DIALOGUES[hunter.id];
  const collapsed = collapsedFor === hunter.id;

  if (collapsed) {
    return (
      <button
        type="button"
        onClick={() => setCollapsedFor(null)}
        aria-label={`${hunter.nameKo} 치비 열기`}
        className="fixed bottom-3 right-3 z-40 grid h-12 w-12 place-items-center rounded-full text-sm font-semibold text-ink shadow-card sm:bottom-5 sm:right-5"
        style={{ background: "var(--theme-primary)" }}
      >
        {hunter.monogram}
      </button>
    );
  }

  const speak = () => {
    const pool = dialogue.clickLines.filter((line) => line !== lastClick.current);
    const next = pool[Math.floor(Math.random() * pool.length)] ?? dialogue.clickLines[0];
    lastClick.current = next;
    reveal(next);
  };

  return (
    <div className="group fixed bottom-3 right-3 z-40 w-[clamp(96px,28vw,110px)] sm:bottom-5 sm:right-5 sm:w-[clamp(105px,9.5vw,155px)]">
      {bubble ? (
        <div
          role="status"
          className={cn(
            "pointer-events-none absolute bottom-full right-0 mb-2 max-w-[240px] rounded-2xl border bg-white/95 px-3.5 py-2.5 text-sm leading-relaxed text-ink shadow-[0_10px_24px_rgba(70,52,44,0.12)] break-keep sm:max-w-[260px]",
            bubble.phase === "out" ? "chibi-bubble-out" : "chibi-bubble-in",
          )}
          style={{ borderColor: "color-mix(in srgb, var(--theme-primary) 48%, white)" }}
        >
          {bubble.text}
          <span
            aria-hidden
            className="absolute -bottom-1.5 right-8 h-3 w-3 rotate-45 border-b border-r bg-white/95"
            style={{ borderColor: "color-mix(in srgb, var(--theme-primary) 48%, white)" }}
          />
        </div>
      ) : null}
      <div className="chibi-float relative">
        <button
          type="button"
          aria-label="치비 접기"
          onClick={() => setCollapsedFor(hunter.id)}
          className="absolute right-0 top-1 z-10 grid h-6 w-6 place-items-center rounded-full bg-white/90 text-xs font-semibold text-ink shadow-sm sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        >
          ×
        </button>
        <button type="button" onClick={speak} aria-label={`${hunter.nameKo}에게 말 걸기`} className="block w-full cursor-pointer select-none">
          <span ref={jellyRef} className="block aspect-square origin-[50%_88%]">
            {failed ? (
              <span
                className="grid h-full w-full place-items-center rounded-full text-lg font-semibold"
                style={{ background: "var(--theme-soft)", color: "var(--theme-secondary)" }}
              >
                {hunter.monogram}
              </span>
            ) : (
              <img
                src={chibiSrc[hunter.id]}
                alt=""
                draggable={false}
                onError={() => setFailed(true)}
                className="chibi-figure h-full w-full object-contain"
              />
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
