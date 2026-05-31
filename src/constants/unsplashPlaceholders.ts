export type UnsplashWidth = 400 | 600 | 800 | 1000 | 1200 | 1600 | 1920;

function u(slug: string, w: UnsplashWidth, q: number): string {
  return `https://images.unsplash.com/${slug}?auto=format&fit=crop&w=${w}&q=${q}`;
}

const slug = {
  makeupFlatlay: "photo-1522335789203-aabd1fc54bc9",
  makeupBrushes: "photo-1596462502278-27bfdc403348",
  makeupPalette: "photo-1522338242992-e1a54906a8da",
  artistPortrait: "photo-1515378791036-0648a3ef77b2",
  beautyPortrait: "photo-1517841905240-472988babdf9",
  cosmeticsArrangement: "photo-1612817288484-6f916006741a",
  cosmeticsLuxe: "photo-1516975080664-ed2fc6a32937",
  skincareRoutine: "photo-1556228578-8c89e6adf883",
  spaBeauty: "photo-1505944270255-72b8c68c6a70",
  lipstickDetail: "photo-1620916566398-39f1143ab7be",
  eyeshadowLook: "photo-1512496015851-a90fb38ba796",
} as const;

export const unsplash = {
  makeupFlatlay: {
    w400: u(slug.makeupFlatlay, 400, 82),
    w600: u(slug.makeupFlatlay, 600, 85),
    w800: u(slug.makeupFlatlay, 1200, 88),
    hero: u(slug.makeupFlatlay, 1920, 92),
    og: u(slug.makeupFlatlay, 1200, 88),
  },
  makeupBrushes: {
    w400: u(slug.makeupBrushes, 400, 82),
    w600: u(slug.makeupBrushes, 600, 85),
    w800: u(slug.makeupBrushes, 1200, 88),
  },
  makeupPalette: {
    w400: u(slug.makeupPalette, 400, 82),
    w600: u(slug.makeupPalette, 800, 86),
    w800: u(slug.makeupPalette, 1200, 88),
  },
  artistPortrait: {
    w400: u(slug.artistPortrait, 400, 82),
    w600: u(slug.artistPortrait, 800, 86),
    w800: u(slug.artistPortrait, 1200, 88),
    heroAccent: u(slug.artistPortrait, 1000, 90),
  },
  beautyPortrait: {
    w400: u(slug.beautyPortrait, 400, 82),
    w600: u(slug.beautyPortrait, 800, 86),
    w800: u(slug.beautyPortrait, 1200, 88),
  },
  cosmeticsArrangement: {
    w400: u(slug.cosmeticsArrangement, 400, 82),
    w600: u(slug.cosmeticsArrangement, 800, 86),
    w800: u(slug.cosmeticsArrangement, 1200, 88),
    showcase: u(slug.cosmeticsArrangement, 1600, 90),
  },
  cosmeticsLuxe: {
    w400: u(slug.cosmeticsLuxe, 400, 82),
    w600: u(slug.cosmeticsLuxe, 800, 86),
    w800: u(slug.cosmeticsLuxe, 1200, 88),
  },
  skincareRoutine: {
    w400: u(slug.skincareRoutine, 400, 82),
    w600: u(slug.skincareRoutine, 800, 86),
    w800: u(slug.skincareRoutine, 1200, 88),
  },
  spaBeauty: {
    w400: u(slug.spaBeauty, 400, 82),
    w600: u(slug.spaBeauty, 800, 86),
    w800: u(slug.spaBeauty, 1200, 88),
  },
  lipstickDetail: {
    w400: u(slug.lipstickDetail, 400, 82),
    w600: u(slug.lipstickDetail, 800, 86),
    w800: u(slug.lipstickDetail, 1200, 88),
  },
  eyeshadowLook: {
    w400: u(slug.eyeshadowLook, 400, 82),
    w600: u(slug.eyeshadowLook, 800, 86),
    w800: u(slug.eyeshadowLook, 1200, 88),
  },
} as const;

export const defaultPostCardImage = unsplash.makeupPalette.w800;
