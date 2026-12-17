import { cn } from "@/lib/utils";

const tones = [
  "bg-secondary text-secondary-foreground",
  "bg-success-soft text-success-strong",
  "bg-warning-soft text-warning-strong",
  "bg-info-soft text-info-strong",
  "bg-destructive-soft text-destructive-strong",
];

export function CustomerAvatar({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
  let sum = 0;
  for (const ch of name) sum += ch.charCodeAt(0);
  const tone = tones[sum % tones.length] ?? "bg-secondary text-secondary-foreground";
  const sizes = { sm: "size-7 text-[11px]", md: "size-9 text-xs", lg: "size-12 text-sm" };
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold",
        sizes[size],
        tone,
        className,
      )}
    >
      {initials}
    </span>
  );
}
