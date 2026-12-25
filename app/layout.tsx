import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Intro from "@/components/Intro";
import "./globals.css";

// Public origin, used for Open Graph / Twitter card URLs. Deriving it from
// request headers would opt the whole route out of static generation, so it is
// configured instead.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://kakros.id";

// Libre Franklin, variable weight, Latin subset (SIL OFL, see app/fonts/OFL.txt).
// Kept in the repo: next/font/google fails under Turbopack dev for this family.
const franklin = localFont({
  src: [{ path: "./fonts/LibreFranklin-latin.woff2", weight: "100 900", style: "normal" }],
  display: "swap",
  variable: "--font-sans",
});

const TITLE = "Rosidah Rahmati · Software Engineer";
const DESCRIPTION =
  "Software engineer who builds web systems end to end, from requirements and database design to testing and user training.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102a24",
};

export const metadata: Metadata = (() => {
  const siteUrl = new URL(SITE_URL);
  const socialImage = new URL("/og.34e120f8.webp", siteUrl).toString();

  return {
    metadataBase: siteUrl,
    title: TITLE,
    description: DESCRIPTION,
    authors: [{ name: "Rosidah Rahmati" }],
    keywords: ["Rosidah Rahmati", "Software engineer", "Systems analysis", "Laravel", "Django", "React"],
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      type: "website",
      url: siteUrl,
      images: [{ url: socialImage, width: 1200, height: 630, alt: "Rosidah Rahmati" }],
    },
    twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [socialImage] },
  };
})();

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The inline script below may add "intro-done" before React hydrates.
    <html lang="en" className={franklin.variable} suppressHydrationWarning>
      <body>
        {/* Runs before the first paint: a second visit in the same session, or a
            link straight to a case, skips the greeting curtain. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("rr-intro-seen")==="1"||location.hash.indexOf("#case-")===0)' +
              'document.documentElement.classList.add("intro-done")}catch(e){}',
          }}
        />
        <Intro />
        {children}
      </body>
    </html>
  );
}
