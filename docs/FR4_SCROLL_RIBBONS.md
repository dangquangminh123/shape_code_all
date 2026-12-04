# FR4 — Four Scroll Ribbons (shape 35)

- Reconstructed from the user-provided 626 × 626 reference, using native SVG paths.
- Layout: four strips at y = 59 / 200 / 342 / 483, with alternating V-notches right / left / right / left.
- Paper rolls start at y = 23 / 164 / 307 / 448, left / right / left / right.
- White dividers at x = 197 and 428; original-position number and copy blocks.
- Background remains white; artwork and controls always scale together from a 626 × 626 viewBox.
- Accessible native buttons with arrow-key, Home/End/Escape, selected aria-pressed, and reduced-motion support.
- Distinct animations: left/right reveal, roll sheen, speech bubbles, rotating gear, bouncing coin and scanning magnifier.
- Original folder named shape 35 was not found in the remote main branch; unrelated assets were not removed.

## Verification checklist

Run npm ci, npm run typecheck, npm run build, then inspect at 320, 375, 414 (iPhone 7 Plus), 768 and 1024 CSS px. Confirm no horizontal scroll and no changes to the 4-row layout.
