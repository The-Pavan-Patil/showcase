import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Keyboard } from "@/components/ui/keyboard";

// The keyboard is drawn at its natural size and scaled with a transform.
// It must not use CSS zoom: Safari 26.x applies zoom inconsistently (26.3
// leaves rem lengths unscaled and draws SVG strokes about twice as thick).
const REM_VALUE = /\d(?:\.\d+)?rem\b/;
// Named font sizes resolve to rem (--text-2xl: 1.5rem).
const NAMED_TEXT_SIZE = /(?:^|:)text-(?:xs|sm|base|lg|xl|\dxl)\b/;

function classTokens(root: Element) {
  return [root, ...root.querySelectorAll("*")].flatMap((element) =>
    (element.getAttribute("class") ?? "").split(/\s+/).filter(Boolean),
  );
}

function renderKeyboard() {
  const { container } = render(<Keyboard showPreview />);
  act(() => {
    fireEvent.keyDown(document, { code: "KeyQ" });
  });
  return container.firstElementChild!;
}

describe("Keyboard", () => {
  it("sizes everything it draws in px, so its natural size is fixed", () => {
    const root = renderKeyboard();
    const tokens = classTokens(root);

    expect(tokens.filter((token) => REM_VALUE.test(token))).toEqual([]);
    expect(tokens.filter((token) => NAMED_TEXT_SIZE.test(token))).toEqual([]);
    // Spacing (h-6, p-1, ...) and radius (rounded-xl, ...) utilities read
    // --spacing and --radius, which the theme sets in rem.
    expect(root.className).toContain("[--spacing:4px]");
    expect(root.className).toContain("[--radius:8px]");
  });

  it("scales with a transform, not CSS zoom", () => {
    const root = renderKeyboard();

    expect(classTokens(root).filter((token) => token.includes("zoom"))).toEqual([]);
    const surface = root.querySelector("[data-keyboard-surface]");
    expect(surface).not.toBeNull();
    expect(surface!.className).toContain("var(--keyboard-scale");
    expect(surface!.querySelector(".keyboard-3d-deck")).not.toBeNull();
  });

  it("is never zoomed from globals.css", () => {
    const css = readFileSync(resolve(__dirname, "../../src/app/globals.css"), "utf8");
    const keyboardRules = [...css.matchAll(/([^{}]*quick-message-keyboard[^{}]*)\{([^{}]*)\}/g)];

    expect(keyboardRules.length).toBeGreaterThan(0);
    expect(
      keyboardRules.filter(([, , body]) => /(^|[;\s])zoom\s*:/.test(body)).map(([, selector]) => selector.trim()),
    ).toEqual([]);
  });
});
