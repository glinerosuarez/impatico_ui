"use client";

import Image from "next/image";

interface AvatarProps {
  name: string;
  src?: string;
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

export function Avatar({ name, src, size = 40, className = "" }: AvatarProps) {
  if (src) {
    return (
      <div
        className={`rounded-full overflow-hidden shrink-0 ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src={src}
          alt={name}
          width={size}
          height={size}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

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
