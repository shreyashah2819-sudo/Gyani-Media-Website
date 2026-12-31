export const REEL_TYPES = [
  "Social Content",
  "Product Shoot",
  "Studio Production",
  "Traditional Ad",
] as const;

export type ReelType = (typeof REEL_TYPES)[number];

/**
 * Automatically classifies an Instagram reel into a portfolio type
 * based on keywords and hashtags in its caption or title.
 */
export function classifyReelType(text?: string | null): ReelType {
  const s = (text ?? "").toLowerCase();
  if (
    /\b(hoarding|billboard|ooh|outdoor|rickshaw|auto\s*branding|poster|banner|print|newspaper|standee|bus\s*shelter)\b/.test(
      s,
    )
  ) {
    return "Traditional Ad";
  }
  if (
    /\b(product|jewel|jewelry|jewellery|watch|perfume|skincare|cosmetic|unboxing|lookbook|catalog|apparel|shoe|sneaker|packaging)\b/.test(
      s,
    )
  ) {
    return "Product Shoot";
  }
  if (
    /\b(bts|behind\s*the\s*scenes|studio|camera|lighting|editing|edit|color\s*grade|commercial|tvc|podcast|interview|cinemat|drone|production)\b/.test(
      s,
    )
  ) {
    return "Studio Production";
  }
  return "Social Content";
}

export type VideoKind = "direct" | "instagram" | "youtube" | "none";

export interface ParsedVideo {
  kind: VideoKind;
  src: string;
  embedUrl: string | null;
}

/**
 * Detects whether a URL is a direct video file (mp4/webm/mov),
 * an Instagram Reel/Post, or a YouTube Short/Video.
 */
export function parseVideoUrl(rawUrl?: string | null): ParsedVideo {
  const src = (rawUrl ?? "").trim();
  if (!src) return { kind: "none", src: "", embedUrl: null };

  // Instagram Reel / Post / TV
  const igMatch = src.match(
    /instagram\.com\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i,
  );
  if (igMatch?.[1]) {
    const type = src.toLowerCase().includes("/p/") ? "p" : "reel";
    return {
      kind: "instagram",
      src,
      embedUrl: `https://www.instagram.com/${type}/${igMatch[1]}/embed/captioned/`,
    };
  }

  // YouTube Shorts / Watch / youtu.be
  const ytShort = src.match(/youtube\.com\/shorts\/([A-Za-z0-9_-]{6,})/i);
  const ytWatch = src.match(/[?&]v=([A-Za-z0-9_-]{6,})/i);
  const ytShare = src.match(/youtu\.be\/([A-Za-z0-9_-]{6,})/i);
  const ytId = ytShort?.[1] || ytWatch?.[1] || ytShare?.[1];
  if (ytId) {
    return {
      kind: "youtube",
      src,
      embedUrl: `https://www.youtube.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}&playsinline=1&rel=0`,
    };
  }

  // Direct video files (mp4, webm, mov, ogg, m4v) or blob/data URLs
  if (
    /\.(mp4|webm|mov|ogg|m4v)(\?.*)?$/i.test(src) ||
    src.startsWith("data:video/") ||
    src.startsWith("blob:")
  ) {
    return { kind: "direct", src, embedUrl: src };
  }

  // Fallback: treat http(s) URLs that look like storage media as direct
  if (/^https?:\/\//i.test(src) && /\/storage\/v1\/object\//i.test(src)) {
    return { kind: "direct", src, embedUrl: src };
  }

  return { kind: "none", src, embedUrl: null };
}

export interface LocalReelItem {
  id: string;
  title: string;
  category: string;
  description: string | null;
  image_url: string;
  video_url: string;
  tags: string[];
  created_at: string;
  isLocal: true;
}

const LOCAL_REELS_KEY = "gyani_media_custom_reels_v1";

export function loadLocalReels(): LocalReelItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_REELS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalReels(reels: LocalReelItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_REELS_KEY, JSON.stringify(reels));
  } catch {
    // Ignore storage quota errors
  }
}

