"use client";

interface AvatarProps {
  name: string;
  size?: number;
  className?: string;
}

const colors = [
  "bg-emerald-200 text-emerald-800",
  "bg-blue-200 text-blue-800",
  "bg-amber-200 text-amber-800",
  "bg-purple-200 text-purple-800",
  "bg-rose-200 text-rose-800",
  "bg-teal-200 text-teal-800",
];

export function Avatar({ name, size = 40, className = "" }: AvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
  const colorIndex = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0) % colors.length;

  return (
    <div
      className={`rounded-full flex items-center justify-center font-semibold shrink-0 ${colors[colorIndex]} ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </div>
  );
}
