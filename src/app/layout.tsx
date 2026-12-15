import type { Metadata, Viewport } from "next";
import { Tajawal, Inter } from "next/font/google";
import "./globals.css";
import AccountSync from "@/components/AccountSync";
import LoginGate from "@/components/LoginGate";
import BottomNav from "@/components/BottomNav";
import { accountsEnabled } from "@/auth";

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
  title: "مساري | منصة التوجيه الأولى بالمغرب",
  description: "اكتشف ميولك، احسب نقطة الانتقاء وقارن المدارس والكليات المغربية بعد البكالوريا.",
};

export const viewport: Viewport = { viewportFit: "cover" };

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
      </body>
    </html>
  );
}
