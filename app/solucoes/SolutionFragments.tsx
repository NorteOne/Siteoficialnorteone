"use client";
import { useEffect } from "react";

export function SolutionFragments() {
  useEffect(() => {
    function reveal() {
      const target = document.getElementById(location.hash.slice(1));
      if (!(target instanceof HTMLDetailsElement) || (!target.hasAttribute("data-front") && !target.hasAttribute("data-scenario"))) return;
      const wasClosed = !target.open;
      target.open = true;
      if (wasClosed && target.id !== "atendimento-inteligente") target.scrollIntoView({ block: "start" });
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  return null;
}
