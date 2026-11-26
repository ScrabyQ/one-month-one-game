import type { JamRound } from "../lib/domain/types";

export const jams: JamRound[] = [
  {
    id: "2026-09",
    round: 1,
    slug: "2026-09",
    content: {
      en: {
        title: "One Month — One Game",
        monthLabel: "September 2026",
        theme: "Small creatures",
        themeAnnouncement: "The theme will appear at the start of the month",
        description:
          "A small ongoing challenge for game developers. Make and finish one game in a month.",
      },
      ru: {
        title: "Один месяц — одна игра",
        monthLabel: "Сентябрь 2026",
        theme: "Маленькие существа",
        themeAnnouncement: "Тема появится в начале месяца",
        description:
          "Небольшой постоянный челлендж для разработчиков игр. Сделай и закончи одну игру за месяц.",
      },
    },
    themeState: "announced",
    startsAt: "2026-09-04T00:00:00+03:00",
    endsAt: "2026-09-30T00:00:00+03:00",
    dataMode: "live",
    providers: [
      {
        type: "itch",
        enabled: true,
        jamId: 419729,
        jamUrl: "https://itch.io/jam/one-month-one-game-1",
      },
      {
        type: "myindie",
        enabled: true,
        jamAlias: "odin-mesyac-odna-igra",
        jamUrl: "https://myindie.net/jams/jam/odin-mesyac-odna-igra",
      },
    ],
    presentation: {
      accent: "#d8ff5c",
    },
  },
  {
    id: "2026-10",
    round: 2,
    slug: "2026-10",
    content: {
      en: {
        title: "One Month — One Game",
        monthLabel: "October 2026",
        theme: "It’s a Classic",
        themeAnnouncement: "The theme will be announced before the round starts",
        description:
          "A small ongoing challenge for game developers. Make and finish one game in a month.",
      },
      ru: {
        title: "Один месяц — одна игра",
        monthLabel: "Октябрь 2026",
        theme: "Это классика!",
        themeAnnouncement: "Тема будет объявлена до начала раунда",
        description:
          "Небольшой постоянный челлендж для разработчиков игр. Сделай и закончи одну игру за месяц.",
      },
    },
    themeState: "announced",
    startsAt: "2026-09-30T00:00:00+03:00",
    endsAt: "2026-10-31T23:59:59+03:00",
    registrationStartsAt: "2026-09-15T00:00:00+03:00",
    dataMode: "live",
    providers: [
      {
        type: "itch",
        enabled: true,
        jamId: 420051,
        jamUrl: "https://itch.io/jam/one-month-one-game-2",
      },
      {
        type: "myindie",
        enabled: true,
        jamAlias: "odin-mesyac-odna-igra-2",
        jamUrl: "https://myindie.net/jams/jam/odin-mesyac-odna-igra-2",
      },
    ],
    presentation: {
      accent: "#d8ff5c",
    },
  },
  {
    id: "2026-11",
    round: 3,
    slug: "2026-11",
    content: {
      en: {
        title: "One Month — One Game",
        monthLabel: "November 2026",
        theme: "Text = Evil",
        themeAnnouncement: "The theme will be announced before the round starts",
        description:
          "A small ongoing challenge for game developers. Make and finish one game in a month.",
      },
      ru: {
        title: "Один месяц — одна игра",
        monthLabel: "Ноябрь 2026",
        theme: "Текст = зло",
        themeAnnouncement: "Тема будет объявлена до начала раунда",
        description:
          "Небольшой постоянный челлендж для разработчиков игр. Сделай и закончи одну игру за месяц.",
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
        jamId: 421092,
        jamUrl: "https://itch.io/jam/one-month-one-game-3",
      },
      {
        type: "myindie",
        enabled: true,
        jamAlias: "odin-mesyac-odna-igra-2_r4z",
        jamUrl: "https://myindie.net/jams/jam/odin-mesyac-odna-igra-2_r4z",
      },
    ],
    presentation: {
      accent: "#d8ff5c",
    },
  },
  {
    id: "2026-12",
    round: 4,
    slug: "2026-12",
    content: {
      en: {
        title: "One Month — One Game",
        monthLabel: "December 2026",
        theme: "To be announced",
        themeAnnouncement: "The theme has yet to be announced",
        description:
          "A small ongoing challenge for game developers. Make and finish one game in a month.",
      },
      ru: {
        title: "Один месяц — одна игра",
        monthLabel: "Декабрь 2026",
        theme: "Будет объявлена",
        themeAnnouncement: "Тема пока не объявлена",
        description:
          "Небольшой постоянный челлендж для разработчиков игр. Сделай и закончи одну игру за месяц.",
      },
    },
    themeState: "pending",
    startsAt: "2026-12-05T01:00:32+03:00",
    endsAt: "2027-01-01T01:10:11+03:00",
    registrationStartsAt: "2026-11-26T00:00:00+03:00",
    dataMode: "live",
    providers: [
      {
        type: "itch",
        enabled: true,
        jamId: 422672,
        jamUrl: "https://itch.io/jam/one-month-one-game-4",
      },
      {
        type: "myindie",
        enabled: true,
        jamAlias: "odin-mesyac-odna-igra-4",
        jamUrl: "https://myindie.net/jams/jam/odin-mesyac-odna-igra-4",
      },
    ],
    presentation: {
      accent: "#d8ff5c",
    },
  },
];
