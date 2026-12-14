import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CampusConnect — Multi-Tenant College Website & Digital Admission Platform",
    template: "%s | CampusConnect",
  },
  description:
    "Every Institution. One Connected Digital Experience. A modern multi-tenant website, enquiry, and digital admission management platform for colleges and institutes.",
  keywords: [
    "CampusConnect",
    "college admission platform",
    "nursing institute website",
    "B.Ed college website",
    "multi-tenant education SaaS",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
