import type { Metadata, Viewport } from "next";
import { Josefin_Sans, Rock_Salt } from "next/font/google";
import Header from "@/components/layout/Header";
import FolderStack from "@/components/layout/FolderStack";
import "./globals.css";

// Fonts are downloaded at build time and served from this site (no Google
// request when someone visits). Each one becomes a CSS variable, used in globals.css.

// Big headings: rough, hand-drawn marker lettering.
const headingFont = Rock_Salt({
  variable: "--font-heading",
  weight: "400", // Rock Salt only comes in one weight
  subsets: ["latin"],
});

// Everything else: clean and geometric, easy to read.
const bodyFont = Josefin_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // The site's public address. Link previews (WhatsApp, LinkedIn…) use it
  // to build full links to images. Update it if the domain changes.
  metadataBase: new URL("https://prernayakme.vercel.app"),
  title: "Prerna | Portfolio",
  description: "Portfolio of Prerna Nayak, designer and architect.", // shown by Google and in link previews
};

// Adds <meta name="color-scheme" content="only light"> to every page: tells
// browsers the site has no dark version, so they must not darken it, even
// when the visitor's browser or computer is in dark mode.
export const viewport: Viewport = {
  colorScheme: "only light",
};

// Every page sits inside its own open folder in the folder stack.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <Header />
        <FolderStack>{children}</FolderStack>
      </body>
    </html>
  );
}
