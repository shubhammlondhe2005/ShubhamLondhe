import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://shubhamlondhe.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Shubham Londhe | Aspiring AI/ML Engineer",
  description:
    "Portfolio of Shubham Londhe, a B.Tech Computer Science (AI & ML) student focused on Python, Artificial Intelligence, Machine Learning, Data Analysis and real-world AI applications.",
  keywords: [
    "Shubham Londhe",
    "AI ML Engineer",
    "Machine Learning Portfolio",
    "Python Developer",
    "JSPM University",
  ],
  authors: [{ name: "Shubham Londhe" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Shubham Londhe | Aspiring AI/ML Engineer",
    description:
      "B.Tech Computer Science (AI & ML) student focused on Python, Machine Learning, NLP and data-driven problem solving.",
    url: SITE_URL,
    siteName: "Shubham Londhe",
    images: ["/images/profile.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Shubham Londhe | Aspiring AI/ML Engineer",
    description:
      "B.Tech Computer Science (AI & ML) student focused on Python, Machine Learning, NLP and data-driven problem solving.",
    images: ["/images/profile.jpg"],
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
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-ink text-foam antialiased font-body">
        {children}
      </body>
    </html>
  );
}
