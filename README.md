![One Month One Game](public/og/en/default.png)

English | [Русский](README.ru.md)

# One Month — One Game

One month. One theme. One finished game.

One Month One Game is an ongoing challenge for independent game developers. Each month, participants make a small game, finish it, and share the result on a supported platform.

[Live website](https://scrabyq.github.io/one-month-one-game/) · [Current round — September 2026](https://scrabyq.github.io/one-month-one-game/jam/2026-09/)

Participation: [itch.io](https://itch.io/jam/one-month-one-game-1) · [MyIndie.net](https://myindie.net/jams/jam/odin-mesyac-odna-igra)

## What it is

The site showcases finished games from monthly rounds. Game pages stay on their external platforms; this site provides normalized links, covers, authors, descriptions, and submission dates.

This is not a contest or a ranking. The goal is to finish one small idea in one month.

## How to participate

1. Make one small game.
2. Upload it to a supported platform.
3. Submit the game to the current jam.
4. After the next synchronization, it will appear in the gallery.

## How the site works

```text
itch.io ───────┐
               ├─ Provider adapters ──┐
MyIndie.net ───┘                      │
                                      ↓
                              Provider registry
                                      ↓
                              GameEntry model
                                      ↓
                         src/data/generated/*.json
                                      ↓
                              Astro static build
                                      ↓
                                GitHub Pages
```

The site is static: the browser never calls provider APIs, there is no backend, and game binaries are not stored here. Provider-specific payloads are validated and converted into the shared `GameEntry` model before a snapshot is written. Round registration statistics are fetched by the build-time sync and stored separately from game entries.

## Providers

Provider-specific code lives in `src/lib/providers/<provider>/`. Each adapter owns HTTP/API logic, DTO schemas, pagination, and mapping into the normalized `GameEntry` model.

`src/lib/providers/registry.ts` stores provider adapters and presentation metadata. The UI uses the registry for provider labels, badges, and participation URLs, so adding a provider does not require rewriting the main pages or cards.

Provider configuration belongs to each `JamRound`. A new round can have its own itch.io JAM ID and MyIndie alias; no provider identifiers are shared globally between rounds.

The current read-only adapters are:

- `itch.io` — entries endpoint and game-page normalization; participant count is read build-time from the jam page;
- `MyIndie.net` — paginated `/api/jams` and `/api/games`, resolving a jam alias to a UUID. Participant and submission counts come from `/api/jams`.

Snapshots store provider-level `participantsCount` values and an aggregate `registrationsCount`. The aggregate is the sum of registrations across platforms, not a count of unique people: one developer may register on more than one platform. If a provider stats request fails, the previous provider value is reused when available; otherwise the stats block stays unavailable instead of displaying a fabricated zero.

## Localization

English is the default locale and uses unprefixed routes. Russian is available under `/ru/`:

```text
/                         English home
/archive/                 English archive
/jam/2026-09/             English round
/ru/                      Russian home
/ru/archive/              Russian archive
/ru/jam/2026-09/          Russian round
```

The header language selector preserves the equivalent page, query string, and hash. A new visitor with a Russian browser is redirected to `/ru/`; an explicit selector choice is stored in `localStorage` under `one-month-one-game:locale`. Direct `/ru/` links always remain Russian.

Translations live in `src/lib/i18n/en.ts` and `src/lib/i18n/ru.ts`, with shared types and formatters in `src/lib/i18n/`. To add a translated jam, keep the round ID, dates, providers, snapshot, and round number shared, then add complete `en` and `ru` entries under that round's `content` field in `src/config/jams.ts`.

## Local development

Node.js 22 and npm are required.

```bash
npm install
npm run dev
```

With the default project-pages base, open `http://localhost:4321/OneMonthOneGame/`. To run from the domain root, use `PUBLIC_BASE=/ npm run dev`.

Other commands:

```bash
npm run sync        # current and recent rounds
npm run test        # Vitest
npm run check       # Astro type-check
npm run build       # production static build
npm run preview     # preview the production build
npm run generate:og # regenerate all localized OG cards
npm run generate:myindie # regenerate all localized MyIndie banners
npm run generate:itch # regenerate itch.io covers for illustrated rounds
npm run generate:theme -- --round 2 # generate the selected round's theme card
npm run generate:artwork # regenerate OG cards, MyIndie banners, and itch.io covers
```

Add `--locale en` or `--locale ru` to generate one language; otherwise the theme-card generator writes both localized PNGs to `public/themes/`.
For a round whose theme is pending, it uses that locale's `themeAnnouncement` and reports an error if the announcement is missing.

All image generators use `scripts/lib/artwork-renderer.ts` and the font files in `scripts/assets/fonts/`, with system font discovery disabled. Large background round labels and numbers use Montserrat ExtraBold, matching the first two rounds; small labels use Cascadia Code and headings use Arial. Font provenance and individual terms are listed in `scripts/assets/fonts/README.md`. Update the shared module and run `tests/artwork-fonts.test.ts` when changing typography.

## Adding a new round

### Round 003 — November 2026

Round `2026-11` runs November 1–30, 2026, in Moscow time (`UTC+3`). The `/jam/2026-11/` and `/ru/jam/2026-11/` pages are generated automatically. Its announced theme is **Text = Evil** / **Текст = зло** (`themeState: "announced"`). The checked-in snapshot at `src/data/generated/2026-11.json` contains an empty game list without invented stats.

Both platforms are enabled (`enabled: true`): itch.io uses `one-month-one-game-3` with `jamId: 421092`, and MyIndie uses the alias `odin-mesyac-odna-igra-2_r4z`. Full URLs are configured in `src/config/jams.ts`; participation buttons link to these jams and synchronization fetches data from both platforms. Registration opens on October 15, 2026, at 00:00 Moscow time (`registrationStartsAt`), so the homepage shows the registration announcement until round 003 starts.

The theme is configured in `content.en.theme` and `content.ru.theme`. To regenerate the round artwork and refresh provider data:

```bash
npm run generate:artwork
npm run generate:theme -- --round 3
npm run sync
```

OG cards, MyIndie banners, and announced-theme cards are in `public/og/{en,ru}/round-003.png`, `public/myindie/{en,ru}/round-003.png`, and `public/themes/{en,ru}/round-003.png`. Generate a participant card with `npm run generate:participants -- --round 3` once real stats are available.

### Round configuration

Canonical round metadata lives in [`src/config/jams.ts`](src/config/jams.ts). Add a stable, unique round number and localized content:

```ts
{
  id: "2026-11",
  round: 3,
  slug: "2026-11",
  content: {
    en: {
      title: "One Month — One Game",
      monthLabel: "November 2026",
      theme: "A new theme",
      themeAnnouncement: "The theme will appear at the start of the month",
      description: "One game in one month.",
    },
    ru: {
      title: "Один месяц — одна игра",
      monthLabel: "Ноябрь 2026",
      theme: "Новая тема",
      themeAnnouncement: "Тема появится в начале месяца",
      description: "Одна игра за один месяц.",
    },
  },
  themeState: "announced",
  startsAt: "2026-11-01T00:00:00+03:00",
  endsAt: "2026-11-30T23:59:59+03:00",
  registrationStartsAt: "2026-10-15T00:00:00+03:00",
  dataMode: "live",
  providers: [
    {
      type: "itch",
      enabled: true,
      jamId: 123456,
      jamUrl: "https://itch.io/jam/real-jam-slug",
    },
  ],
  presentation: {
    accent: "#9ed8ff",
  },
}
```

`round` is the stable release number; never derive it from array order. `presentation.accent` controls the round's visual identity and must use `#RRGGBB` format. Social-image paths are derived automatically from the locale and round number.

`registrationStartsAt` is optional. When present, registration is open from that timestamp up to (but not including) `startsAt`. When it is absent, the site treats registration as unavailable for that round. The homepage selects the active round separately from the round whose registration window is open.

The selection helpers are `getActiveRound`, `getRegistrationOpenRound`, and `getFinishedRounds`. The first two return independent round entities, so the current showcase can remain active while registration for the next round is already available.

Run `npm run generate:og` after changing the configured rounds to generate one 1200×630 PNG for every locale and round under `public/og/en/` and `public/og/ru/`. Run `npm run generate:myindie` for 1400×600 MyIndie banners with a centered 700 px wide safe area under `public/myindie/en/` and `public/myindie/ru/`. Add an optional transparent PNG at `scripts/assets/round-artwork/round-NNN.png` to illustrate a round's OG cards and MyIndie banners. For those rounds, `npm run generate:itch` exports a 630×500 English cover to `public/itch/`. `npm run generate:artwork` runs all three generators.

The normal order for adding a round is:

1. Create a public jam on itch.io and obtain its numeric `JAM_ID`.
2. Add the shared round metadata and complete `en`/`ru` content to `jams`.
3. Use `themeState: "announced"` for a known theme, or `"pending"` with localized `themeAnnouncement` values while it is unavailable.
4. Set `dataMode: "live"`, real URLs, and enabled providers.
5. Run `npm run generate:artwork` and `npm run sync`.
6. Check the localized static pages and generated snapshots.

For MyIndie.net, provide a human-readable alias and public URL:

```ts
{
  type: "myindie",
  enabled: true,
  jamAlias: "myindie-level-10",
  jamUrl: "https://myindie.net/jams/jam/myindie-level-10",
}
```

During synchronization, the provider resolves the alias through paginated `POST /api/jams`, obtains the UUID, then loads submissions through paginated `POST /api/games`.

### Finding `JAM_ID`

The internal endpoint uses a numeric ID:

```text
https://itch.io/jam/{JAM_ID}/entries.json
```

The number can be found in the entries page URL/API request or in the public jam's source data. A public slug does not replace the numeric ID.

## Synchronization and demo data

```bash
npm run sync
npm run sync -- --all
```

The normal synchronization processes the active round, the round with an open registration window, and recent rounds; `--all` updates the full history. It fetches games and round stats through the provider adapters. If game data temporarily fails, the existing snapshot is kept. If only stats fail, new games can still be written and the previous provider stats are reused when available. The GitHub Actions schedule runs this same sync before the static build.

September 2026 uses a separate normalized demo snapshot at `src/data/demo/2026-09.json`. Demo entries exercise UI states such as a missing cover and submission dates. Production snapshots are stored in `src/data/generated/` and contain no raw provider payloads.

## GitHub Pages

The workflow is in `.github/workflows/deploy.yml` and runs:

- on pushes to `main` or `master`;
- manually through `workflow_dispatch`;
- every three hours on a schedule.

It generates localized OG cards, MyIndie banners, and itch.io covers, checks the project, synchronizes data, builds the static site, and deploys it.

After pushing to GitHub:

1. Open **Settings → Pages**.
2. Select **GitHub Actions** as the source.
3. Wait for the deployment workflow to finish.

For project pages, the base path is derived from the repository name. Locally this defaults to `/OneMonthOneGame/`; override it with:

```env
PUBLIC_SITE_URL=https://username.github.io
PUBLIC_BASE=/OneMonthOneGame
```

For a custom domain:

```env
PUBLIC_SITE_URL=https://example.com
PUBLIC_BASE=/
```

Then add the domain as one line in `public/CNAME`.

Canonical URLs, localized links, and OpenGraph asset URLs use the shared site helpers, so project-pages bases and custom-domain roots use the same code.

## Limitations

- `entries.json` is an undocumented/internal itch.io endpoint; assumptions about its shape are isolated in `ItchProvider`.
- The site is static, so new data appears after the next synchronization and build.
- Covers are loaded directly from external URLs and are not optimized by Astro.
- There are no votes, accounts, comments, ratings, backend services, realtime API requests, or analytics.
