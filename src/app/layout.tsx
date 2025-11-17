import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import ThemeRegistry from "@/components/common/ThemeRegistry";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

export const metadata: Metadata = {
  title: "タケヤ電機株式会社 | 香川県の家電販売・リフォーム",
  description: "香川県の地域密着型家電販売店。家電からリフォームまで、お客様の「運命の1台」をお届けします。創業70周年。",
  openGraph: {
    title: "タケヤ電機株式会社",
    description: "運命の1台、届けます。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={notoSansJP.variable}>
        <ThemeRegistry>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeRegistry>
      </body>
    </html>
  );
}
