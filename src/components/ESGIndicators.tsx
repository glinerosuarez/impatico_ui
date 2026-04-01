"use client";

type ESGTag = "environment" | "social" | "governance";

const tagColors: Record<ESGTag, string> = {
  environment: "bg-env",
  social: "bg-social",
  governance: "bg-gov",
};

const tagLabels: Record<ESGTag, string> = {
  environment: "Environmental",
  social: "Social",
  governance: "Governance",
};

export function ESGDots({ tags, size = 12 }: { tags: ESGTag[]; size?: number }) {
  return (
    <div className="flex items-center gap-1">
      {tags.map((tag) => (
        <div
          key={tag}
          className={`rounded-sm ${tagColors[tag]}`}
          style={{ width: size, height: size }}
          title={tagLabels[tag]}
        />
      ))}
    </div>
  );
}

export function ESGPills({ tags }: { tags: ESGTag[] }) {
  const pillColors: Record<ESGTag, string> = {
    environment: "bg-emerald-100 text-env border-emerald-200",
    social: "bg-blue-100 text-social border-blue-200",
    governance: "bg-amber-100 text-gov border-amber-200",
  };

  return (
    <div className="flex items-center gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className={`px-3 py-1 rounded-full text-xs font-medium border ${pillColors[tag]}`}
        >
          {tagLabels[tag]}
        </span>
      ))}
    </div>
  );
}

export function ESGPercentageBar({ label, color, percentage }: { label: string; color: string; percentage: number }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs text-muted w-28">{label}</span>
      <div className="flex-1 bg-gray-100 rounded-full h-2.5">
        <div className={`h-2.5 rounded-full ${color}`} style={{ width: `${percentage}%` }} />
      </div>
      <span className="text-xs font-medium w-10 text-right">{percentage}%</span>
    </div>
  );
}