export interface InstagramProfileData {
  id: string;
  handle: string;
  display_name: string;
  url: string;
  avatar_url: string | null;
  bio: string | null;
  followers: number;
  following_count?: number;
  posts_count?: number;
  engagement_rate?: number;
  avg_reel_views?: number;
  is_verified?: boolean;
  category?: string | null;
  last_synced_at?: string | null;
}

export function formatCompactNumber(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return n.toLocaleString("en-IN");
}

export const DEFAULT_INSTAGRAM_AVATAR = "/icon-512.png";

export const defaultInstagramProfiles: InstagramProfileData[] = [
  {
    id: "amdavad-media",
    handle: "amdavad.media",
    display_name: "Amdavad Media",
    url: "https://instagram.com/amdavad.media",
    avatar_url: "/amdavad-media-logo.png",
    bio: "Ahmedabad's pulse — city culture, viral reels, food, events & bold local brands.",
    followers: 357000,
    following_count: 142,
    posts_count: 2480,
    engagement_rate: 4.8,
    avg_reel_views: 185000,
    is_verified: true,
    category: "Media / News Company",
    last_synced_at: null,
  },
  {
    id: "gyani-media",
    handle: "gyani.media",
    display_name: "Gyani Media",
    url: "https://instagram.com/gyani.media",
    avatar_url: "/icon-512.png",
    bio: "Digital marketing, performance ads, shoots & campaigns that actually convert.",
    followers: 42500,
    following_count: 98,
    posts_count: 412,
    engagement_rate: 5.4,
    avg_reel_views: 54000,
    is_verified: false,
    category: "Marketing Agency",
    last_synced_at: null,
  },
  {
    id: "wonderful-ahmedabad",
    handle: "wonderful_ahmedabad",
    display_name: "Wonderful Ahmedabad",
    url: "https://www.instagram.com/wonderful_ahmedabad?cnvx=OHkzcDJxeXBpazE4",
    avatar_url: "/wonderful-ahmedabad-logo.jpg",
    bio: "Celebrating Ahmedabad — heritage, food, skyline, culture & stories of our vibrant city.",
    followers: 284000,
    following_count: 0,
    posts_count: 0,
    engagement_rate: 0,
    avg_reel_views: 0,
    is_verified: false,
    category: "City & Culture Page",
    last_synced_at: null,
  },
  {
    id: "gandhinagar-media-official",
    handle: "gandhinagar.media.official",
    display_name: "Gandhinagar Media",
    url: "https://www.instagram.com/gandhinagar.media.official?dmpr=MXYweDkzbnRuNHR3bA==",
    avatar_url: "/gandhinagar-media-logo.png",
    bio: "Official media pulse of Gandhinagar — city news, events, culture & local promotions.",
    followers: 34000,
    following_count: 0,
    posts_count: 0,
    engagement_rate: 0,
    avg_reel_views: 0,
    is_verified: false,
    category: "Media / News Company",
    last_synced_at: null,
  },
  {
    id: "gyani-realty",
    handle: "gyani.realty",
    display_name: "Gyani Realty",
    url: "https://www.instagram.com/gyani.realty?fqnt=MXJmYmFuamZwNW1lNA==",
    avatar_url: "/gyani-realty-logo.jpg",
    bio: "Buy · Sell · Invest — Your trusted real estate partner across Ahmedabad & Gujarat.",
    followers: 32000,
    following_count: 0,
    posts_count: 0,
    engagement_rate: 0,
    avg_reel_views: 0,
    is_verified: false,
    category: "Real Estate",
    last_synced_at: null,
  },
  {
    id: "gyani-films",
    handle: "gyani.films",
    display_name: "Gyani Films",
    url: "https://www.instagram.com/gyani.films?cnvx=MWVwY3V1Y2RvZWJoaQ==",
    avatar_url: "/gyani-films-logo.jpg",
    bio: "Powered by Gyani Media Pvt. Ltd. — Cinematic shoots, commercial films & high-impact production.",
    followers: 5220,
    following_count: 0,
    posts_count: 0,
    engagement_rate: 0,
    avg_reel_views: 0,
    is_verified: false,
    category: "Film & Video Production",
    last_synced_at: null,
  },
];
