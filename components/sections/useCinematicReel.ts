"use client";

import { useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore } from "react";
import type { FocusEvent, PointerEvent } from "react";

// Time from the start of one dissolve to the start of the next.
const CYCLE = 3200;
export const CINEMATIC_FADE_MS = 1200;
// Prepare only the next frame after the current fade settles, off the critical path.
const PREPARE_LEAD = 900;
const MANUAL_DELAY = 12000;

type Film = {
  current: number;
  incoming: number | null;
  fade: boolean;
  decoded: boolean;
  startAt: number | null;
  moved: boolean;
  manual: boolean;
  notice: string;
};
type Action =
  | { type: "load"; delta: number; manual: boolean; startAt?: number }
  | { type: "decoded"; index: number }
  | { type: "ready"; index: number }
  | { type: "commit"; index: number }
  | { type: "failed"; index: number }
  | { type: "interrupt" };
const opening: Film = { current: 0, incoming: null, fade: false, decoded: false, startAt: null, moved: false, manual: false, notice: "" };

function reduceReel(scenes: readonly SceneMessage[], state: Film, action: Action): Film {
  switch (action.type) {
    case "interrupt":
      return state.incoming !== null && !state.manual ? { ...state, incoming: null, fade: false, decoded: false, startAt: null } : state;
    case "load": {
      if (state.incoming !== null && (!action.manual || state.manual)) return state;
      return { ...state, incoming: (state.current + action.delta + scenes.length) % scenes.length, fade: false, decoded: false, startAt: action.startAt ?? null, manual: action.manual, notice: "" };
    }
    case "decoded":
      return state.incoming === action.index ? { ...state, decoded: true } : state;
    case "ready":
      return state.incoming === action.index ? { ...state, fade: true } : state;
    case "commit":
      if (state.incoming !== action.index || !state.fade) return state;
      return { current: action.index, incoming: null, fade: false, decoded: false, startAt: null, moved: true, manual: false,
        notice: state.manual ? `Cena ${action.index + 1} de ${scenes.length}. ${scenes[action.index].label}. ${scenes[action.index].copy}` : "" };
    case "failed":
      if (state.incoming !== action.index) return state;
      return { ...state, incoming: null, fade: false, decoded: false, startAt: null, notice: "A próxima cena não carregou. A cena atual foi mantida." };
  }
}

const reducedQuery = "(prefers-reduced-motion: reduce)";
function getReduced() { return window.matchMedia(reducedQuery).matches; }
function onReduced(callback: () => void) {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}
function onVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}
const getVisible = () => document.visibilityState === "visible";
const yes = () => true;
const no = () => false;
const noop = () => () => {};

type SceneMessage = { label: string; copy: string };

