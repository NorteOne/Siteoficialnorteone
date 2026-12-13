import type { Metadata } from "next";
import { socialLocale } from "@/app/social-metadata";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { CinematicNarrative } from "@/components/sections/CinematicNarrative";
import "./cinematic-hero.css";
import "./cinematic-narrative.css";

const homeTitle = "Norte One | Consultoria tecnológica e eficiência operacional";
const homeDescription =
  "Em Sinop (MT), a Norte One diagnostica gargalos e melhora operações com processos, automação, integração ou software sob medida, conforme a necessidade.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    ...socialLocale,
    type: "website",
    url: "/",
    title: homeTitle,
    description: homeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
  },
};

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <CinematicNarrative />
    </>
  );
}
