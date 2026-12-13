"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { CSSProperties } from "react";
import { CINEMATIC_FADE_MS, useCinematicReel } from "./useCinematicReel";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

const scenes = [
  { file: "gestao", label: "Gestão e estratégia", copy: "Localizar o gargalo antes de decidir onde investir.", desktop: "60% 54%", mobile: "65% 53%" },
  { file: "logistica", label: "Logística e operações", copy: "Conectar pedido, estoque e expedição sem redigitação.", desktop: "57% 62%", mobile: "54% 65%" },
  { file: "comercio", label: "Comércio e varejo", copy: "Alinhar o que se vende ao que o estoque consegue entregar.", desktop: "70% 66%", mobile: "70% 60%" },
  { file: "saude", label: "Saúde e clínicas", copy: "Organizar agenda e atendimento sem perder a continuidade.", desktop: "68% 56%", mobile: "72% 51%" },
  { file: "agro", label: "Agronegócio", copy: "Aproximar o registro do campo da decisão de gestão.", desktop: "67% 53%", mobile: "66% 54%" },
  { file: "industria", label: "Indústria", copy: "Tirar a conferência manual do caminho de um fluxo que se repete.", desktop: "65% 55%", mobile: "69% 53%" },
  { file: "financeiro", label: "Serviços e inteligência financeira", copy: "Dar visibilidade a horas, custos e margem antes que virem surpresa.", desktop: "66% 55%", mobile: "69% 55%" },
] as const;
export function CinematicHero() {
  const { film, dispatch, isPaused, setPaused, setHovered, setHasFocus, reduced, hydrated, region,
    playing, ready, move, handleFocus, handleEnter, touchStart, touchEnd, touchCancel, capturePauseIntent, cancelPauseIntent, togglePause } = useCinematicReel(scenes);

  function renderFrame(index: number, pending: boolean) {
    const scene = scenes[index];
    return (
      <div key={scene.file} className={pending ? `film-frame film-pending${film.fade ? " film-show" : ""}` : "film-frame"}
        style={{ "--film-desktop-position": scene.desktop, "--film-mobile-position": scene.mobile } as CSSProperties}
        onTransitionEnd={pending ? (event) => {
          if (event.target === event.currentTarget && event.propertyName === "opacity") dispatch({ type: "commit", index });
        } : undefined}>
        <Image
          src={`/images/cinematic/${scene.file}.webp`}
          alt=""
          fill
          sizes="100vw"
          quality={scene.file === "financeiro" || scene.file === "industria" ? 84 : 75}
          preload={index === 0 && !film.moved && !pending}
          loading={index === 0 && !film.moved && !pending ? undefined : "eager"}
          fetchPriority={pending ? "low" : undefined}
          onLoad={pending ? () => ready(index) : undefined}
          onError={pending ? () => { setPaused(true); dispatch({ type: "failed", index }); } : undefined}
        />
      </div>
    );
  }

  return (
    <section ref={region} aria-labelledby="gold-home-heading" className="film-hero" style={{ "--film-fade": `${CINEMATIC_FADE_MS}ms` } as CSSProperties}
      data-testid="cine-hero" data-cine-active={film.current + 1} data-cine-playing={playing}
      onFocusCapture={handleFocus} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false); }}>
      <div className="film-film" aria-hidden="true">
        {renderFrame(film.current, false)}
        {film.incoming !== null && renderFrame(film.incoming, true)}
      </div>
      <div className="film-veil" aria-hidden="true" />
      <div className="film-swipe" aria-hidden="true" onPointerDown={touchStart} onPointerUp={touchEnd}
        onPointerCancel={touchCancel} />
      <Container className="film-hero-inner">
        <div className="film-hero-copy">
          <p className="film-eyebrow">Estratégia &amp; tecnologia · Sinop, MT</p>
          <h1 id="gold-home-heading">Decisões mais inteligentes.{" "}<span>Operações mais fortes.</span></h1>
          <p className="film-lead">Identificamos onde sua empresa perde receita, margem e controle. Do diagnóstico à execução, melhoramos processos e usamos tecnologia quando ela faz sentido.</p>
          <div className="film-actions">
            <Button href="/contato" variant="accent" size="lg" data-event="cta_hero_click">
              {siteConfig.primaryCta}
            </Button>
            <Link href="/como-trabalhamos" className="film-method">
              Conhecer o método <ArrowDownRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
        <div className="film-bar">
          <div className={hydrated ? "film-controls" : "film-controls film-unready"} role="group" aria-label="Controles das cenas ilustrativas"
            onPointerEnter={handleEnter} onPointerLeave={() => setHovered(false)}>
            <button type="button" className="film-control" aria-label="Cena anterior" title="Cena anterior" onClick={() => move(-1)}>
              <ChevronLeft size={19} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button type="button" className="film-control" aria-label="Próxima cena" title="Próxima cena" onClick={() => move(1)}>
              <ChevronRight size={19} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <button type="button" className="film-control" disabled={reduced || !hydrated}
              aria-label={reduced ? "Reprodução automática desativada: movimento reduzido" : isPaused ? "Reproduzir cenas" : "Pausar cenas"}
              title={reduced ? "Movimento reduzido" : isPaused ? "Reproduzir cenas" : "Pausar cenas"}
              onPointerDown={capturePauseIntent}
              onPointerCancel={cancelPauseIntent}
              onClick={togglePause}>
              {isPaused || reduced ? <Play size={14} strokeWidth={1.7} aria-hidden="true" /> : <Pause size={14} strokeWidth={1.7} aria-hidden="true" />}
            </button>
          </div>
          <div className="film-caption-stack">
            {scenes.map((scene, index) => {
              const current = index === film.current;
              return <div key={scene.file} className={current ? "film-caption" : "film-caption film-caption-reserve"}
                data-testid={current ? "cine-caption" : undefined} aria-hidden={!current ? true : undefined}>
                <p className="film-scene-title"><span aria-hidden="true">{String(index + 1).padStart(2, "0")} / 07</span><span className="sr-only">Cena {index + 1} de {scenes.length}: </span> {scene.label}</p>
                <p className="film-scene-copy">{scene.copy}</p>
              </div>;
            })}
          </div>
          <p className="film-credit">Cenas ilustrativas · imagens geradas</p>
        </div>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{film.notice}</p>
      </Container>
    </section>
  );
}
