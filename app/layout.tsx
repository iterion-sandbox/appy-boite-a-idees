import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Boîte à idées citoyenne",
  description:
    "Déposez, consultez et soutenez des idées pour améliorer le service public.",
  icons: {
    icon: [
      { url: "/dsfr/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/dsfr/favicon/favicon.ico", sizes: "32x32" },
    ],
    apple: "/dsfr/favicon/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-fr-scheme="system">
      <head>
        <link rel="stylesheet" href="/dsfr/dsfr.min.css" />
        <link rel="stylesheet" href="/dsfr/utility/utility.min.css" />
      </head>
      <body>
        <Header />
        <main role="main" id="contenu">
          {children}
        </main>
        <Footer />
        {/* DSFR runtime — enhances the header menu, schemes, etc. */}
        <script type="module" src="/dsfr/dsfr.module.min.js" />
        <script noModule src="/dsfr/dsfr.nomodule.min.js" />
      </body>
    </html>
  );
}
