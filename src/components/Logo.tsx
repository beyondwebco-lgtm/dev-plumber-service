interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function Logo({ variant = "dark", compact = false }: LogoProps) {
  const isLight = variant === "light";

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      {/* Protective Roof + Shield + Water Droplet + Barrier Icon (Transparent Background) */}
      <svg
        width={compact ? 36 : 44}
        height={compact ? 36 : 44}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Protective Shield with Roof Apex */}
        <path
          d="M24 4L6 14V24.5C6 34.4 13.7 42.7 24 45C34.3 42.7 42 34.4 42 24.5V14L24 4Z"
          fill={isLight ? "#0F2B4E" : "#071C35"}
          stroke="#00B8D9"
          strokeWidth="2"
        />
        {/* Roofline Accent */}
        <path
          d="M11 16.5L24 9L37 16.5"
          stroke="#00B8D9"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Water Droplet */}
        <path
          d="M24 14.5C24 14.5 17.5 21.6 17.5 26C17.5 29.6 20.4 32.5 24 32.5C27.6 32.5 30.5 29.6 30.5 26C30.5 21.6 24 14.5 24 14.5Z"
          fill="#145DE0"
          stroke="#FFFFFF"
          strokeWidth="1.4"
        />
        {/* Waterproof Barrier Wave */}
        <path
          d="M13 35.2C16.5 33.4 20.2 33.4 24 35.2C27.8 37 31.5 37 35 35.2"
          stroke="#00B8D9"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-1.5 whitespace-nowrap">
          <span
            className={`font-heading font-extrabold tracking-tight ${
              compact ? "text-lg" : "text-xl sm:text-[1.35rem]"
            } ${isLight ? "text-white" : "text-[#071C35]"}`}
          >
            DEV
          </span>
          <span
            className={`font-heading font-bold tracking-tight ${
              compact ? "text-xs" : "text-xs sm:text-sm"
            } ${isLight ? "text-[#00B8D9]" : "text-[#145DE0]"}`}
          >
            Waterproofing
          </span>
        </span>
        <span
          className={`mt-1 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap ${
            isLight ? "text-slate-300" : "text-[#4B5563]"
          }`}
        >
          Waterproofing Solutions
        </span>
      </span>
    </span>
  );
}
