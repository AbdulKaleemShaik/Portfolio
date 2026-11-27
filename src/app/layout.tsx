import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdul Kaleem Shaik | Software Engineer",
  description:
    "Software Engineer with nearly 2 years of experience building scalable REST APIs and full-stack features with the MERN stack (MongoDB, Express.js, React.js, Node.js). Specializing in Redis caching, JWT/RBAC security, microservices and AWS.",
  keywords: [
    "Abdul Kaleem Shaik",
    "Software Engineer",
    "Backend Developer",
    "MERN Stack Developer",
    "Node.js",
    "React",
    "Redux",
    "Full Stack",
    "MongoDB",
    "Redis",
    "AWS",
  ],
  authors: [{ name: "Abdul Kaleem Shaik" }],
  openGraph: {
    title: "Abdul Kaleem Shaik | Software Engineer",
    description:
      "Software Engineer specializing in scalable backend systems, REST APIs, and cloud deployments.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0f] text-white`}>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
