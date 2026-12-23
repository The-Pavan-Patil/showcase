# Motion

Motion is restrained and functional. It confirms an interaction or clarifies layering; it does not create a second visual narrative.

## Timing

| Token / duration | Use |
| --- | --- |
| motion-fast · 150ms | Navigation color, skip-link reveal, résumé feedback |
| 160–180ms optical range | CTA, text-arrow, underline, and next-project feedback |
| motion-base · 220ms | Project-card lift and elevation |
| motion-slow · 300ms | Header density, glass geometry, and bounded overlay transitions |

The semantic range is 150–300ms, with current visible interactions concentrated between 150ms and 220ms.

## Easing

- Use ease for color, border, opacity, and simple icon displacement.
- Use cubic-bezier(0.2, 0.8, 0.2, 1) for card elevation.
- Avoid spring or elastic easing for hiring-critical navigation and reading flows.

## Implemented transformations

| Interaction | Transformation |
| --- | --- |
| Skip link focus | Slides into view from above |
| Résumé hover | Translates up 1px |
| Primary/secondary CTA hover | Translates up 2px |
| Résumé press | Returns to baseline and reduces opacity |
| Primary/secondary CTA press | Returns to baseline and scales to 0.98 |
| Project card hover or focus-within | Translates up 4px and increases shadow |
| Project CTA icon hover | Moves 2px right and 2px up |
| About résumé arrow hover | Moves 3px right |
| Contact email/social press | Scales to 0.98 |
| Next-project arrow hover | Moves 5px right |
| Hero case-study deck | Rests as a fanned, rotated stack; scroll carries the same three cards into the Selected work grid, landing as the accent dot reaches the Selected work title |
| Desktop header density | Width, height, padding, gaps, and utility labels compress over 280ms |
| Mobile utility Popover | HeroUI bounded enter/exit transition; destination bar remains stationary |

The hero deck is a single set of cards, not a copy. The cards live in the Selected work grid and are transformed up into the hero, so scrolling returns them to the position layout already gave them; at rest in the hero they remain real, clickable case-study links. Scroll maps directly to position with no easing on the vertical travel, so the page never moves at a rate the user did not ask for. The flight is timed against the scroll-accent rail rather than a magic number: it completes at `workAnchorDocY - getScrollAccentActivationY(viewportHeight)`, the scroll position where the dot comes to rest in front of the Selected work title, so the cards are always in place below the heading by that frame. The effect is disabled below 760px and under reduced motion, where the hero is copy only and the cards stay in the grid.

## Reduced motion

The global prefers-reduced-motion: reduce rule:

- disables smooth scrolling;
- reduces transition and animation durations to 0.01ms;
- limits animation iteration to one.

No state may rely only on transform. Color, border, text, or shadow must continue to communicate the result when movement is removed.

CSS inspection verifies the reduced-motion contract: smooth scrolling is removed and transition/animation durations collapse. The automated browser suite must emulate the preference before production release. Header density changes become immediate, while utility-Popover dismissal and focus restoration remain unchanged.

## Motion contract

- Trigger motion only after direct user interaction.
- Keep movement within the component’s local area, except where an element is travelling between two real positions it occupies (the hero case-study deck).
- Pause or avoid any future auto-running animation.
- Never animate résumé evidence, metric values, or body copy into delayed visibility.
- Do not use parallax, scroll-jacking, cursor-following effects, looping glows, rotating borders, or heavy 3D.

## Do / don’t

| Do | Don’t |
| --- | --- |
| Move an arrow a few pixels to confirm direction. | Animate an entire section to explain that a link is clickable. |
| Pair card elevation with a persistent visible CTA. | Reveal the CTA only during hover. |
| Make the reduced-motion view complete and immediate. | Replace an animation with a long opacity fade. |
| Use static system diagrams for product architecture. | Run looping pipeline or orbit animations behind text. |
