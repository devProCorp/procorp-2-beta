import type { Metadata } from "next";
import { Barlow_Condensed, Inter, Outfit } from "next/font/google";
import ConsentimientoCookies from "@/components/legal/ConsentimientoCookies";
import ClientProviders from "@/components/layout/ClientProviders";
import MarcoSitio from "@/components/layout/MarcoSitio";
import { OG_IMAGE_SIZE, ogImagePath } from "@/lib/og/paths";
import { jsonLdScript, organizationJsonLd } from "@/lib/schema-organizacion";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const barlow = Barlow_Condensed({
  variable: "--font-condensed",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.pro-corp.net";

const TITULO = "PRO CORP | Ingeniería de negocios (Business Engineering): IA, automatización, legal e inversión";
const DESCRIPCION =
  "Ingeniería de negocios (Business Engineering): gestión empresarial con IA, automatización de procesos, soluciones legales e inversión. Madrid, Bogotá y Houston desde 2008.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: TITULO,
    template: "%s | PRO CORP",
  },
  description: DESCRIPCION,
  keywords: [
    "PRO CORP",
    "ingeniería de negocios",
    "Business Engineering",
    "gestión empresarial con IA",
    "nacionalidad española por origen sefardí",
    "Ley 12/2015",
    "extranjería",
    "ciudadanía europea",
    "automatización de procesos",
    "inversión",
  ],
  authors: [{ name: "PRO CORP" }],
  creator: "PRO CORP",
  publisher: "PRO CORP",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: "PRO CORP",
    title: TITULO,
    description: DESCRIPCION,
    images: [
      {
        url: ogImagePath("site"),
        ...OG_IMAGE_SIZE,
        alt: "PRO CORP — Ingeniería de negocios",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRIPCION,
    images: [ogImagePath("site")],
  },
  // Sin `languages`: el sitio se posiciona solo en español. Los antiguos
  // hreflang /es/ y /en/ no existían y WordPress los redirigía a artículos al azar.
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }}
        />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} ${barlow.variable} antialiased font-ui`}
        suppressHydrationWarning
      >
        <ClientProviders>
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg focus:text-sm focus:font-bold">
            Saltar al contenido
          </a>
          <MarcoSitio>
            <div id="main-content">{children}</div>
          </MarcoSitio>
          <ConsentimientoCookies />
        </ClientProviders>
      </body>
    </html>
  );
}
