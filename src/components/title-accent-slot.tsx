import { cn } from "@/lib/utils";

/**
 * The accent dot's place in front of a title: put it first inside the
 * heading. It hangs left of the first line and takes no room in it, so the
 * title sits and wraps the same whether or not the dot is there.
 */
export function TitleAccentSlot({
  anchor,
  fallback = false,
}: {
  anchor: string;
  /** Shows a still dot here until the travelling one is mounted. */
  fallback?: boolean;
}) {
  return (
    <span
      className={cn(
        "scroll-accent-heading-target title-accent-slot",
        fallback && "scroll-accent-fallback",
      )}
      data-scroll-accent-anchor={anchor}
      data-scroll-accent-phase="heading"
      aria-hidden="true"
    />
  );
}
