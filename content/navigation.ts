// The pages in the Index, in order: one folder each in the folder stack
// that frames every page (components/layout/FolderStack.tsx).
// `note` is the small text at the right end of each folder: placeholders
// for now, change them to whatever you like.
// `alsoOpenOn` lists other pages that open inside this folder.
// If you add or remove a page, also change --fold-count in app/globals.css
// and TAB_OFFSETS in components/layout/FolderStack.tsx.

export const indexLinks: { label: string; href: string; note: string; alsoOpenOn?: string[] }[] = [
  { label: "Home", href: "/", note: "Where it all begins" },
  { label: "About Me", href: "/about", note: "Who I am" },
  { label: "Projects", href: "/projects", note: "Selected work" },
  { label: "Side Quests", href: "/side-quests", note: "Detours & experiments" },
  { label: "Creatives", href: "/creatives", note: "Art & photography", alsoOpenOn: ["/photography"] },
];
