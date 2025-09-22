import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "LocaZero - Vaciado de Locales Comerciales en Barcelona",
  description: "Especialistas en vaciado de locales comerciales, oficinas y naves industriales en Barcelona y provincia. Servicio profesional, rápido y con garantía total.",
  keywords: "vaciado locales Barcelona, vaciado oficinas Barcelona, vaciado naves industriales, limpieza posterior vaciado, gestión residuos Barcelona",
  authors: [{ name: "LocaZero" }],
  creator: "LocaZero",
  publisher: "LocaZero",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://locazero.es'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "LocaZero - Vaciado de Locales Comerciales en Barcelona",
    description: "Especialistas en vaciado de locales comerciales, oficinas y naves industriales en Barcelona y provincia. Servicio profesional, rápido y con garantía total.",
    url: 'https://locazero.es',
    siteName: 'LocaZero',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'LocaZero - Vaciado de Locales en Barcelona',
      },
    ],
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "LocaZero - Vaciado de Locales Comerciales en Barcelona",
    description: "Especialistas en vaciado de locales comerciales, oficinas y naves industriales en Barcelona y provincia.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning={true}>
      <head>
        <link rel="canonical" href="https://locazero.es" />
        <meta name="geo.region" content="ES-CT" />
        <meta name="geo.placename" content="Barcelona" />
        <meta name="geo.position" content="41.385064;2.173403" />
        <meta name="ICBM" content="41.385064, 2.173403" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "LocaZero",
              "description": "Especialistas en vaciado de locales comerciales, oficinas y naves industriales en Barcelona y provincia",
              "url": "https://locazero.es",
              "telephone": "+34609936590",
              "email": "info@locazero.es",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Barcelona",
                "addressRegion": "Cataluña",
                "addressCountry": "ES"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 41.385064,
                "longitude": 2.173403
              },
              "areaServed": {
                "@type": "GeoCircle",
                "geoMidpoint": {
                  "@type": "GeoCoordinates",
                  "latitude": 41.385064,
                  "longitude": 2.173403
                },
                "geoRadius": 50000
              },
              "serviceType": [
                "Vaciado de locales comerciales",
                "Vaciado de oficinas",
                "Vaciado de naves industriales",
                "Limpieza y desinfección",
                "Gestión de residuos"
              ],
              "openingHours": "Mo-Fr 08:00-18:00",
              "priceRange": "€€"
            })
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}