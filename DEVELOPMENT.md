# GameBites development guide

Game mechanics, reproducible rounds and deployment details. For setup and the game catalog, see [README.md](README.md).

## Procedural generation

The games use deterministic Mulberry32 RNG and Fisher–Yates shuffle to generate reproducible rounds. Where applicable, a seed selects scene families, compatible context and question variants, parameters and answer order. Language is never an RNG input: every locale uses the same scene and choice IDs.

### Who are you in the group chat?

12 scene families, three openings and three compatible twists per family, four archetype-specific reactions, two action variants and an optional punchline per reaction. One point per selected archetype; the highest total wins. For a tie, the most recently selected leading archetype determines the headline and the equally strong alternatives are listed. The generator and score use link version 1.

### Friend challenge

14 scene families, each with two compatible setups and two prompt variants, four choice categories and two variants per choice. Four families also have numeric parameters. Each round selects seven families without replacement. The owner's seven selections and the friend's seven guesses are compared by choice ID, not by displayed position or language. Each exact match contributes one point. The result displays the number of exact matches, with feedback bands of 0–2, 3–4 and 5–7.

Invitation and return URLs use the same version and seed, with packed choice IDs in the URL fragment:

- `friend.html?v=1&seed=b00b1e55&lang=en#a=...` (invitation)
- `friend.html?v=1&seed=b00b1e55&lang=en#a=...&g=...` (completed result)

The fragment is not normally sent in HTTP requests, but **anyone who receives a link can decode or edit its answers**. Answers are hidden by the game UI until the guessing round ends, not cryptographically protected. Do not use this for sensitive questions, contests or verified scores. There is no server-side persistence and refreshing a partially completed round loses progress. Save an invitation link before closing a completed owner round. The creator sees a completed friend's score only when the friend sends the result URL back; nothing is sent automatically. Native sharing is used when available; otherwise clipboard/manual copy is offered. Some messaging services or clients may alter a link, so check the full URL after publication.

The v1 content ordering and algorithms define the semantics of shared links; keep them stable or add an explicit versioned generator for future incompatible changes. Different seeds may produce similar content; the seed space is not a count of unique meaningful rounds. New topics require new authored fragments. Static Open Graph images and metadata are English for the catalog and each game; personal result PNGs remain localized. Dynamic per-result social previews are not included.

### Would you rather?

12 dilemma families. Each side independently combines two reward variants and two compatible drawback variants. Numeric parameters vary selected drawbacks. A seeded shuffle selects seven distinct families and shuffles the two sides. The locale changes wording, never semantic IDs. There is no personality score or simulated popularity: comparison counts exact matches between two sets of seven choices.

- `dilemma.html?v=1&seed=abcdef12&lang=en` — same round
- `dilemma.html?v=1&seed=abcdef12&lang=en#a=0101100` — invitation
- `dilemma.html?v=1&seed=abcdef12&lang=en#a=0101100&b=1001100` — comparison

Choices in the URL fragment are readable and editable by the recipient, not authenticated. For offline previews, use the same-device friend mode. The PNG summarizes selected rewards and matches, not the full dilemmas; the on-page review includes all drawbacks.

### Can you survive?

13 scene families: six supply opportunities, six signal opportunities and a final rescue event. The seeded generator picks three from each of the first two groups, shuffles the six, adds the seventh-day event, chooses narrative variants and numeric parameters, and shuffles the three actions. The locale does not change the world or action IDs. The game state is separate from the generated sequence: an action applies resource changes and any equipment bonus, then consumes one unit each of water and food. Each missing unit (including action costs) subtracts one health. Resources are capped at 6, signal at 3; gear cannot be duplicated. Start with health 3, water 2, food 2, signal 0. The preview on each action shows the exact state after all costs; there is no hidden roll after selection.

