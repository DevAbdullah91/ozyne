import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ozynesolutions.com"),
  title: "Ozyne Solutions | Digital Platforms, Custom Software & AI Systems",
  description:
    "Ozyne Solutions builds web platforms, mobile apps, custom software, AI automation agents, and Vault ERP for startups and enterprises.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Ozyne Solutions | Digital Platforms, Custom Software & AI Systems",
    description:
      "Product engineering, Vault ERP, web & mobile platforms, and AI automation built in two-week sprints.",
    url: "https://ozynesolutions.com",
    siteName: "Ozyne Solutions",
    type: "website",
  },
  icons: {
    icon: "/images/ozyne-logo-mark.png",
    apple: "/images/ozyne-logo-mark.png",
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
      className={`${jakartaSans.variable} ${display.variable} antialiased`}
    >
      <body className="bg-off-white text-ink font-sans selection:bg-accent selection:text-black-deep">
        {children}
      </body>
    </html>
  );
}
