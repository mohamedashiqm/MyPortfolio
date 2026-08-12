import type { Metadata } from "next";
import { Cinzel, Outfit } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohamed Ashiq M | AI & Data Science Student",
  description:
    "Portfolio of Mohamed Ashiq M, a B.E. Artificial Intelligence and Data Science student interested in Artificial Intelligence, Machine Learning, Data Science and software development.",
  keywords: [
    "Mohamed Ashiq M",
    "AI Data Science Student",
    "Machine Learning",
    "Data Science",
    "Portfolio",
  ],
  authors: [{ name: "Mohamed Ashiq M" }],
  creator: "Mohamed Ashiq M",
  openGraph: {
    title: "Mohamed Ashiq M | AI & Data Science Student",
    description:
      "Portfolio of Mohamed Ashiq M — AI & Data Science student exploring projects and research in ML and software development.",
    url: "",
    siteName: "Mohamed Ashiq Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Ashiq M | AI & Data Science Student",
    description:
      "Portfolio of Mohamed Ashiq M — AI & Data Science student exploring projects and research in ML and software development.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohamed Ashiq M",
    jobTitle: "AI & Data Science Student",
    url: "",
    email: "",
    sameAs: ["https://github.com/mohamedashiqm"],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Noorul Islam Centre for Higher Education",
    },
    knowsAbout: ["Artificial Intelligence", "Machine Learning", "Data Science"],
  };

  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${outfit.variable} scroll-smooth`}
    >
      <head>
        <meta name="theme-color" content="#070A13" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-luxuryDark text-luxuryTextPrimary font-sans antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
