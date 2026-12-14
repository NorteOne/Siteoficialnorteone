import type { Metadata } from "next";
import { socialLocale } from "@/app/social-metadata";
import { CinematicHero } from "@/components/sections/CinematicHero";
import { CinematicNarrative } from "@/components/sections/CinematicNarrative";
import "./cinematic-hero.css";
import "./cinematic-narrative.css";

const homeTitle = "Norte One | Software, automação e estratégia empresarial";
const homeDescription =
  "De Sinop (MT), a Norte One desenvolve software sob medida, integra sistemas e aplica automação e IA a desafios de operação e crescimento.";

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
