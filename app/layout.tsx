import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./site-shell";
import "@fontsource-variable/inter";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://introskipper.dsourav.com"),
  title: {
    default: "Intro Skipper — Skip the boring, watch the story",
    template: "%s | Intro Skipper",
  },
  description:
    "Automatically skip intros on Netflix, Crunchyroll and JioHotstar with a free, open-source browser extension.",
  openGraph: {
    type: "website",
    siteName: "Intro Skipper",
    title: "Intro Skipper — Skip the boring, watch the story",
    description:
      "Less waiting, more watching. Free for Chrome, Firefox and Edge.",
    images: [{ url: "/brand/intro-skipper.png", alt: "Intro Skipper" }],
  },
  icons: { icon: "/brand/intro-skipper.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
