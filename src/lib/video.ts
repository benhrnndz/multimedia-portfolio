export type VideoFormat = "long-form" | "short-form";

/**
 * Extracts an 11-character YouTube video ID from any standard YouTube URL
 * (watch, youtu.be, shorts, embed) or returns the input if it is already an ID.
 */
export function extractYouTubeId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;

  // Already a raw 11-character YouTube ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const watchId = url.searchParams.get("v");
      if (watchId && /^[a-zA-Z0-9_-]{11}$/.test(watchId)) {
        return watchId;
      }

      const segments = url.pathname.split("/").filter(Boolean);
      if (
        (segments[0] === "shorts" || segments[0] === "embed" || segments[0] === "live") &&
        segments[1] &&
        /^[a-zA-Z0-9_-]{11}$/.test(segments[1])
      ) {
        return segments[1];
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Builds a clean, privacy-enhanced YouTube embed URL.
 */
export function getYouTubeEmbedUrl(urlOrId: string, autoplay = true): string | null {
  const id = extractYouTubeId(urlOrId);
  if (!id) return null;

  const params = new URLSearchParams({
    autoplay: autoplay ? "1" : "0",
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });

  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

/**
 * Returns the custom thumbnail if provided, otherwise falls back to YouTube's
 * high-resolution thumbnail automatically.
 */
export function getVideoThumbnail(youtubeUrl: string, customThumbnail?: string): string {
  if (customThumbnail) return customThumbnail;
  const id = extractYouTubeId(youtubeUrl);
  if (id) {
    return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  }
  return "";
}
