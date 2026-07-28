import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Loader from "@/components/Loader";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import RocketChat from "@/components/RocketChat";
import { profile } from "@/lib/data";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.title}`,
  description: profile.tagline,
  openGraph: {
    title: `${profile.name} — ${profile.title}`,
    description: profile.tagline,
    type: "website",
  },
  metadataBase: new URL("https://ranatalhamajid.dev"),
  icons: {
    icon: "/Assets/tm-logo-theme.svg",
    apple: "/Assets/tm-logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  var theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="ambient-bg relative min-h-screen font-body antialiased">
        <Loader />
        <ScrollProgress />
        <CustomCursor />
        <SmoothScroll>
          <Nav />
          <main className="relative z-[2]">{children}</main>
        </SmoothScroll>
        <RocketChat />
        <Analytics />
      </body>
    </html>
  );
}
