import "./globals.css";
import { ReactNode } from "react";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap"
});

export const metadata = {
  title: "Cortex | ERP Implementation & Digital Transformation",
  description: "Leading ERP implementation partner. Design, implement and optimize ERP systems to streamline operations, improve visibility and enable scalable growth.",
  keywords: "ERP implementation, ERP consulting, digital transformation, enterprise resource planning, system integration, business process optimization",
  authors: [{ name: "Cortex" }],
  creator: "Cortex",
  publisher: "Cortex",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cortexerp.com",
    title: "Cortex | ERP Implementation & Digital Transformation",
    description: "Leading ERP implementation partner. Design, implement and optimize ERP systems to streamline operations, improve visibility and enable scalable growth.",
    siteName: "Cortex",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cortex | ERP Implementation & Digital Transformation",
    description: "Leading ERP implementation partner. Design, implement and optimize ERP systems to streamline operations.",
    creator: "@cortexerp",
  },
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
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Cortex",
    url: "https://cortexerp.com",
    logo: "https://cortexerp.com/cortex-logo.svg",
    description: "Leading ERP implementation partner for digital transformation and operational excellence",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-555-123-4567",
      contactType: "customer service",
      email: "contact@cortexerp.com",
      areaServed: "Worldwide",
      availableLanguage: "English",
    },
    sameAs: [
      "https://twitter.com/cortexerp",
      "https://linkedin.com/company/cortexerp",
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${poppins.className} bg-[#000814] text-gray-100`}>
        <div className="group relative min-h-dvh">
          {children}
        </div>
      </body>
    </html>
  );
}