export function useCinematicReel(scenes: readonly SceneMessage[], explicitResume = false) {
  const [film, dispatch] = useReducer((state: Film, action: Action) => reduceReel(scenes, state, action), opening);
  const [isInView, setInView] = useState(false);
  const [isPaused, setPaused] = useState(false);
  const [isHovered, setHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [manualDelay, setManualDelay] = useState(false);
  const lastAutoStart = useRef<number | null>(null);
  const resumeTimer = useRef<number | undefined>(undefined);
  const touch = useRef<{ x: number; y: number; id: number } | null>(null);
  const reduced = useSyncExternalStore(onReduced, getReduced, yes);
  const documentVisible = useSyncExternalStore(onVisibility, getVisible, no);
  const hydrated = useSyncExternalStore(noop, yes, no);
  const region = useRef<HTMLElement>(null);
  const pointerIntent = useRef<boolean | null>(null);
  const playing = hydrated && !reduced && !isPaused && !isHovered && !hasFocus && !manualDelay && documentVisible && isInView;

  useEffect(() => {
    const element = region.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && entry.intersectionRatio >= 0.12;
      setInView(visible);
      if (!visible) dispatch({ type: "interrupt" });
    }, { threshold: 0.12 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const interruptHidden = () => { if (!getVisible()) dispatch({ type: "interrupt" }); };
    document.addEventListener("visibilitychange", interruptHidden);
    return () => {
      document.removeEventListener("visibilitychange", interruptHidden);
      window.clearTimeout(resumeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!playing) {
      lastAutoStart.current = null;
      return;
    }
    if (film.incoming !== null) return;
    const now = performance.now();
    const startAt = (lastAutoStart.current ?? now) + CYCLE;
    const timeout = window.setTimeout(() => {
      dispatch({ type: "load", delta: 1, manual: false, startAt });
    }, Math.max(0, startAt - now - PREPARE_LEAD));
    return () => window.clearTimeout(timeout);
  }, [playing, film.incoming]);

  useEffect(() => {
    if (film.incoming === null || !film.decoded || film.fade) return;
    if (!film.manual && !playing) return;
    const index = film.incoming;
    const begin = () => {
      if (!film.manual) lastAutoStart.current = performance.now();
      dispatch({ type: "ready", index });
    };
    const remaining = film.startAt === null ? 0 : film.startAt - performance.now();
    if (remaining > 0) {
      const timeout = window.setTimeout(begin, remaining);
      return () => window.clearTimeout(timeout);
    }
    if (reduced) { begin(); return; }
    let frame = window.requestAnimationFrame(() => { frame = window.requestAnimationFrame(begin); });
    return () => window.cancelAnimationFrame(frame);
  }, [film.incoming, film.decoded, film.fade, film.manual, film.startAt, playing, reduced]);

  useEffect(() => {
    // A changed system preference must also discard an already prepared auto frame.
    if (reduced) dispatch({ type: "interrupt" });
  }, [reduced]);

  useEffect(() => {
    if (film.incoming === null || !film.fade) return;
    const index = film.incoming;
    const timeout = window.setTimeout(() => dispatch({ type: "commit", index }), reduced ? 0 : CINEMATIC_FADE_MS + 100);
    return () => window.clearTimeout(timeout);
  }, [film.incoming, film.fade, reduced]);

  useEffect(() => {
    if (film.incoming === null || film.decoded || film.fade) return;
    const index = film.incoming;
    const timeout = window.setTimeout(() => {
      setPaused(true);
      dispatch({ type: "failed", index });
    }, 9000);
    return () => window.clearTimeout(timeout);
  }, [film.incoming, film.decoded, film.fade]);

  const ready = useCallback((index: number) => {
    dispatch({ type: "decoded", index });
  }, []);

  function move(delta: number) {
    window.clearTimeout(resumeTimer.current);
    if (explicitResume) setPaused(true);
    else {
      setManualDelay(true);
      resumeTimer.current = window.setTimeout(() => setManualDelay(false), MANUAL_DELAY);
    }
    dispatch({ type: "load", delta, manual: true });
  }
  function handleFocus(event: FocusEvent<HTMLElement>) {
    if (explicitResume) setPaused(true);
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setHasFocus(true);
      dispatch({ type: "interrupt" });
    } else if (event.target !== event.relatedTarget) {
      setHasFocus(true);
      dispatch({ type: "interrupt" });
    }
  }
  function handleEnter(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse") {
      setHovered(true);
      dispatch({ type: "interrupt" });
    }
  }
  function touchStart(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    touch.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    setHovered(true);
    dispatch({ type: "interrupt" });
  }
  function touchEnd(event: PointerEvent<HTMLDivElement>) {
    const start = touch.current;
    if (!start || start.id !== event.pointerId) return;
    touch.current = null;
    setHovered(false);
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= 44 && Math.abs(x) > Math.abs(y) * 1.35) move(x < 0 ? 1 : -1);
  }

  function touchCancel() {
    touch.current = null;
    setHovered(false);
  }
  function capturePauseIntent() { pointerIntent.current = !isPaused; }
  function cancelPauseIntent() { pointerIntent.current = null; }

  function togglePause() {
    const pause = pointerIntent.current ?? !isPaused;
    pointerIntent.current = null;
    setPaused(pause);
    if (pause) dispatch({ type: "interrupt" });
    else {
      window.clearTimeout(resumeTimer.current);
      setManualDelay(false);
      setHovered(false);
      setHasFocus(false);
    }
  }

  return { film, dispatch, isPaused, setPaused, setHovered, setHasFocus, reduced, hydrated,
    region, playing, ready, move, handleFocus, handleEnter, touchStart, touchEnd, touchCancel, capturePauseIntent, cancelPauseIntent, togglePause };
}
