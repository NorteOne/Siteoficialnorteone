"use client";

import { createContext, useContext, useSyncExternalStore } from "react";
import type { MouseEvent, ReactNode } from "react";
import { isLocalPreview, QA_EVENT, readAttribution } from "@/lib/commercial-measurement";
import { getWhatsAppLink } from "@/lib/site-config";
import { contactClickEvent, contactWhatsAppMessage, readContactInstagram } from "./contact-content";
import type { ChallengeId, ContactPlacement } from "./contact-content";

const Origin = createContext(false);

function subscribe(notify: () => void) {
  window.addEventListener("popstate", notify);
  return () => window.removeEventListener("popstate", notify);
}

function snapshot() {
  return Boolean(readContactInstagram(window.location.search));
}

export function ContactWhatsAppContext({ children }: { children: ReactNode }) {
  const fromInstagram = useSyncExternalStore(subscribe, snapshot, () => false);
  return <Origin.Provider value={fromInstagram}>{children}</Origin.Provider>;
}

export function ContactWhatsApp({
  message, children, placement, challenge, className,
}: {
  message: string;
  children: ReactNode;
  placement: ContactPlacement;
  challenge?: ChallengeId;
  className: string;
}) {
  const fromInstagram = useContext(Origin);

  function measure(event: MouseEvent<HTMLAnchorElement>) {
    if (!event.nativeEvent.isTrusted || (event.type === "auxclick" ? event.button !== 1 : event.button !== 0)) return;
    if (!isLocalPreview(window.location.hostname)) return;
    const search = window.location.search;
    const detail = contactClickEvent(placement, challenge, search);
    if (detail) window.dispatchEvent(new CustomEvent(QA_EVENT, {
      detail: Object.freeze({ ...readAttribution(search), ...detail }),
    }));
  }

  return (
    <a
      href={getWhatsAppLink(contactWhatsAppMessage(message, fromInstagram))}
      target="_blank"
      rel="noopener noreferrer"
      data-contact-placement={placement}
      data-challenge-id={challenge}
      onClick={measure}
      onAuxClick={measure}
      className={className}
    >
      {children}
    </a>
  );
}
