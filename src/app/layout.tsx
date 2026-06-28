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
  title: "Dhruv Dhuliya | Full-Stack Software Developer",
  description:
    "Portfolio of Dhruv Dhuliya — Full-Stack Software Developer with 5+ years of experience in React.js, Next.js, Node.js, Nest.js and scalable web applications.",
  keywords: [
    "Dhruv Dhuliya",
    "Full-Stack Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "Software Developer",
    "Ahmedabad",
  ],
  authors: [{ name: "Dhruv Dhuliya" }],
  openGraph: {
    title: "Dhruv Dhuliya | Full-Stack Software Developer",
    description:
      "Full-Stack Developer with 5+ years of experience building scalable web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.add('light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full">
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="grid-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
