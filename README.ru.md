![Один месяц — одна игра](public/og/ru/default.png)

[English](README.md) | Русский

# Один месяц — одна игра

Один месяц. Одна тема. Одна законченная игра.

«Один месяц — одна игра» — постоянный челлендж для независимых разработчиков. Каждый месяц участники делают небольшую игру, доводят её до конца и показывают результат на поддерживаемой площадке.

[Сайт](https://scrabyq.github.io/one-month-one-game/) · [Текущий раунд — сентябрь 2026](https://scrabyq.github.io/one-month-one-game/ru/jam/2026-09/)

Участие: [itch.io](https://itch.io/jam/one-month-one-game-1) · [MyIndie.net](https://myindie.net/jams/jam/odin-mesyac-odna-igra)

## Что это

Сайт собирает витрину законченных игр из ежемесячных раундов. Игровые страницы остаются на внешних площадках, а здесь появляются нормализованные ссылки, обложки, авторы, описания и даты отправки.

Это не конкурс и не рейтинг: цель — закончить одну небольшую идею за один месяц.

## Как участвовать

1. Сделайте одну небольшую игру.
2. Загрузите её на поддерживаемую площадку.
3. Добавьте игру в текущий джем.
4. После очередной синхронизации она появится в галерее.

## Как работает сайт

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

Сайт статический: браузер не обращается к API площадок, backend не используется, игровые бинарные файлы здесь не хранятся. Внешние payload-ы валидируются и преобразуются в общую модель `GameEntry` до записи snapshot. Статистика регистраций раунда запрашивается во время build-time sync и хранится отдельно от списка игр.

В snapshot сохраняются provider-level значения `participantsCount` и агрегированный `registrationsCount`. Агрегат означает сумму регистраций на площадках, а не количество уникальных людей: один разработчик может зарегистрироваться на нескольких площадках. Если статистика provider временно недоступна, используется предыдущее значение, когда оно есть; иначе блок статистики остаётся недоступным, без искусственного нуля.

## Providers

Provider-specific код находится в `src/lib/providers/<provider>/`. Каждый адаптер отвечает за HTTP/API-логику, DTO-схемы, pagination, mapping игр и доступную статистику раунда.

`src/lib/providers/registry.ts` хранит registry адаптеров и presentation metadata. UI использует registry для provider label, badge и participation URL, поэтому добавление нового provider не требует переписывать основные страницы и карточки.

Конфигурация provider принадлежит конкретному `JamRound`. У каждого раунда могут быть свои itch.io JAM ID и alias MyIndie; глобальные идентификаторы provider между раундами не используются.

Сейчас подключены read-only адаптеры:

- `itch.io` — entries endpoint и нормализация игр; количество участников извлекается во время build-time с HTML-страницы джема;
- `MyIndie.net` — постраничные `/api/jams` и `/api/games` с разрешением jam alias в UUID. Количество участников и submissions берётся из `/api/jams`.

## Локализация

Английский — язык по умолчанию, его страницы используют URL без префикса. Русский доступен под `/ru/`:

```text
/                         английская главная
/archive/                 английский архив
/jam/2026-09/             английский раунд
/ru/                      русская главная
/ru/archive/              русский архив
/ru/jam/2026-09/          русский раунд
```

Переключатель языка в шапке сохраняет эквивалентную страницу, query string и hash. Новый посетитель с русским языком браузера перенаправляется на `/ru/`; явный выбор сохраняется в `localStorage` под ключом `one-month-one-game:locale`. Прямая ссылка на `/ru/` всегда остаётся русской.

Переводы находятся в `src/lib/i18n/en.ts` и `src/lib/i18n/ru.ts`, общие типы и форматтеры — в `src/lib/i18n/`. Чтобы добавить перевод нового джема, оставьте общими ID, даты, providers, snapshot и номер раунда, а затем добавьте полные `en` и `ru` записи в поле `content` объекта в `src/config/jams.ts`.

## Локальный запуск

Требуется Node.js 22 и npm.

```bash
npm install
npm run dev
```

При стандартном project-pages base откройте `http://localhost:4321/OneMonthOneGame/`. Для запуска от корня используйте `PUBLIC_BASE=/ npm run dev`.

Другие команды:

```bash
npm run sync        # текущий и недавние раунды
npm run test        # Vitest
npm run check       # проверка типов Astro
npm run build       # production static build
npm run preview     # просмотр production build
npm run generate:og # пересоздать все локализованные OG-карточки
npm run generate:myindie # пересоздать все локализованные MyIndie-баннеры
npm run generate:itch # пересоздать обложки itch.io для раундов с иллюстрациями
npm run generate:theme -- --round 2 # создать карточку темы выбранного раунда
npm run generate:artwork # пересоздать OG-карточки, баннеры MyIndie и обложки itch.io
```

Добавьте `--locale en` или `--locale ru`, чтобы создать карточку на одном языке. Без этого генератор темы создаёт обе локализации в `public/themes/`.
Для раунда со статусом `pending` он использует локализованный `themeAnnouncement` и выдаёт ошибку, если анонс не задан.

Все генераторы изображений используют общий `scripts/lib/artwork-renderer.ts` и файлы шрифтов из `scripts/assets/fonts/`. Поиск системных шрифтов отключён. Крупные фоновые номера и надписи используют Montserrat ExtraBold, как в первых двух раундах; подписи — Cascadia Code, заголовки — Arial. Происхождение файлов и условия их использования перечислены в `scripts/assets/fonts/README.md`. Для изменения типографики меняйте общий модуль и проверяйте тест `tests/artwork-fonts.test.ts`.

## Добавление нового раунда

### Раунд 003 — ноябрь 2026

Раунд `2026-11` проходит 1–30 ноября 2026, время московское (`UTC+3`). Страницы `/jam/2026-11/` и `/ru/jam/2026-11/` создаются автоматически. Объявленная тема — **Текст = зло** / **Text = Evil** (`themeState: "announced"`). Сохранённый в репозитории snapshot `src/data/generated/2026-11.json` содержит пустой список игр без выдуманной статистики.

Обе площадки включены (`enabled: true`): itch.io использует джем `one-month-one-game-3` с `jamId: 421092`, MyIndie — alias `odin-mesyac-odna-igra-2_r4z`. Полные ссылки находятся в `src/config/jams.ts`; кнопки участия ведут на соответствующие джемы, а синхронизация получает данные с обеих площадок. Регистрация открыта с 15 октября 2026, 00:00 МСК (`registrationStartsAt`), поэтому до старта третьего раунда на главной показывается уведомление об открытой регистрации.

Тема задана в `content.en.theme` и `content.ru.theme`. Чтобы пересоздать картинки раунда и обновить данные площадок:

```bash
npm run generate:artwork
npm run generate:theme -- --round 3
npm run sync
```

OG-карточки, MyIndie-баннеры и карточки объявленной темы находятся в `public/og/{en,ru}/round-003.png`, `public/myindie/{en,ru}/round-003.png` и `public/themes/{en,ru}/round-003.png`. Карточку участников можно создать через `npm run generate:participants -- --round 3`, когда появится реальная статистика.

### Конфигурация раунда

Все canonical-метаданные находятся в [`src/config/jams.ts`](src/config/jams.ts). Добавьте стабильный уникальный номер и локализованный контент:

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

`round` — стабильный номер выпуска; нельзя вычислять его по порядку объектов в массиве. `presentation.accent` задаёт визуальную identity раунда и должен иметь формат `#RRGGBB`. Пути к social images автоматически строятся из языка и номера раунда.

`registrationStartsAt` — необязательное поле. Если оно задано, регистрация открыта с этого момента до `startsAt`, не включая сам момент старта раунда. Если поле отсутствует, регистрация считается недоступной. Главная страница выбирает активный раунд отдельно от раунда с открытой регистрацией.

Для выбора используются `getActiveRound`, `getRegistrationOpenRound` и существующий `getFinishedRounds`. Первые две функции возвращают независимые сущности, поэтому текущий раунд может оставаться активным, пока регистрация на следующий уже открыта.

Запускайте `npm run generate:og` после изменения списка раундов. Команда создаёт PNG размером 1200×630 для каждого языка и раунда в `public/og/en/` и `public/og/ru/`. `npm run generate:myindie` создаёт баннеры 1400×600 с центральной безопасной зоной шириной 700 px в `public/myindie/en/` и `public/myindie/ru/`. Чтобы добавить иллюстрацию на OG-карточки и баннеры раунда, сохраните PNG с прозрачным фоном в `scripts/assets/round-artwork/round-NNN.png`. Для раундов с иллюстрацией команда `npm run generate:itch` создаёт английскую обложку 630×500 в `public/itch/`. `npm run generate:artwork` запускает все три генератора.

Порядок добавления:

1. Создайте публичный джем на itch.io и получите числовой `JAM_ID`.
2. Добавьте общие метаданные раунда и полный контент `en`/`ru` в `jams`.
3. Для известной темы используйте `themeState: "announced"`; пока тема не готова — `"pending"` и локализованные `themeAnnouncement`.
4. Установите `dataMode: "live"`, настоящие URLs и включённые providers.
5. Запустите `npm run generate:artwork` и `npm run sync`.
6. Проверьте локализованные статические страницы и generated snapshots.

Для MyIndie.net укажите человекочитаемый alias и публичный URL:

```ts
{
  type: "myindie",
  enabled: true,
  jamAlias: "myindie-level-10",
  jamUrl: "https://myindie.net/jams/jam/myindie-level-10",
}
```

При синхронизации provider сначала находит alias через постраничный `POST /api/jams`, получает UUID, а затем загружает все submissions через постраничный `POST /api/games`.

### Где найти `JAM_ID`

Внутренний endpoint использует числовой ID:

```text
https://itch.io/jam/{JAM_ID}/entries.json
```

Число можно увидеть в URL/API-запросе страницы entries или в исходных данных публичного jam. Public slug сам по себе не заменяет числовой ID.

## Синхронизация и demo data

```bash
npm run sync
npm run sync -- --all
```

Обычная синхронизация обрабатывает активный раунд, раунд с открытой регистрацией и недавние раунды; `--all` обновляет всю историю. Она получает игры и статистику через provider adapters. При ошибке загрузки игр существующий snapshot сохраняется. Если не удалось получить только статистику, новые игры всё равно записываются, а предыдущая статистика provider используется при наличии. GitHub Actions запускает тот же sync перед static build по расписанию.

Раунд сентября 2026 использует отдельный normalized demo snapshot в `src/data/demo/2026-09.json`. Demo entries нужны для проверки UI-состояний, включая карточку без cover и даты отправки. Production snapshots находятся в `src/data/generated/` и не содержат raw provider payloads.

## GitHub Pages

Workflow находится в `.github/workflows/deploy.yml` и запускается:

- при push в `main` или `master`;
- вручную через `workflow_dispatch`;
- по расписанию каждые три часа.

Он генерирует локализованные OG-карточки, баннеры MyIndie и обложки itch.io, проверяет проект, синхронизирует данные, собирает и публикует сайт.

После push в GitHub:

1. Откройте **Settings → Pages**.
2. В качестве Source выберите **GitHub Actions**.
3. Дождитесь окончания workflow deployment.

Для project pages используется base path, вычисляемый из имени репозитория. По умолчанию локально это `/OneMonthOneGame/`. Его можно переопределить:

```env
PUBLIC_SITE_URL=https://username.github.io
PUBLIC_BASE=/OneMonthOneGame
```

Для custom domain:

```env
PUBLIC_SITE_URL=https://example.com
PUBLIC_BASE=/
```

Добавьте домен одной строкой в `public/CNAME`.

Canonical и Open Graph asset URLs, локализованные ссылки и base path строятся общими helpers, поэтому project-pages и custom-domain deployment используют один код.

## Ограничения

- `entries.json` — undocumented/internal itch.io endpoint; все предположения о его структуре изолированы в `ItchProvider`.
- Сайт статический: новые данные появляются после очередного sync/build.
- Обложки загружаются напрямую с внешних URL и не оптимизируются Astro.
- В проекте нет голосований, аккаунтов, комментариев, рейтингов, backend, realtime API requests и аналитики.
