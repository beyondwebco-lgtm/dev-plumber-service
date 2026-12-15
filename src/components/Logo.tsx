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
        isLight ? "rounded-xl bg-white px-3.5 py-2.5 shadow-sm" : ""
      }`}
    >
      <Image
        src="/images/logo.webp"
        alt="DEV Waterproofing Solutions — Stop Leakage. Protect Your Property."
        width={704}
        height={321}
        priority
        sizes="(max-width: 640px) 140px, 180px"
        className={
          compact
            ? "h-11 w-auto object-contain"
            : isLight
            ? "h-16 w-auto object-contain"
            : "h-12 sm:h-13 xl:h-14 w-auto object-contain"
        }
      />
    </span>
  );
}
