# GameBites

![GameBites — eight games to play with friends](og/index.png)

**Eight bite-sized browser games. Play solo, challenge a friend, and share your results.**

[Play GameBites](https://ruslanty.github.io/gamebites/) · [Development guide](DEVELOPMENT.md) · [MIT license](LICENSE)

## Games

| Game | Challenge |
| --- | --- |
| 👻 [Who are you in the group chat?](https://ruslanty.github.io/gamebites/chat.html) | Find your chat persona in seven everyday situations. |
| 🤝 [How well do your friends know you?](https://ruslanty.github.io/gamebites/friend.html) | Challenge a friend to guess your seven answers. |
| ⚖️ [Would you rather?](https://ruslanty.github.io/gamebites/dilemma.html) | Choose between absurd trade-offs and compare your picks. |
| 🏝️ [Can you survive?](https://ruslanty.github.io/gamebites/survival.html) | Manage supplies and get rescued from an island in seven days. |
| 💘 [How compatible are you?](https://ruslanty.github.io/gamebites/compatibility.html) | Compare your preferences across eight everyday situations. |
| ⚡ [Emoji Rush](https://ruslanty.github.io/gamebites/emoji.html) | Match emojis to clues in a 15-second sprint. |
| 🚦 [Reflex Rush](https://ruslanty.github.io/gamebites/reflex.html) | Tap on green, avoid yellow traps, and beat your reaction time. |
| 🧩 [Memory Flash](https://ruslanty.github.io/gamebites/memory.html) | Rebuild five increasingly difficult patterns from memory. |

## Features

- Procedurally generated rounds with reproducible seeds.
- Solo and asynchronous two-player games, with same-device play for comparison games.
- English, Latvian and Russian, with mobile-friendly layouts.
- Shareable challenge links, personalized result images and social link previews.
- Plain HTML, CSS and JavaScript. No backend, accounts, analytics, external runtime dependencies or build step.

## Run locally

Open `index.html` in a browser, or serve the project directory:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). For sharing with other devices, use a publicly accessible HTTPS deployment. Offline play and PNG export are supported.

## Deploy on GitHub Pages

1. Create a public repository and upload the project, including `.nojekyll` and `.github/`.
2. Open **Settings → Pages → Deploy from a branch**, select `main` and `/ (root)`, then save.
3. Open the published site.

The configured release URL is `https://ruslanty.github.io/gamebites/`. For a different repository or domain, update the social images, canonical URLs and sitemap before deploying:

```sh
node scripts/set-social-url.js https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/
```

## Development

Run the tests with Node.js 22 or later:

```sh
node --test tests/*.test.js
```

GitHub Actions runs the tests on pushes and pull requests. See [DEVELOPMENT.md](DEVELOPMENT.md) for game rules, seed and link formats, sharing, and the deployment checklist. See [DESIGN.md](DESIGN.md) for the visual and copy guidelines.

Contributions are welcome. Keep the games lightweight, preserve deterministic round behavior and update all three languages when changing player-facing text.

## License

[MIT](LICENSE) — Copyright (c) 2026 ruslanty.
