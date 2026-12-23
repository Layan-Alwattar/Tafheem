import type { Metadata } from "next";
import {
  Amiri,
  Inter,
  Playfair_Display,
  Source_Serif_4,
} from "next/font/google";
import Header from "@/components/Header";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getI18n } from "@/i18n/server";
import { ThemeProvider } from "@/theme/ThemeProvider";
import { getTheme } from "@/theme/server";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
  adjustFontFallback: false,
});
const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-amiri",
  display: "swap",
});
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-source-serif",
  display: "swap",
  adjustFontFallback: false,
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return { title: t.meta.title, description: t.meta.description };
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { locale, dir, t } = await getI18n();
  const theme = await getTheme();

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${inter.variable} ${playfair.variable} ${amiri.variable} ${sourceSerif.variable} h-full bg-brand-parchment${theme === "dark" ? " dark" : ""}`}
    >
      <head>
        {/* Icon font: not available through next/font, so loaded as a stylesheet */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <link rel="icon" href="./tafheem_icon.svg" type="image/svg+xml" />
      </head>
      <body className="min-h-screen bg-brand-parchment font-body-md text-on-surface antialiased">
        <ThemeProvider theme={theme}>
          <I18nProvider locale={locale} dictionary={t}>
            <Header />
            {/* pt matches the fixed 50px header; pages place their own container so sections can run edge to edge */}
            <main className="pt-[50px] pb-16">{children}</main>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
