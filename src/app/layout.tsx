import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { getLocale } from "next-intl/server";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Futurotek", template: "%s | Futurotek" },
  description: "Educational information about peptides and longevity research.",
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale().catch(() => "en");
  return (
    <html lang={locale} className={dmSans.variable}>
      <body className="antialiased min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
