import { getItemsByGallery, itemHunterIds } from "@/data/galleryItems";
import type { Gallery, HunterId } from "@/types";

export function getGalleryCoverForFavorite(gallery: Gallery, favoriteId: HunterId | null) {
  const fallback = { src: gallery.cover, hunterId: gallery.coverHunterId };
  if (!favoriteId) return fallback;
  const solo = getItemsByGallery(gallery.id).find((item) => {
    const ids = itemHunterIds(item);
    return ids.length === 1 && ids[0] === favoriteId;
  });
  if (!solo) return fallback;
  return { src: solo.src, hunterId: favoriteId };
}
