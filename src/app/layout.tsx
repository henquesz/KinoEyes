import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilmProgress from "@/components/FilmProgress";
import PageTransition from "@/components/PageTransition";

const fraunces = localFont({
  variable: "--font-fraunces",
  display: "swap",
  src: [
    {
      path: "./fonts/Fraunces.ttf",
      style: "normal",
      weight: "300 600",
    },
    {
      path: "./fonts/Fraunces-Italic.ttf",
      style: "italic",
      weight: "300 600",
    },
  ],
});

const spaceGrotesk = localFont({
  variable: "--font-space",
  display: "swap",
  src: [
    {
      path: "./fonts/SpaceGrotesk.ttf",
      style: "normal",
      weight: "400 700",
    },
  ],
});

export const metadata: Metadata = {
  // TODO: troque pela URL final do site quando publicar (Vercel ou domínio próprio)
  metadataBase: new URL("https://rafaelaneves.com"),
  title: "Rafaela Neves — Fotógrafa | Editorial & Documental",
  description:
    "Portfólio de Rafaela Neves, fotógrafa editorial e documental em São Paulo. Retrato, rua e o cotidiano registrados em quadro.",
  keywords: [
    "Rafaela Neves",
    "fotografia",
    "fotógrafa São Paulo",
    "fotografia documental",
    "fotografia editorial",
    "fotografia de rua",
  ],
  openGraph: {
    title: "Rafaela Neves — Fotógrafa | Editorial & Documental",
    description:
      "Portfólio de Rafaela Neves, fotógrafa editorial e documental em São Paulo.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${spaceGrotesk.variable} h-full`}
    >
      <body className="min-h-full bg-ink text-bone antialiased">
        <Preloader />
        <div className="grain" />
        <div className="vignette" />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <FilmProgress />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
