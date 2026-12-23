import { TitleAccentSlot } from "@/components/title-accent-slot";
import { cn } from "@/lib/utils";

export function SectionHeading({
  id,
  title,
  muted,
  description,
  align = "left",
  accentAnchor,
}: {
  id?: string;
  title: string;
  muted?: string;
  description?: string;
  align?: "left" | "center";
  /** Makes the title a stop for the accent dot, which lands in front of it. */
  accentAnchor?: "work" | "experience";
}) {
  return (
    <div
      className={cn(
        "section-heading",
        align === "center" && "section-heading-center",
      )}
    >
      <h2 id={id}>
        {accentAnchor ? <TitleAccentSlot anchor={accentAnchor} /> : null}
        {title}
        {muted ? <span className="heading-muted"> {muted}</span> : null}
      </h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
