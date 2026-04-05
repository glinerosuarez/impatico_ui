"use client";

export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "text-lg", md: "text-xl", lg: "text-2xl" };
  const iconSizes = { sm: 12, md: 16, lg: 20 };
  const s = iconSizes[size];

  return (
    <div className="flex items-center gap-2">
      <span className={`font-semibold ${sizes[size]}`}>Impatico</span>
      <div className="flex items-center gap-1">
        <svg width={s} height={s} viewBox="0 0 20 20">
          <polygon points="10,2 18,18 2,18" rx="2" fill="#D97706" />
        </svg>
        <svg width={s} height={s} viewBox="0 0 20 20">
          <circle cx="10" cy="5" r="4.5" fill="#0E6B4F" />
          <circle cx="5" cy="10" r="4.5" fill="#0E6B4F" />
          <circle cx="15" cy="10" r="4.5" fill="#0E6B4F" />
          <circle cx="10" cy="15" r="4.5" fill="#0E6B4F" />
        </svg>
        <svg width={s} height={s} viewBox="0 0 20 20">
          <circle cx="10" cy="10" r="8" fill="#3B5FA0" />
        </svg>
      </div>
    </div>
  );
}

export function CompanyLogo({ company, size = 24 }: { company: string; size?: number }) {
  switch (company) {
    case "impatico":
      return (
        <div className="flex items-center gap-0.5">
          <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 20 20">
            <polygon points="10,2 18,18 2,18" fill="#D97706" />
          </svg>
          <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 20 20">
            <circle cx="10" cy="5" r="4.5" fill="#0E6B4F" />
            <circle cx="5" cy="10" r="4.5" fill="#0E6B4F" />
            <circle cx="15" cy="10" r="4.5" fill="#0E6B4F" />
            <circle cx="10" cy="15" r="4.5" fill="#0E6B4F" />
          </svg>
          <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 20 20">
            <circle cx="10" cy="10" r="8" fill="#3B5FA0" />
          </svg>
        </div>
      );
    case "usc":
      return (
        <div className="flex items-center justify-center" style={{ width: size, height: size }}>
          <svg width={size * 0.9} height={size * 0.9} viewBox="0 0 24 24">
            <rect width="24" height="24" rx="4" fill="#990000" />
            <text x="12" y="16" textAnchor="middle" fill="#FFC72C" fontSize="10" fontWeight="bold" fontFamily="sans-serif">SC</text>
          </svg>
        </div>
      );
    case "walmart":
      return (
        <div className="flex items-center justify-center" style={{ width: size, height: size }}>
          <svg width={size * 0.9} height={size * 0.9} viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="12" fill="#0071CE" />
            <g fill="#FFC220" transform="translate(12,12)">
              <ellipse cx="0" cy="-5" rx="1.4" ry="4" />
              <ellipse cx="0" cy="5" rx="1.4" ry="4" />
              <ellipse cx="-4.3" cy="-2.5" rx="1.4" ry="4" transform="rotate(60)" />
              <ellipse cx="4.3" cy="-2.5" rx="1.4" ry="4" transform="rotate(-60)" />
              <ellipse cx="-4.3" cy="2.5" rx="1.4" ry="4" transform="rotate(-60)" />
              <ellipse cx="4.3" cy="2.5" rx="1.4" ry="4" transform="rotate(60)" />
            </g>
          </svg>
        </div>
      );
    case "figma":
      return (
        <div className="flex items-center justify-center" style={{ width: size, height: size }}>
          <svg width={size * 0.8} height={size * 0.8} viewBox="0 0 24 24">
            <rect x="4" y="0" width="8" height="8" rx="4" fill="#F24E1E" />
            <rect x="12" y="0" width="8" height="8" rx="4" fill="#FF7262" />
            <rect x="4" y="8" width="8" height="8" rx="4" fill="#A259FF" />
            <circle cx="16" cy="12" r="4" fill="#1ABCFE" />
            <rect x="4" y="16" width="8" height="8" rx="4" fill="#0ACF83" />
          </svg>
        </div>
      );
    default:
      return (
        <div
          className="rounded-full bg-accent flex items-center justify-center text-xs font-semibold text-foreground"
          style={{ width: size, height: size }}
        >
          {company.charAt(0).toUpperCase()}
        </div>
      );
  }
}
