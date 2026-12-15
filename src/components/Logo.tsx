import Image from "next/image";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function Logo({ variant = "dark", compact = false }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span
      className={`inline-flex items-center shrink-0 ${
        isLight ? "rounded-xl bg-white px-3 py-2 shadow-sm" : ""
      }`}
    >
      <Image
        src="/images/logo.webp"
        alt="Dev Plumbing and Tiles Work"
        width={664}
        height={326}
        priority
        sizes="(max-width: 640px) 140px, 180px"
        className={
          compact
            ? "h-10 w-auto object-contain"
            : isLight
            ? "h-14 w-auto object-contain"
            : "h-12 sm:h-14 w-auto object-contain"
        }
      />
    </span>
  );
}
