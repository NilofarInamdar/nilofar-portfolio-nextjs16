import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Nilofar Inamdar · Full Stack Developer",
  description:
    "Full Stack Developer with 3+ years of experience building scalable React, React Native, Node.js & AWS applications. Based in Navi Mumbai, available for remote & onsite roles.",
  keywords: [
    "Nilofar Inamdar",
    "Full Stack Developer",
    "React Native Developer",
    "Node.js Developer",
    "AWS Developer",
    "Navi Mumbai",
    "Mograsys",
    "Remote Developer India",
  ],
  authors: [{ name: "Nilofar Firoj Inamdar" }],
  creator: "Nilofar Inamdar",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Nilofar Inamdar · Full Stack Developer",
    description:
      "Full Stack Developer with 3+ years experience in React, React Native, Node.js, AWS & CI/CD.",
    siteName: "Nilofar Inamdar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nilofar Inamdar · Full Stack Developer",
    description: "Full Stack Developer · React · React Native · Node.js · AWS · CI/CD",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Anti-flash: apply saved theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');if(t==='light')document.documentElement.classList.add('light');}catch(e){}` }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
