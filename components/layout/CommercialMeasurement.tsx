"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { isLocalPreview, trackCommercial, trackSolution } from "@/lib/commercial-measurement";
import { getWhatsAppLink, siteConfig } from "@/lib/site-config";

const whatsapp = new URL(getWhatsAppLink());

export function CommercialMeasurement() {
  const path = usePathname();

  useEffect(() => {
    trackCommercial("page_view");
  }, [path]);

  useEffect(() => {
    if (!isLocalPreview(window.location.hostname)) return;

    function onLink(event: MouseEvent) {
      if (!event.isTrusted || (event.type === "auxclick" ? event.button !== 1 : event.button !== 0)) return;
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) {
        const summary = event.target instanceof Element ? event.target.closest("summary") : null;
        const details = summary?.parentElement;
        if (event.type === "click" && !event.defaultPrevented && details instanceof HTMLDetailsElement && !details.open) {
          if (details.dataset.front) trackSolution("front", details.dataset.front);
          if (details.dataset.scenario) trackSolution("scenario", details.dataset.scenario);
        }
        return;
      }
      const url = new URL(anchor.href);
      const placement = anchor.closest("header") || anchor.dataset.measurement === "mobile-header" ? "header" : anchor.closest("footer") ? "footer" :
        anchor.dataset.event === "cta_hero_click" || anchor.dataset.measurement === "contact-hero"
          ? "hero" : anchor.dataset.measurement === "floating" ? "floating" : "main";

      if (url.origin === window.location.origin && anchor.dataset.solutionsLink &&
          (url.pathname === "/na-pratica" || url.pathname.startsWith("/solucoes/"))) {
        trackSolution("link", anchor.dataset.solutionsLink);
      }
      if (url.origin === window.location.origin && url.pathname === "/contato") {
        if (anchor.dataset.measurement === "calculator-contact") trackCommercial("calculator_contact_click");
        else trackCommercial("contact_cta_click", placement);
      } else if (anchor.getAttribute("href") === "#formulario-heading" && window.location.pathname === "/contato") {
        trackCommercial("contact_cta_click", placement);
      } else if (url.origin === whatsapp.origin && url.pathname === whatsapp.pathname) {
        // Contact-page links provide their own allowlisted attributes to the local QA channel.
        if (window.location.pathname === "/contato" && anchor.dataset.contactPlacement) return;
        if (anchor.dataset.solutionContact) {
          trackSolution("contact", anchor.dataset.solutionContact, anchor.dataset.solutionPlacement);
          return;
        }
        trackCommercial("whatsapp_click", placement);
      } else if (url.protocol === "mailto:" && url.pathname === siteConfig.contact.email) {
        trackCommercial("email_click", placement);
      }
    }

    // Capture once, before Next handles same-document navigation. Do not intercept links.
    document.addEventListener("click", onLink, true);
    document.addEventListener("auxclick", onLink, true);
    return () => {
      document.removeEventListener("click", onLink, true);
      document.removeEventListener("auxclick", onLink, true);
    };
  }, []);

  return null;
}
