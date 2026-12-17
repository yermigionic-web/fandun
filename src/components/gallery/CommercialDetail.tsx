"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Modal } from "@/components/ui/Modal";
import { commercialCampaigns, type CommercialComment, type CommercialThemeId } from "@/data/commercialData";
import { getHunter } from "@/data/hunters";
import { cn } from "@/lib/cn";
import type { GalleryItem, HunterId } from "@/types";

type LiveComment = CommercialComment & { liked: boolean; recency: number };

type ThreadMap = Record<HunterId, LiveComment[]>;

function seedThreads(): ThreadMap {
  const threads = {} as ThreadMap;
  commercialCampaigns.forEach((campaign) => {
    threads[campaign.hunterId] = campaign.comments.map((comment) => ({
      ...comment,
      liked: false,
      recency: -comment.minutesAgo,
    }));
  });
  return threads;
}

export function CommercialDetail({
  items,
  activeId,
  onClose,
}: {
  items: GalleryItem[];
  activeId: string | null;
  onClose: () => void;
}) {
  const [threads, setThreads] = useState<ThreadMap>(seedThreads);
  const [sort, setSort] = useState<"latest" | "popular">("latest");
  const [nickname, setNickname] = useState("");
  const [draft, setDraft] = useState("");
  const [formNote, setFormNote] = useState("");
  const item = items.find((entry) => entry.id === activeId);
  const hunter = item ? getHunter(item.hunterId) : undefined;

  useEffect(() => {
    setFormNote("");
  }, [activeId]);

  const comments = useMemo(() => {
    if (!hunter) return [];
    const list = threads[hunter.id] ?? [];
    const next = [...list];
    next.sort((a, b) => (sort === "popular" ? b.likes - a.likes || b.recency - a.recency : b.recency - a.recency));
    return next;
  }, [hunter, sort, threads]);

  const toggleLike = (hunterId: HunterId, commentId: string) => {
    setThreads((current) => ({
      ...current,
      [hunterId]: current[hunterId].map((comment) => {
        if (comment.id !== commentId) return comment;
        const liked = !comment.liked;
        return { ...comment, liked, likes: comment.likes + (liked ? 1 : -1) };
      }),
    }));
  };

  const addComment = (hunterId: HunterId) => {
    const name = nickname.trim();
    const body = draft.trim();
    if (!name || !body) {
      setFormNote("닉네임과 댓글을 적어 주세요.");
      return;
    }
    const next: LiveComment = {
      id: `user-${Date.now()}`,
      nickname: name,
      timeLabel: "방금",
      minutesAgo: 0,
      likes: 0,
      liked: false,
      body,
      recency: Date.now(),
    };
    setThreads((current) => ({ ...current, [hunterId]: [next, ...current[hunterId]] }));
    setDraft("");
    setFormNote("");
  };

  return (
    <Modal open={Boolean(item && hunter)} title={item?.title || "COMMERCIAL HUNTERS"} onClose={onClose}>
      {item && hunter ? (
        <article className="surface space-y-6 p-4 sm:p-6">
          <MediaFrame
            src={item.src}
            alt={item.title}
            monogram={hunter.monogram}
            tone={hunter.theme}
            eager
            className="mx-auto aspect-[3/4] max-h-[68vh] w-full max-w-md rounded-[22px]"
          />
          <header className="space-y-3">
            <h2 className="font-editorial text-xl italic leading-snug sm:text-2xl">{commercialTitle(hunter.id)}</h2>
            <span className="inline-flex min-h-8 items-center rounded-full bg-white px-3 text-[11px] font-semibold tracking-[0.16em] text-ink shadow-card">
              {commercialTag(hunter.id)}
            </span>
          </header>
          <BrandMockup hunterId={hunter.id} />
          <section className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h3 className="font-display text-xs font-semibold tracking-[0.22em] text-muted">FANDUN LIVE REACTIONS</h3>
              <div className="flex rounded-full bg-white/70 p-1">
                <SortButton active={sort === "popular"} onClick={() => setSort("popular")}>
                  인기순
                </SortButton>
                <SortButton active={sort === "latest"} onClick={() => setSort("latest")}>
                  최신순
                </SortButton>
              </div>
            </div>
            <ul className="space-y-3">
              {comments.map((comment) => (
                <li key={comment.id} className="rounded-[22px] bg-white/75 px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold">{comment.nickname}</p>
                    <time className="shrink-0 text-xs text-muted">{comment.timeLabel}</time>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed">{comment.body}</p>
                  <button
                    type="button"
                    aria-pressed={comment.liked}
                    aria-label={`${comment.liked ? "좋아요 취소" : "좋아요"} ${comment.likes.toLocaleString("ko-KR")}`}
                    onClick={() => toggleLike(hunter.id, comment.id)}
                    className={cn("mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold", comment.liked && "text-primary")}
                  >
                    <span aria-hidden="true">{comment.liked ? "♥" : "♡"}</span>
                    {comment.likes.toLocaleString("ko-KR")}
                  </button>
                </li>
              ))}
            </ul>
            <form
              className="space-y-3 rounded-[22px] bg-white/75 p-4"
              onSubmit={(event) => {
                event.preventDefault();
                addComment(hunter.id);
              }}
            >
              <label className="block text-sm font-semibold" htmlFor="commercial-nickname">
                닉네임
              </label>
              <input
                id="commercial-nickname"
                value={nickname}
                onChange={(event) => setNickname(event.target.value)}
                maxLength={24}
                placeholder="닉네임"
                className="min-h-11 w-full rounded-2xl border border-line bg-white px-3 text-sm"
              />
              <label className="block text-sm font-semibold" htmlFor="commercial-comment">
                댓글
              </label>
              <textarea
                id="commercial-comment"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={400}
                rows={3}
                placeholder="이 광고에 대한 반응"
                className="w-full resize-y rounded-2xl border border-line bg-white px-3 py-2 text-sm leading-relaxed"
              />
              {formNote ? <p className="text-sm text-muted">{formNote}</p> : null}
              <button type="submit" className="min-h-11 rounded-full bg-ink px-4 text-sm font-semibold text-cream">
                댓글 남기기
              </button>
            </form>
          </section>
          <Link href={`/hunters/${hunter.id}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-4 text-sm font-semibold shadow-card">
            {hunter.nameKo} 프로필
          </Link>
        </article>
      ) : null}
    </Modal>
  );
}

function commercialTitle(hunterId: HunterId) {
  return commercialCampaigns.find((campaign) => campaign.hunterId === hunterId)?.cfTitle ?? "";
}

function commercialTag(hunterId: HunterId) {
  return commercialCampaigns.find((campaign) => campaign.hunterId === hunterId)?.brandTag ?? "";
}

function SortButton({ active, children, onClick }: { active: boolean; children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn("min-h-10 rounded-full px-3 text-sm font-semibold", active ? "bg-white text-ink shadow-card" : "text-muted")}
    >
      {children}
    </button>
  );
}

function BrandMockup({ hunterId }: { hunterId: HunterId }) {
  const campaign = commercialCampaigns.find((entry) => entry.hunterId === hunterId);
  const [toast, setToast] = useState("");
  useEffect(() => {
    setToast("");
  }, [hunterId]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);
  if (!campaign) return null;
  const theme = themes[campaign.mockup.theme];

  return (
    <div className="overflow-hidden rounded-[22px] border border-line shadow-card" style={{ background: theme.page }}>
      <div className="flex items-center gap-2 px-3 py-2.5" style={{ background: theme.chrome, color: theme.chromeText }}>
        <span className="flex gap-1" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full" style={{ background: theme.dot }} />
          <i className="h-2.5 w-2.5 rounded-full" style={{ background: theme.dot, opacity: 0.7 }} />
          <i className="h-2.5 w-2.5 rounded-full" style={{ background: theme.dot, opacity: 0.45 }} />
        </span>
        <p className="min-w-0 flex-1 truncate rounded-full px-3 py-1 text-xs" style={{ background: theme.urlBg, color: theme.urlText }}>
          {campaign.mockup.url}
        </p>
      </div>
      <div
        className="relative px-4 py-6 sm:px-8 sm:py-9"
        style={{ color: theme.text, fontFamily: theme.bodyFont, paddingBottom: campaign.mockup.theme === "government" ? "2.4rem" : undefined }}
      >
        <ThemeDecor themeId={campaign.mockup.theme} />
        <p style={{ fontFamily: theme.headerFont, letterSpacing: theme.headerTracking, fontSize: theme.headerSize }}>{campaign.mockup.header}</p>
        <h3 className="mt-4 max-w-xl text-2xl leading-tight sm:text-3xl" style={{ fontFamily: theme.headlineFont, fontWeight: theme.headlineWeight }}>
          {campaign.mockup.headline}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-[15px]" style={{ color: theme.muted }}>
          {campaign.mockup.subcopy}
        </p>
        <button
          type="button"
          onClick={() => setToast(campaign.mockup.ctaToast)}
          className="relative mt-6 inline-flex min-h-11 max-w-full items-center px-4 text-left text-sm font-semibold"
          style={{ background: theme.buttonBg, color: theme.buttonText, borderRadius: theme.buttonRadius, border: theme.buttonBorder }}
        >
          {campaign.mockup.ctaText}
        </button>
        {toast ? (
          <p role="status" className="relative mt-4 max-w-xl rounded-2xl px-4 py-3 text-sm leading-relaxed" style={{ background: theme.toastBg, color: theme.toastText }}>
            {toast}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function ThemeDecor({ themeId }: { themeId: CommercialThemeId }) {
  if (themeId === "chanel") {
    return <span aria-hidden="true" className="mb-5 block h-px w-16" style={{ background: "#c6a15b" }} />;
  }
  if (themeId === "fitness") {
    return <span aria-hidden="true" className="mb-4 block h-1.5 w-14" style={{ background: "#ff5a1f" }} />;
  }
  if (themeId === "soju") {
    return <span aria-hidden="true" className="absolute right-4 top-4 h-16 w-16 rounded-full" style={{ background: "rgb(125 255 224 / 18%)" }} />;
  }
  if (themeId === "outdoor") {
    return <p className="mb-4 font-mono text-[10px] tracking-[0.18em]" style={{ color: "#c5c8bf" }}>SPEC / IP68 / 72H</p>;
  }
  if (themeId === "insurance") {
    return <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5" style={{ background: "linear-gradient(90deg, #7eb6e8, #ffb07a)" }} />;
  }
  if (themeId === "bargain") {
    return (
      <span className="mb-3 inline-flex rounded-full px-2 py-1 text-[11px] font-bold motion-safe:animate-pulse" style={{ background: "#ffe14a", color: "#1d4ed8" }}>
        ★ 초특가
      </span>
    );
  }
  if (themeId === "government") {
    return (
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-2.5"
        style={{ background: "repeating-linear-gradient(90deg, #111 0 12px, #f5d000 12px 24px)" }}
      />
    );
  }
  if (themeId === "rolex") {
    return <span aria-hidden="true" className="mb-5 block h-px w-24" style={{ background: "linear-gradient(90deg, #d7c08a, transparent)" }} />;
  }
  return (
    <>
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-2" style={{ background: "#1aa4e0" }} />
      <span aria-hidden="true" className="absolute -right-4 -top-6 h-24 w-24 rounded-full" style={{ background: "rgb(26 164 224 / 16%)" }} />
    </>
  );
}

const themes: Record<
  CommercialThemeId,
  {
    page: string;
    chrome: string;
    chromeText: string;
    dot: string;
    urlBg: string;
    urlText: string;
    text: string;
    muted: string;
    bodyFont: string;
    headerFont: string;
    headerSize: string;
    headerTracking: string;
    headlineFont: string;
    headlineWeight: number;
    buttonBg: string;
    buttonText: string;
    buttonRadius: string;
    buttonBorder: string;
    toastBg: string;
    toastText: string;
  }
> = {
  chanel: {
    page: "#0e0e0e",
    chrome: "#161616",
    chromeText: "#c6a15b",
    dot: "#c6a15b",
    urlBg: "#0a0a0a",
    urlText: "#c6a15b",
    text: "#f6f1e7",
    muted: "#b7ab96",
    bodyFont: "var(--font-editorial), serif",
    headerFont: "var(--font-editorial), serif",
    headerSize: "1.35rem",
    headerTracking: "0.42em",
    headlineFont: "var(--font-editorial), serif",
    headlineWeight: 450,
    buttonBg: "transparent",
    buttonText: "#c6a15b",
    buttonRadius: "0",
    buttonBorder: "1px solid #c6a15b",
    toastBg: "#1a1a1a",
    toastText: "#f6f1e7",
  },
  fitness: {
    page: "#141414",
    chrome: "#0d0d0d",
    chromeText: "#ff5a1f",
    dot: "#ff5a1f",
    urlBg: "#1c1c1c",
    urlText: "#f4f4f4",
    text: "#f7f7f7",
    muted: "#c8c8c8",
    bodyFont: "var(--font-display), sans-serif",
    headerFont: "var(--font-display), sans-serif",
    headerSize: "0.95rem",
    headerTracking: "0.16em",
    headlineFont: "var(--font-display), sans-serif",
    headlineWeight: 760,
    buttonBg: "#ff5a1f",
    buttonText: "#141414",
    buttonRadius: "4px",
    buttonBorder: "0",
    toastBg: "#222",
    toastText: "#fff",
  },
  soju: {
    page: "#071426",
    chrome: "#0c1c33",
    chromeText: "#9ef6df",
    dot: "#7dffe0",
    urlBg: "#10243d",
    urlText: "#d7fff4",
    text: "#f3fffb",
    muted: "#b7e7da",
    bodyFont: "var(--font-sans)",
    headerFont: "var(--font-editorial), serif",
    headerSize: "1.2rem",
    headerTracking: "0.08em",
    headlineFont: "var(--font-editorial), serif",
    headlineWeight: 520,
    buttonBg: "#7dffe0",
    buttonText: "#062016",
    buttonRadius: "999px",
    buttonBorder: "0",
    toastBg: "#123048",
    toastText: "#f3fffb",
  },
  outdoor: {
    page: "#24291d",
    chrome: "#1b1f17",
    chromeText: "#d5d8cf",
    dot: "#b8bdb2",
    urlBg: "#2e3426",
    urlText: "#e7e9e2",
    text: "#f3f4ef",
    muted: "#c5c8bf",
    bodyFont: "var(--font-sans)",
    headerFont: "var(--font-display), sans-serif",
    headerSize: "0.78rem",
    headerTracking: "0.18em",
    headlineFont: "var(--font-display), sans-serif",
    headlineWeight: 650,
    buttonBg: "#d9dde2",
    buttonText: "#1c2118",
    buttonRadius: "2px",
    buttonBorder: "0",
    toastBg: "#10140e",
    toastText: "#f3f4ef",
  },
  insurance: {
    page: "linear-gradient(180deg, #f4f9ff 0%, #ffffff 46%, #fff6ee 100%)",
    chrome: "#ffffff",
    chromeText: "#5d7388",
    dot: "#8eb7e0",
    urlBg: "#f3f7fb",
    urlText: "#4d6578",
    text: "#1d3348",
    muted: "#5d7388",
    bodyFont: "var(--font-sans)",
    headerFont: "var(--font-sans)",
    headerSize: "1rem",
    headerTracking: "-0.02em",
    headlineFont: "var(--font-sans)",
    headlineWeight: 720,
    buttonBg: "#2f6fed",
    buttonText: "#ffffff",
    buttonRadius: "12px",
    buttonBorder: "0",
    toastBg: "#fff",
    toastText: "#1d3348",
  },
  bargain: {
    page: "linear-gradient(180deg, #fff4c2 0%, #fff 38%, #e8f1ff 100%)",
    chrome: "#ff7a00",
    chromeText: "#fff",
    dot: "#ffe14a",
    urlBg: "#fff",
    urlText: "#1d4ed8",
    text: "#1a1a1a",
    muted: "#3f3f46",
    bodyFont: "var(--font-sans)",
    headerFont: "var(--font-display), sans-serif",
    headerSize: "1.15rem",
    headerTracking: "0",
    headlineFont: "var(--font-display), sans-serif",
    headlineWeight: 800,
    buttonBg: "#1d4ed8",
    buttonText: "#fff",
    buttonRadius: "999px",
    buttonBorder: "3px solid #ffe14a",
    toastBg: "#fff7d6",
    toastText: "#1a1a1a",
  },
  government: {
    page: "#f7f8fa",
    chrome: "#0b1f44",
    chromeText: "#fff",
    dot: "#f5d000",
    urlBg: "#102a58",
    urlText: "#e8eefc",
    text: "#10233f",
    muted: "#3e516b",
    bodyFont: "var(--font-sans)",
    headerFont: "var(--font-sans)",
    headerSize: "0.95rem",
    headerTracking: "-0.01em",
    headlineFont: "var(--font-sans)",
    headlineWeight: 750,
    buttonBg: "#0b1f44",
    buttonText: "#fff",
    buttonRadius: "4px",
    buttonBorder: "0",
    toastBg: "#fff8d6",
    toastText: "#10233f",
  },
  rolex: {
    page: "linear-gradient(180deg, #06281f 0%, #0b0d0c 48%, #111 100%)",
    chrome: "#071612",
    chromeText: "#d7c08a",
    dot: "#d7c08a",
    urlBg: "#0c0f0e",
    urlText: "#d7c08a",
    text: "#f4efe4",
    muted: "#c9bfa6",
    bodyFont: "var(--font-sans)",
    headerFont: "var(--font-display), sans-serif",
    headerSize: "1.05rem",
    headerTracking: "0.46em",
    headlineFont: "var(--font-display), sans-serif",
    headlineWeight: 500,
    buttonBg: "transparent",
    buttonText: "#f4efe4",
    buttonRadius: "0",
    buttonBorder: "1px solid #d7c08a",
    toastBg: "#10241d",
    toastText: "#f4efe4",
  },
  pocari: {
    page: "#ffffff",
    chrome: "#0b8fd0",
    chromeText: "#fff",
    dot: "#dff6ff",
    urlBg: "#e9f7ff",
    urlText: "#0b6ea3",
    text: "#08324a",
    muted: "#215873",
    bodyFont: "var(--font-sans)",
    headerFont: "var(--font-display), sans-serif",
    headerSize: "1.15rem",
    headerTracking: "0.14em",
    headlineFont: "var(--font-sans)",
    headlineWeight: 750,
    buttonBg: "#0b8fd0",
    buttonText: "#fff",
    buttonRadius: "999px",
    buttonBorder: "0",
    toastBg: "#e7f6ff",
    toastText: "#08324a",
  },
};