Three endings: rescued on day seven if alive with signal 3; stranded if alive on day seven with less signal; lost if health reaches zero. A replay preserves the island seed, and a new island changes the seed. A share URL (`survival.html?v=1&seed=abcdef12&lang=en`) shares only the island, not the player's decisions or identity. The accompanying share text and 1080×1080 PNG contain the achieved ending and results. Offline sharing omits an unusable local URL. As with the other games, scores are not independently verified, and refresh loses the current run.

### How compatible are you?

Sixteen scene families in four categories (free time, social life, plans, everyday life). The seeded generator selects two families per category, varies three contexts and two wordings per endpoint, randomly flips the endpoints, and shuffles the eight questions. All three locales preserve the same choices. Both players answer independently on a five-position A–B scale. Each question awards `4 - abs(a - b)` points; 32 points is the maximum. The displayed percentage is rounded from points / 32 × 100. Category scores use the same rule with a maximum of 8, and exact matches are counted separately.

- `compatibility.html?v=1&seed=abcdef12&lang=en` — same questions, no personal data
- `compatibility.html?v=1&seed=abcdef12&lang=en#a=01234012` — invitation
- `compatibility.html?v=1&seed=abcdef12&lang=en#a=01234012&b=12340123` — comparison

The first player's answers are not shown during the second player's turn. Invitation and comparison fragments are readable by recipients; they are not authentication. Public result sharing attaches the aggregate PNG and a seed-only URL. Sending/copying a comparison link is a separate action. Offline, both players can take turns on one device.

### Emoji Rush

42 emoji targets across seven groups, with two localized clue variants each and numeric parameters where applicable. A seeded deck is shuffled without replacement, and each question offers six shuffled unique emojis. After the deck is exhausted a new shuffled deck begins, avoiding an immediate repeat. Correct answers add one point; mistakes remove two seconds. The 15-second monotonic deadline continues in background tabs and is checked before every answer. Accuracy is correct answers / all attempted answers; it is unavailable if there were none. Replay retains the same seed; a new round changes it. `emoji.html?v=1&seed=abcdef12&lang=en` shares the challenge only. Results are not independently verified.

### Reflex Rush

Five attempts per seed. Each attempt independently has a 50% chance of a yellow decoy, so a round can contain zero to five decoys. The initial red wait is drawn from the same 1.3–4.0 second range in either case. After a 350–650 ms yellow signal, green follows immediately or after another red wait of 0.5–1.7 seconds, each with 50% probability. The generator uses link version 2; version 1 links are rejected. Wait on red and yellow; tap only on green. Each early or yellow tap, 3-second green timeout, or hidden-tab interruption consumes one attempt. Average and best time use successful attempts only; no valid times means no measured score. The green clock starts when the UI changes on an animation frame, not at the planned deadline. Browser, display and input latency affect measurements; this is not a calibrated reaction test. Replaying a seed repeats its timing pattern, so a new round is preferable for a fresh challenge. Shared links contain the seed, not verified scores.

### Memory Flash

Five seeded patterns: 4 × 4 with 4 cells (2 s), 4 × 4 with 6 cells (2 s), 5 × 5 with 8 cells (1.8 s), 5 × 5 with 10 cells (1.5 s), and 6 × 6 with 12 cells (1.5 s). Recall is untimed. The generator uses link version 2; version 1 links are rejected. Select exactly as many cells as were shown, then submit once. Feedback highlights correct, incorrect and missed cells with distinct symbols. The final score is the number of correct cells (max 40), plus perfect levels (max 5). Hiding the page during memorization conceals the pattern instead of extending the viewing window. Replay preserves the seed; a new round changes it. Shared links preserve the pattern, not authenticated scores.

## Round URLs

Chat persona links use `chat.html`; friend challenges use `friend.html`. The catalog also accepts chat round parameters (`seed` or `from`) and redirects them to `chat.html` with the original query string.

## Sharing results

