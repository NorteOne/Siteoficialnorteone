"use client";

import { ArrowDown, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { CSSProperties, SyntheticEvent } from "react";
import { Container } from "@/components/ui/Container";
import { CINEMATIC_FADE_MS, useCinematicReel } from "./useCinematicReel";

const scenes = [
  { file: "varejo", label: "Comércio e varejo", copy: "Ligar o que gira no balcão ao que deve voltar para a prateleira.", desktop: "64% 52%", mobile: "64% 52%" },
  { file: "saude", label: "Saúde e clínicas", copy: "Acompanhar retornos sem misturar decisão clínica e trabalho administrativo.", desktop: "68% 49%", mobile: "66% 49%" },
  { file: "logistica", label: "Logística e distribuição", copy: "Decidir o que consolidar sem perder o prazo da entrega.", desktop: "68% 52%", mobile: "70% 53%" },
  { file: "agro", label: "Agronegócio", copy: "Comparar o consumo de insumos onde a média esconde diferenças.", desktop: "65% 56%", mobile: "64% 56%" },
  { file: "industria", label: "Indústria", copy: "Encontrar a origem do lote quando a liberação precisa esperar.", desktop: "69% 51%", mobile: "69% 52%" },
  { file: "servicos", label: "Empresas de serviços", copy: "Registrar a próxima revisão antes que termine o atendimento.", desktop: "67% 53%", mobile: "66% 53%" },
  { file: "gestao", label: "Gestão e inteligência empresarial", copy: "Dar autonomia à rotina sem abrir mão das decisões da direção.", desktop: "66% 52%", mobile: "66% 53%" },
] as const;

const widths = [400, 720, 1120, 1440];
const sizes = "(max-width: 639px) calc(100vw - 32px), 100vw";
const src = (file: string, width: number, ext: "avif" | "webp") => `/images/contextos-v7/${file}-${width}.${ext}`;
const srcSet = (file: string, ext: "avif" | "webp") => widths.map(w => `${src(file, w, ext)} ${w}w`).join(", ");

export function ContextosCinematicHero() {
  const { film, dispatch, isPaused, setPaused, setHovered, setHasFocus, reduced, hydrated, region,
    playing, ready, move, handleFocus, handleEnter, touchStart, touchEnd, touchCancel, capturePauseIntent, cancelPauseIntent, togglePause } = useCinematicReel(scenes, true);

  function decoded(e: SyntheticEvent<HTMLImageElement>, index: number) {
    const img = e.currentTarget;
    function reveal() { if (img.isConnected && img.complete && img.naturalWidth) ready(index); }
    if (typeof img.decode === "function") void img.decode().then(reveal, () => {
      if (!img.isConnected) return;
      setPaused(true);
      dispatch({ type: "failed", index });
    });
    else reveal();
  }

  function frame(index: number, pending: boolean) {
    const { file, desktop, mobile } = scenes[index];
    const first = index === 0 && !film.moved && !pending;
    return (
      <div key={file} className={`ctx-film-frame${pending ? " ctx-film-pending" : ""}${pending && film.fade ? " ctx-film-show" : ""}`}
        style={{ "--ctx-film-desktop": desktop, "--ctx-film-mobile": mobile } as CSSProperties}
        onTransitionEnd={pending ? (event) => {
          if (event.target === event.currentTarget && event.propertyName === "opacity") dispatch({ type: "commit", index });
        } : undefined}>
        <picture>
          <source type="image/avif" sizes={sizes} srcSet={srcSet(file, "avif")} />
          {/* These local derivatives are already processed; a second optimizer would duplicate the transfer. */}
          <img alt="" src={src(file, 720, "webp")} sizes={sizes} srcSet={srcSet(file, "webp")}
            loading="eager" decoding="async" fetchPriority={first ? "high" : pending ? "low" : undefined}
            onLoad={pending ? e => decoded(e, index) : undefined}
            onError={pending ? () => { setPaused(true); dispatch({ type: "failed", index }); } : undefined} />
        </picture>
      </div>
    );
  }

  return (
    <section ref={region} className="ctx-film" aria-labelledby="segmentos-hero-heading" data-testid="contextos-cine"
      data-cine-active={film.current + 1} data-cine-playing={playing}
      style={{ "--ctx-film-fade": `${CINEMATIC_FADE_MS}ms` } as CSSProperties}>
      {!film.moved && <link rel="preload" as="image" type="image/avif" imageSrcSet={srcSet(scenes[0].file, "avif")} imageSizes={sizes} fetchPriority="high" />}
      <div className="ctx-film-media" aria-hidden="true">
        {frame(film.current, false)}
        {film.incoming !== null && frame(film.incoming, true)}
        <div className="ctx-film-touch" onPointerDown={touchStart} onPointerUp={touchEnd}
          onPointerCancel={touchCancel} />
      </div>
      <Container className="ctx-film-copy">
        <p className="ctx-label">Contextos de negócio</p>
        <h1 id="segmentos-hero-heading">A realidade da sua empresa <span>é o ponto de partida.</span></h1>
        <p className="ctx-lead">O que atrasa um atendimento não é o mesmo que trava uma expedição. Veja onde software, automação, integrações ou dados podem ajudar em operações diferentes.</p>
        <a href="#variacoes-heading" className="ctx-link">
          Ver contextos de aplicação <ArrowDown aria-hidden="true" size={17} />
        </a>
      </Container>
      <Container className="ctx-film-footer">
        <div className="ctx-film-captions">
          {scenes.map((scene,index) => {
            const active = index === film.current;
            return <div key={scene.file} className="ctx-film-caption" aria-hidden={!active || undefined} data-active={active}>
              <p><span className="ctx-film-index" aria-hidden="true">{String(index + 1).padStart(2, "0")} / 07</span>
                <span className="sr-only">Contexto {index + 1} de {scenes.length}: </span>{scene.label}</p>
              <p>{scene.copy}</p>
            </div>;
          })}
        </div>
        <div className="ctx-film-controls" data-hydrated={hydrated} role="group" aria-label="Controles das cenas de Contextos"
          onFocusCapture={handleFocus} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setHasFocus(false); }}
          onPointerEnter={handleEnter} onPointerLeave={() => setHovered(false)}>
          <button type="button" aria-label="Cena anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" size={20} strokeWidth={1.6} /></button>
          <button type="button" aria-label="Próxima cena" onClick={() => move(1)}><ChevronRight aria-hidden="true" size={20} strokeWidth={1.6} /></button>
          <button type="button" disabled={reduced || !hydrated}
            aria-label={reduced ? "Reprodução automática desativada: movimento reduzido" : isPaused ? "Reproduzir cenas" : "Pausar cenas"}
            onPointerDown={capturePauseIntent} onPointerCancel={cancelPauseIntent} onClick={togglePause}>
            {isPaused || reduced ? <Play aria-hidden="true" size={15} strokeWidth={1.7} /> : <Pause aria-hidden="true" size={15} strokeWidth={1.7} />}
          </button>
        </div>
        <p className="ctx-film-credit">Cenas ilustrativas · imagens geradas</p>
        <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">{film.notice}</p>
      </Container>
    </section>
  );
}
