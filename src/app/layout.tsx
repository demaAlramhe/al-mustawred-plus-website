import type { Metadata } from "next";
import { Cormorant_Garamond, Heebo, Tajawal } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
});

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heebo",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "المستورد+ | بناء مشاريع وتجهيز محلات بسعر المستورد",
  description:
    "المستورد+ يساعدك تبني مشروعك من الصفر أو تجهّز محلك ببضاعة ومعدات بسعر نهائي واصل. تواصل معنا عبر واتساب.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${tajawal.variable} ${heebo.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
