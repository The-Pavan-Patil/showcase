import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Keyboard } from "@/components/ui/keyboard";

// The keyboard is sized with CSS zoom. Safari 26.3 does not scale rem
// lengths inside a zoomed element while it does scale px, so any rem inside
// the keyboard pulls its keys, labels and corners out of proportion.
const REM_VALUE = /\d(?:\.\d+)?rem\b/;
// Named font sizes resolve to rem (--text-2xl: 1.5rem).
const NAMED_TEXT_SIZE = /(?:^|:)text-(?:xs|sm|base|lg|xl|\dxl)\b/;

function classTokens(root: Element) {
  return [root, ...root.querySelectorAll("*")].flatMap((element) =>
    (element.getAttribute("class") ?? "").split(/\s+/).filter(Boolean),
  );
}

describe("Keyboard", () => {
  it("sizes everything inside its zoom in px", () => {
    const { container } = render(<Keyboard showPreview />);
    act(() => {
      fireEvent.keyDown(document, { code: "KeyQ" });
    });

    const root = container.firstElementChild!;
    const tokens = classTokens(root);

    expect(tokens.filter((token) => REM_VALUE.test(token))).toEqual([]);
    expect(tokens.filter((token) => NAMED_TEXT_SIZE.test(token))).toEqual([]);
    // Spacing (h-6, p-1, ...) and radius (rounded-xl, ...) utilities read
    // --spacing and --radius, which the theme sets in rem.
    expect(root.className).toContain("[--spacing:4px]");
    expect(root.className).toContain("[--radius:8px]");
  });
});
