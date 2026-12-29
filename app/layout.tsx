import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Mandate — Your AI agent can trade. You decide its limits.";
const description =
  "Programmable execution and risk controls for on-chain AI agents. Explore spending limits, protocol permissions and transaction checks in a sandbox with test funds.";

export const metadata: Metadata = {
  metadataBase: new URL("https://mandate.fund"),
  title: { default: title, template: "%s | Mandate" },
  description,
  applicationName: "Mandate",
  alternates: { canonical: "/" },
  icons: { icon: { url: "/icon.svg", type: "image/svg+xml" } },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Mandate",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Mandate: Your AI agent can trade. You decide its limits. Sandbox with test funds.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090c0c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap"
        />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
