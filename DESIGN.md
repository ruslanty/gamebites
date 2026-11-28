# Social visual direction

Approved for the GameBites collection. Bold sans-serif typography, purple ink, sticker-like accents, yellow/pink/lavender game surfaces, and a mobile-first question flow. Keep new games recognisable as part of the same collection without forcing identical layouts.

## Interface copy

- Short, natural, confident phrasing in EN/LV/RU. Describe the action or the actual result.
- Avoid defensive filler, generic slogans, self-deprecating disclaimers and claims of scientific accuracy.
- Retain actionable error states and meaningful privacy disclosures. In friend quizzes, anyone with the link can read the answers. Keep technical details in DEVELOPMENT.md.
- Use humor in questions and game outcomes, not in routine navigation or error messages.
- Preserve the v1 seed, IDs, scoring, and link semantics when editing copy.

Would You Rather: preserve the shared palette and typography, but use two equal-weight, contrasting A/B choice surfaces. Highlight the reward and place its associated cost immediately below. Do not show fabricated community statistics or imply a measured personality trait.

Can you survive?: use a resource board with four clearly labeled meters, a seven-day track, a gear strip, and a scene/action split on desktop that stacks on mobile. Show the exact post-action resource state including daily upkeep, with numeric deltas and color reinforcement. Distinguish endings with clear headings and outcome-specific colors. Keep the game solo; share the result or the island seed rather than requiring another player.

Share standard: use the game's localized 1080 × 1080 result PNG, native sharing where supported, and text/link or manual-copy fallback. Invitations send a link without revealing choices in the attachment. Preserve explicit privacy notices and the save-image action. Static Open Graph previews use a dedicated 1200 × 630 PNG per game (and catalog), consistent Social brand styling and game-specific geometric artwork. Keep these previews static in English, without personal results or invented claims; result PNGs remain localized. Use absolute image URLs set for the final deployment.

Compatibility: use a clearly labeled, five-position A–B preference scale, not a binary dilemma. Two questions per category, eight total. Hide both players’ previous choices until the result. Show actual answer proximity and exact matches; share an aggregate PNG with the seed-only link, and keep the detailed comparison link a separate action. Use equal-weight color-coded endpoints and visible keyboard focus.

## Spacing and responsive checks

- Use consistent spacing between independent cards, headings, text and action groups: normally 8–12 px within groups, 16 px between a card and its actions, and 24 px between distinct sections. A gap between buttons does not create a gap above the group. Intentional visual overlaps are exceptions, not defaults.
- Before accepting a game or UI change, inspect every affected screen (including ready, result, error and same-device states where applicable) at 320, 390 and 1440 px in EN/LV/RU. Check spacing, wrapping, clipping and horizontal overflow, not just the start screen. Prefer short natural labels and flexible layout over shrinking text to fit.

Emoji Rush: use a stable three-by-two emoji board, distinct timer and score, immediate feedback without locking the next question, and a compact result. Keep all six targets visible on mobile; use localized accessible names and no layout shifts between questions. The 15-second deadline is monotonic and continues when hidden; mistakes remove two seconds. A shared seed preserves the challenge, not a verified score.

Reflex Rush: keep one stationary, large reaction target with explicit WAIT/HOLD/TAP labels and distinct red/yellow/green backgrounds. No transition or animation may delay the green signal. Five attempts per round; each independently has a 50% chance of a yellow decoy, followed either directly by green or by another red wait. Use the same initial wait range regardless of the upcoming signal. Show failed attempts separately from valid reaction times. Use 16 px between feedback and the next action.

Catalog: give each game a distinct card background keyed to its stable game ID, never its position. Keep the artwork area centered and transparent; decorative transforms must not cause overlap with the title or metadata. Use actual question/attempt counts instead of unmeasured play-time estimates.

Memory Flash: a board stable within each level, growing from 4 × 4 to 6 × 6, with 4/6/8/10/12 targets and 2/2/1.8/1.5/1.5 second flashes, untimed selection, exact selection count and explicit feedback. Use symbols as well as colors. Keep the layout stationary through memorization and recall. Show correct cells out of 40 and perfect levels out of five; do not claim measured cognitive ability.