All eight games use `src/share.js`. A result share attempts native sharing of the same 1080 × 1080 PNG used by Save image, with text and a hosted game/round URL when available. When file sharing is unavailable, it tries native text/link sharing, then clipboard or manual copy. Canceling the native share does not trigger a fallback. Invitations remain link-only so a friend's choices are not displayed up front; use the separate copy-link action if the receiving app drops the URL. Offline previews omit local URLs. Native file sharing and receipt of attachments depend on the browser and destination app.

## Social link previews

The catalog and each game have a dedicated 1200 × 630 PNG in `og/` and static Open Graph / X summary-large-image metadata in the HTML head. The English preview is shared across languages; the game itself and generated result PNGs remain localized. The static images do not contain player data. No canonical `og:url` is forced, so the metadata does not intentionally replace a shared round or invitation URL with the base game page. Social platforms may still normalize URLs; verify actual invitation and result delivery after publishing.

The default release metadata targets `https://ruslanty.github.io/gamebites/`. To publish at another address, run:

```sh
node scripts/set-social-url.js https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
node --test tests/*.test.js
```

Commit the updated HTML before deploying. The script updates `og:image`, `twitter:image`, canonical page URLs and `sitemap.xml` together. Canonical URLs list the nine public landing pages without round parameters or answer fragments. These SEO tags do not change the actual invitation and share URLs. For a new game, add its PNG to `og/` using the HTML page's basename and follow the same metadata format. No build step or extra runtime dependency is required. After deployment, check that image URLs are publicly reachable, then test link previews and invitation/result links in the actual social apps.

## Files

| Path | Purpose |
| --- | --- |
| `index.html`, `src/catalog.js` | Localized game catalog |
| `chat.html`, `src/content.js`, `src/game.js`, `src/app.js` | Chat-persona game |
| `friend.html`, `src/friend-content.js`, `src/friend-game.js`, `src/friend-app.js` | Friend challenge |
| `dilemma.html`, `src/dilemma-content.js`, `src/dilemma-game.js`, `src/dilemma-app.js` | Would you rather? |
| `survival.html`, `src/survival-content.js`, `src/survival-game.js`, `src/survival-app.js` | Island survival adventure |
| `compatibility.html`, `src/compatibility-content.js`, `src/compatibility-game.js`, `src/compatibility-app.js`, `src/compatibility.css` | Two-player preference comparison |
| `emoji.html`, `src/emoji-content.js`, `src/emoji-game.js`, `src/emoji-app.js`, `src/emoji.css` | Timed emoji game |
| `reflex.html`, `src/reflex-content.js`, `src/reflex-game.js`, `src/reflex-app.js`, `src/reflex.css` | Reaction game |
| `memory.html`, `src/memory-content.js`, `src/memory-game.js`, `src/memory-app.js`, `src/memory.css` | Visual memory game |
| `src/styles.css` | Shared responsive Social visual style |
| `og/*.png` | Static 1200 × 630 social link previews |
| `scripts/set-social-url.js` | Update social image URLs, canonical URLs and sitemap |
| `tests/*.test.js` | Dependency-free generator, scoring, site and link tests |
| `scripts/build-preview.js` | Optional standalone previews |

## Verification and release checklist

Run `node --test tests/*.test.js` using Node.js 22 or later. The tests cover seeded generation, scoring, link encoding and decoding, translations, static assets, metadata and Share fallbacks.

Generate an optional standalone preview with `node scripts/build-preview.js --catalog` or one of `--friend`, `--dilemma`, `--survival`, `--compatibility`, `--emoji`, `--reflex`, `--memory` (omit the game flag for the chat game). Generated previews are ignored by Git.

After deployment:

- Open the catalog and all eight games at the public URL; check the three languages.
- Test invitations and result links between devices, native sharing and PNG downloads in the intended browsers and social apps.
- Verify that all nine Open Graph images are publicly reachable, that link previews display as intended, and that the sitemap and canonical URLs match the published address.
- Check keyboard and touch input in the timed games, remembering that reaction measurements depend on device and browser latency.

Local tests and mocked sharing do not replace these deployment checks or a fluent-speaker editorial review.
