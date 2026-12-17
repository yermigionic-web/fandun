"use client";

import { BirthdayCafeCard } from "@/components/birthday/BirthdayCafeCard";
import { CoverStoryCard } from "@/components/editorial/CoverStoryCard";
import { FavoriteSpotlight } from "@/components/favorite/FavoriteSpotlight";
import { FanboardPostCard } from "@/components/fanboard/FanboardPostCard";
import { HunterCard } from "@/components/hunter/HunterCard";
import { PhotocardFace } from "@/components/photocards/PhotocardFace";
import { ButtonLink } from "@/components/ui/Button";
import { birthdayCafeEvents } from "@/data/birthdayCafeEvents";
import { coverStories } from "@/data/coverStories";
import { fanboardPosts } from "@/data/fanboardPosts";
import { photocards } from "@/data/photocards";
import { trendingTagQueue, trendingTags } from "@/data/trendingTags";
import { useBinderIds } from "@/lib/useBinder";
import { useFavoriteHunter } from "@/lib/useFavoriteHunter";
import type { HunterId } from "@/types";

function tagsForHunter(id: HunterId) {
  const labels = new Set<string>();
  trendingTags.forEach((tag) => {
    if (tag.id.startsWith(`${id}-`)) labels.add(tag.label);
  });
  trendingTagQueue.forEach((tag) => {
    if (tag.hunterId === id) labels.add(tag.label);
  });
  return labels;
}

export function FavoriteHunterSpotlight() {
  const hunter = useFavoriteHunter();
  if (!hunter) return null;
  return (
    <FavoriteSpotlight>
      <div className="max-w-md">
        <HunterCard hunter={hunter} variant="profile" />
      </div>
    </FavoriteSpotlight>
  );
}

export function FavoriteCoverSpotlight() {
  const hunter = useFavoriteHunter();
  if (!hunter) return null;
  const index = coverStories.findIndex((story) => story.id === hunter.id);
  const story = index >= 0 ? coverStories[index] : undefined;
  if (!story) return null;
  return (
    <FavoriteSpotlight>
      <div className="max-w-xl">
        <CoverStoryCard story={story} index={index} />
      </div>
    </FavoriteSpotlight>
  );
}

export function FavoriteBirthdaySpotlight() {
  const hunter = useFavoriteHunter();
  if (!hunter) return null;
  const events = birthdayCafeEvents.filter((event) => event.hunterId === hunter.id);
  if (events.length === 0) return null;
  return (
    <FavoriteSpotlight>
      <div className="grid gap-4 md:grid-cols-2">
        {events.map((event) => (
          <BirthdayCafeCard key={event.id} event={event} />
        ))}
      </div>
    </FavoriteSpotlight>
  );
}

export function FavoriteBinderSpotlight() {
  const hunter = useFavoriteHunter();
  const ownedIds = useBinderIds();
  if (!hunter) return null;
  const owned = new Set(ownedIds);
  const cards = photocards.filter((card) => card.hunterId === hunter.id && owned.has(card.id));

  return (
    <FavoriteSpotlight>
      {cards.length === 0 ? (
        <div className="rounded-[22px] bg-white/70 px-4 py-5">
          <p className="text-sm leading-relaxed">아직 수집한 최애 포카가 없어요! 포토 팩을 열어보세요</p>
          <ButtonLink href="/pack" variant="solid" className="mt-4">
            포토 팩 열기
          </ButtonLink>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {cards.map((card) => (
            <PhotocardFace key={card.id} card={card} hunter={hunter} />
          ))}
        </div>
      )}
    </FavoriteSpotlight>
  );
}

export function FavoriteFanboardSpotlight() {
  const hunter = useFavoriteHunter();
  if (!hunter) return null;
  const labels = tagsForHunter(hunter.id);
  const posts = fanboardPosts.filter((post) => post.hunterId === hunter.id || post.tags.some((tag) => labels.has(tag)));
  if (posts.length === 0) return null;
  return (
    <FavoriteSpotlight>
      <div className="space-y-4">
        {posts.map((post) => (
          <FanboardPostCard key={post.id} post={post} />
        ))}
      </div>
    </FavoriteSpotlight>
  );
}
