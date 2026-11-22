export type VideoFormat = "long-form" | "short-form";

/**
 * Extracts an 11-character YouTube video ID from any standard YouTube URL
 * (watch, youtu.be, shorts, embed) or returns the input if it is already an ID.
 */
export function extractYouTubeId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed) return null;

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
 * Extracts a Google Drive file ID from standard share or preview URLs.
 */
export function extractGoogleDriveId(urlString: string): string | null {
  const trimmed = urlString.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    const host = url.hostname.replace(/^www\./, "");
    if (host !== "drive.google.com") return null;

    const fileMatch = url.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (fileMatch?.[1]) return fileMatch[1];

    const idParam = url.searchParams.get("id");
    if (idParam && /^[a-zA-Z0-9_-]+$/.test(idParam)) return idParam;
  } catch {
    return null;
  }

  return null;
}

/**
 * Builds an embeddable player URL for YouTube or Google Drive links.
 */
export function getVideoEmbedUrl(urlOrId: string, autoplay = true): string | null {
  const driveId = extractGoogleDriveId(urlOrId);
  if (driveId) {
    return `https://drive.google.com/file/d/${driveId}/preview`;
  }

  const ytId = extractYouTubeId(urlOrId);
  if (ytId) {
    const params = new URLSearchParams({
      autoplay: autoplay ? "1" : "0",
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
    });
    return `https://www.youtube-nocookie.com/embed/${ytId}?${params.toString()}`;
  }

  return null;
}

/**
 * Returns the custom thumbnail if provided, otherwise resolves a thumbnail
 * automatically from Google Drive or YouTube.
 */
export function getVideoThumbnail(videoUrl: string, customThumbnail?: string): string {
  if (customThumbnail) return customThumbnail;

  const driveId = extractGoogleDriveId(videoUrl);
  if (driveId) {
    return `https://lh3.googleusercontent.com/d/${driveId}=w1200`;
  }

  const ytId = extractYouTubeId(videoUrl);
  if (ytId) {
    return `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
  }

  return "";
}

/**
 * Returns a human-readable platform name for the video link.
 */
export function getVideoSourceLabel(videoUrl: string): string {
  if (extractGoogleDriveId(videoUrl)) return "Google Drive";
  return "YouTube";
}
