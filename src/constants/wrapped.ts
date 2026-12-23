export type WrappedTheme = "navy" | "blue" | "deep" | "white";

export type WrappedLine = {
  text: string;
  strong?: boolean;
  size?: number;
};

export type WrappedSlideData = {
  id: string;
  date?: string;
  theme: WrappedTheme;
  headline: string[];
  headlineSize: number;
  /** Path on a 1080x1350 canvas, stretched to the screen. It runs past both sides so it spans wide screens. */
  ribbon: string;
  /** Shown under the headline instead of at the bottom of the slide. */
  topLines?: WrappedLine[];
  lines: WrappedLine[];
  /** Seconds on screen before moving on. Defaults to 6. */
  seconds?: number;
  stat?: string;
  headlineAtBottom?: boolean;
  art?: "circles" | "arrow" | "photo" | "qr" | "numbers";
};

export const COMMUNITY_URL =
  "https://chat.whatsapp.com/HCB1mO4joqb79M1UcwquN5";

export const WrappedNumbers = [
  { platform: "Instagram", count: "900+", label: "new followers" },
  { platform: "Facebook", count: "7+", label: "new followers" },
  { platform: "LinkedIn", count: "9,000+", label: "followers" },
  { platform: "TikTok", count: "100+", label: "new followers" },
  { platform: "WhatsApp", count: "300+", label: "members" },
];

export const WrappedSlides: WrappedSlideData[] = [
  {
    id: "cover",
    theme: "navy",
    headline: ["Our", "Evolv year,", "unwrapped."],
    headlineSize: 132,
    headlineAtBottom: true,
    ribbon:
      "M-5000 640 L 0 640 C 160 640 170 260 380 260 C 600 260 520 620 740 620 C 930 620 900 420 1080 420 L 6000 420",
    lines: [{ text: "2026 was not a quiet one!", size: 46 }],
  },
  {
    id: "evolved",
    date: "January",
    theme: "blue",
    headline: ["We", "evolved!"],
    headlineSize: 158,
    headlineAtBottom: true,
    ribbon:
      "M-5000 420 L 0 420 C 220 420 240 640 470 640 C 700 640 640 330 860 330 C 1010 330 960 760 1080 760 L 6000 760",
    lines: [
      { text: "LinkedIn Local Nigeria became Evolv Africa." },
      { text: "New name. Bigger vision.", strong: true },
    ],
  },
  {
    id: "edukate",
    date: "29 January",
    theme: "white",
    headline: ["Our first", "international", "partnership!"],
    headlineSize: 98,
    ribbon: "M-5000 760 L 0 760 C 200 760 200 960 440 960 C 720 960 660 800 1080 800 L 6000 800",
    lines: [
      { text: "Partnered with eduKate Africa for DisruptED Africa Summit 2026." },
    ],
  },
  {
    id: "tritek",
    date: "16 May",
    theme: "deep",
    headline: ["Building", "more", "connections."],
    headlineSize: 110,
    ribbon:
      "M-5000 800 L 0 800 C 260 800 420 1000 560 900 C 690 800 560 690 480 790 C 390 910 700 980 1080 850 L 6000 850",
    lines: [
      {
        text: "Community Partner for Tritek Academy's Redefining Education for a Digital Africa.",
      },
    ],
  },
  {
    id: "campus-tour",
    date: "May",
    theme: "navy",
    headline: ["We took the", "conversation", "to campus."],
    headlineSize: 100,
    ribbon:
      "M-5000 850 L 0 850 C 140 850 140 1010 300 1010 C 460 1010 430 850 590 850 C 750 850 720 1010 870 1010 C 1020 1010 980 760 1080 760 L 6000 760",
    lines: [{ text: "The Evolv Africa Campus Tour was born!" }],
  },
  {
    id: "lautech",
    date: "23 May | LAUTECH",
    theme: "blue",
    headline: ["Campus tour:", "stop 1"],
    headlineSize: 108,
    ribbon: "M-5000 760 L 0 760 C 260 760 300 600 540 600 C 800 600 800 760 1080 760 L 6000 760",
    stat: "200+",
    lines: [
      { text: "participants.", strong: true, size: 50 },
      { text: "The Assembly, LAUTECH." },
    ],
  },
  {
    id: "town-hall",
    date: "5 June",
    theme: "white",
    headline: ["One team.", "One vision."],
    headlineSize: 128,
    ribbon: "M-5000 760 L 6000 760",
    art: "circles",
    lines: [
      { text: "Our first-ever Evolv Africa Town Hall!", strong: true, size: 46 },
    ],
  },
  {
    id: "whatsapp",
    date: "29 June",
    theme: "navy",
    headline: ["Our", "community,", "one click", "closer."],
    headlineSize: 100,
    ribbon: "M-5000 760 L 0 760 C 160 760 200 860 420 800 C 640 740 700 640 1080 700 L 6000 700",
    art: "qr",
    seconds: 10,
    lines: [
      { text: "Evolv Africa WhatsApp Channel launched." },
      { text: "300+ members and counting!", strong: true },
    ],
  },
  {
    id: "one-year",
    date: "4 October",
    theme: "deep",
    headline: ["One year of", "evolution."],
    headlineSize: 128,
    headlineAtBottom: true,
    ribbon: "M-5000 700 L 0 700 C 260 700 300 740 540 740 C 800 740 820 700 1080 720 L 6000 720",
    art: "photo",
    lines: [
      { text: "One year since the LinkedIn Local Nigeria Summit." },
      { text: "From a summit to a growing movement.", strong: true },
    ],
  },
  {
    id: "babcock",
    date: "25 October | Babcock University",
    theme: "blue",
    headline: ["Campus tour:", "stop 2"],
    headlineSize: 108,
    ribbon:
      "M-5000 720 L 0 720 C 240 720 240 590 520 590 C 1000 590 1010 760 1010 960 C 1010 1180 1010 1270 1080 1270 L 6000 1270",
    stat: "200+",
    lines: [
      { text: "physical attendees.", strong: true, size: 50 },
      { text: "Two campuses. More connections." },
    ],
  },
  {
    id: "numbers",
    date: "2026 by the numbers",
    theme: "white",
    headline: ["Our digital", "community", "grew!"],
    headlineSize: 104,
    ribbon: "M-5000 1270 L 6000 1270",
    art: "numbers",
    seconds: 10,
    lines: [],
  },
  {
    id: "pause",
    date: "28 November",
    theme: "navy",
    headline: ["A moment", "to pause."],
    headlineSize: 136,
    ribbon: "M-5000 800 L 6000 800",
    topLines: [{ text: "Reflect. Rethink. Rebuild.", strong: true, size: 48 }],
    lines: [{ text: "We're making room for what's next.", size: 48 }],
  },
  {
    id: "march-2027",
    theme: "blue",
    headline: ["See you in", "March 2027!"],
    headlineSize: 114,
    ribbon: "M-5000 680 L 330 680 L 520 810 L 880 460",
    art: "arrow",
    lines: [
      { text: "The Evolv Africa Summit is coming.", strong: true, size: 46 },
      { text: "Thank you for being part of our 2026." },
      { text: "We're just getting started!" },
    ],
  },
];
