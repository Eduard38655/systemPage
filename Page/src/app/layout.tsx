import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Nexora Technologies | Desarrollo de software e inteligencia artificial",
  description:
    "Nexora Technologies desarrolla aplicaciones web, sistemas ERP, integraciones, inteligencia artificial, seguridad electrónica y soporte técnico para empresas y hogares.",
  keywords: [
    "desarrollo de software",
    "inteligencia artificial",
    "sistemas ERP",
    "desarrollo web",
    "integraciones API",
    "Nexora Technologies",
  ],
  authors: [{ name: "Nexora Technologies" }],
  creator: "Nexora Technologies",
  publisher: "Nexora Technologies",
  verification: {
    google: "google1c85fd30cea73cf4",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "Nexora Technologies",
    title: "Nexora Technologies | Software e inteligencia artificial",
    description:
      "Soluciones digitales, sistemas empresariales, automatización e inteligencia artificial para impulsar tu negocio.",
    locale: "es_DO",
    images: [
      {
        url: "/nexora-logo.png",
        alt: "Nexora Technologies",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Nexora Technologies",
    description:
      "Desarrollo de software, ERP, integraciones, inteligencia artificial y soporte tecnológico.",
    images: ["/nexora-logo.png"],
  },
  icons: {
    icon: [{ url: "/nexora-logo.png", type: "image/png" }],
    shortcut: ["/nexora-logo.png"],
    apple: [{ url: "/nexora-logo.png", type: "image/png" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
