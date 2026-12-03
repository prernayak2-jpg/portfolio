// Side Quests: each item becomes one horizontal strip on the Side Quests page.
// To add one, copy an object below and change its values.

export type SideQuest = {
  title: string;
  subtitle?: string; // a short line under the title
  description?: string;
  year?: string;
  link?: string; // full web address, e.g. "https://example.com". Adds a "Visit website" link.
  image?: string; // picture on the right of the strip, path inside /public
  // Colours for the strip's hover gradient, left to right. Any number of them.
  colors?: string[];
};

export const sideQuests: SideQuest[] = [
  {
    title: "PEDAL",
    subtitle: "A compliance agent",
    // Draft description: edit freely so it says exactly what PEDAL does.
    description:
      "An AI agent that checks designs and documents against building codes and regulations, flagging what doesn't comply and pointing to the clause behind each issue, so compliance checks take minutes instead of days.",
    year: "2025",
    link: "https://example.com", // TODO: replace with PEDAL's real web address
    image: "/side-quests/pedal.jpg",
    // Light shades around the PEDAL logo's orange: cream, butter yellow, soft yellow, peach, apricot.
    colors: ["#fff6dc", "#fff0b3", "#ffe08a", "#fcc98f", "#f5b179"],
  },
  {
    title: "The Dive Bar - Hosted",
    subtitle: "A party games host",
    description:
      "A web app that plays host at party games, so nobody has to. Tell it who's in the room (family, friends, colleagues or a partner) and how many of you there are, and it picks the games, questions and vibe to match. It keeps the rounds moving, so everyone gets to play instead of running the show.",
    year: "2025",
    link: "https://drinkinggames-six.vercel.app/",
    image: "/side-quests/drinking-games.jpg", // The Dive's sign and doorway
    // Light shades from The Dive's colours: cream, the sign's mustard, the doorway's gold,
    // a soft rose from the red lettering, and a pale night-sky blue.
    colors: ["#fdf6e3", "#fbe3a0", "#f5c75e", "#f4b3ab", "#b9c7ee"],
  },
  {
    title: "Placeholder side quest three",
    description: "A short line about what this side quest is.",
    year: "2024",
  },
];
