import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SectionHeading } from "@/components/section-heading";
import { TitleAccentSlot } from "@/components/title-accent-slot";

describe("the accent dot's place in front of a title", () => {
  it("leads the section title, which stands without an eyebrow", () => {
    const { container } = render(
      <SectionHeading id="work-heading" accentAnchor="work" title="Proof of work." />,
    );

    const title = screen.getByRole("heading", { level: 2, name: "Proof of work." });
    expect(title.firstElementChild).toHaveAttribute("data-scroll-accent-anchor", "work");
    expect(title.firstElementChild).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelector(".eyebrow")).toBeNull();
    expect(container.querySelector(".section-heading")?.firstElementChild).toBe(title);
  });

  it("leaves out the slot when the title is not a stop", () => {
    const { container } = render(<SectionHeading title="Proof of work." />);
    expect(container.querySelector("[data-scroll-accent-anchor]")).toBeNull();
  });

  it("can show its own dot until the travelling one is mounted", () => {
    const { container } = render(<TitleAccentSlot anchor="hero" fallback />);
    expect(container.firstElementChild).toHaveClass(
      "scroll-accent-heading-target",
      "title-accent-slot",
      "scroll-accent-fallback",
    );
  });
});
