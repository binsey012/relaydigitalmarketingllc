export type UnsplashAsset = {
  id: string;
  url: string;
  alt: string;
  author: string;
};

const FALLBACKS: UnsplashAsset[] = [
  {
    id: "fallback-office",
    url: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80&fm=webp",
    alt: "Modern office collaboration area",
    author: "Unsplash",
  },
  {
    id: "fallback-cyberpunk",
    url: "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1400&q=80&fm=webp",
    alt: "Cyberpunk-inspired data dashboard lighting",
    author: "Unsplash",
  },
  {
    id: "fallback-analytics",
    url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80&fm=webp",
    alt: "Analytics dashboard on a laptop",
    author: "Unsplash",
  },
];

type UnsplashResponse = {
  id: string;
  alt_description: string | null;
  urls: { raw?: string; regular?: string };
  user?: { name?: string };
};

type UnsplashSearchResponse = {
  results: UnsplashResponse[];
};

function pickFallbacks(count: number): UnsplashAsset[] {
  return Array.from({ length: count }, (_, index) => FALLBACKS[index % FALLBACKS.length]);
}

function mapAsset(image: UnsplashResponse): UnsplashAsset {
  const base = image.urls.raw ?? image.urls.regular ?? FALLBACKS[0].url;
  const url = base.includes("?")
    ? `${base}&auto=format&fit=crop&w=1400&q=80&fm=webp`
    : `${base}?auto=format&fit=crop&w=1400&q=80&fm=webp`;

  return {
    id: image.id,
    url,
    alt: image.alt_description ?? "High-performance digital marketing workspace",
    author: image.user?.name ?? "Unsplash",
  };
}

export async function getUnsplashImages(query: string, count = 1): Promise<UnsplashAsset[]> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    return pickFallbacks(count);
  }

  const endpoint = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${count}&orientation=landscape&content_filter=high&order_by=relevant`;

  try {
    const response = await fetch(endpoint, {
      headers: { Authorization: `Client-ID ${accessKey}` },
      next: { revalidate: 21600 },
    });

    if (!response.ok) {
      return pickFallbacks(count);
    }

    const payload = (await response.json()) as UnsplashSearchResponse;
    const list = payload.results?.slice(0, count) ?? [];
    if (!list.length) {
      return pickFallbacks(count);
    }

    return list.map(mapAsset);
  } catch {
    return pickFallbacks(count);
  }
}
