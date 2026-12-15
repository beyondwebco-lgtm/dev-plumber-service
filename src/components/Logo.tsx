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
        alt="DEV Waterproofing Solutions"
        width={704}
        height={321}
        priority
        sizes="(max-width: 640px) 130px, 160px"
        className={
          compact
            ? "h-10 w-auto object-contain"
            : isLight
            ? "h-14 w-auto object-contain"
            : "h-11 sm:h-12 xl:h-13 w-auto object-contain"
        }
      />
    </span>
  );
}
