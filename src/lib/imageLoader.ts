import type { ImageLoaderProps } from "next/image";

const HERO_SRC = "/images/hero-terrace.webp";

export default function localImageLoader({ src, width }: ImageLoaderProps): string {
  if (src === HERO_SRC) {
    if (width <= 640) return "/images/hero-terrace-640.webp";
    if (width <= 1024) return "/images/hero-terrace-1024.webp";
    return HERO_SRC;
  }
  return src;
}
