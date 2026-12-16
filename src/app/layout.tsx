import type { Metadata, Viewport } from "next";
import { Tajawal, Inter } from "next/font/google";
import "./globals.css";
import AccountSync from "@/components/AccountSync";
import LoginGate from "@/components/LoginGate";
import BottomNav from "@/components/BottomNav";
import SiteAnalytics from "@/components/SiteAnalytics";
import { accountsEnabled } from "@/auth";
import { pageMeta, SITE_NAME, SITE_URL } from "@/lib/seo";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMeta({
    title: "مساري | منصة التوجيه الأولى بالمغرب",
    description: "اكتشف ميولك، احسب نقطة الانتقاء وقارن المدارس والكليات المغربية بعد البكالوريا. مجاني وبدون تسجيل.",
    path: "/",
  }),
  applicationName: SITE_NAME,
  // Google Search Console ownership (public value, not a secret).
  verification: { google: "12UJzuJUwayDf0d7qSJBn6SOrl0l5Ghed5cvSMSP3WA" },
};

export const viewport: Viewport = { viewportFit: "cover", colorScheme: "light", themeColor: "#1e3a8a" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${tajawal.variable} ${inter.variable} h-full antialiased`}
    >
      {/* pb: room for the mobile bottom navigation */}
      <body className="min-h-full flex flex-col font-sans pb-[calc(4rem+env(safe-area-inset-bottom))] xl:pb-0 print:pb-0">
        {children}
        <BottomNav />
        <LoginGate accountsEnabled={accountsEnabled} />
        <AccountSync />
        <SiteAnalytics />
      </body>
    </html>
  );
}
