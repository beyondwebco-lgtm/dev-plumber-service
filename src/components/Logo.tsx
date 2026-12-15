interface LogoProps {
  variant?: "dark" | "light";
}

export function Logo({ variant = "dark" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={isLight ? "#1463DF" : "#0B1F3A"}
        />
        <rect
          x="6"
          y="6"
          width="13"
          height="13"
          rx="2.5"
          stroke="#06B6D4"
          strokeWidth="1.75"
          strokeOpacity="0.8"
        />
        <rect
          x="21"
          y="21"
          width="13"
          height="13"
          rx="2.5"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeOpacity="0.45"
        />
        <path
          d="M27.5 8.5C27.5 8.5 22.5 14 22.5 17.2C22.5 19.96 24.74 22.2 27.5 22.2C30.26 22.2 32.5 19.96 32.5 17.2C32.5 14 27.5 8.5 27.5 8.5Z"
          fill="#06B6D4"
        />
        <path
          d="M10.5 24.5H14.5C15.6 24.5 16.5 25.4 16.5 26.5V33.5H12.5V28.5H10.5V24.5Z"
          fill="#FFFFFF"
        />
      </svg>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-heading text-base sm:text-lg font-bold tracking-tight whitespace-nowrap ${
            isLight ? "text-white" : "text-[#0B1F3A]"
          }`}
        >
          Dev Plumbing
        </span>
        <span
          className={`text-[11px] font-medium tracking-wide whitespace-nowrap ${
            isLight ? "text-cyan-300" : "text-[#1463DF]"
          }`}
        >
          &amp; Tiles Work • Est. 2012
        </span>
      </span>
    </span>
  );
}
