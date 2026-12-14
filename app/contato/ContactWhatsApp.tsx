"use client";

import type { MouseEvent, ReactNode } from "react";
import { isLocalPreview, QA_EVENT, readAttribution } from "@/lib/commercial-measurement";
import { getWhatsAppLink } from "@/lib/site-config";
import { contactClickEvent, contactWhatsAppMessage } from "./contact-content";
import type { ContactIntentId, ContactPlacement } from "./contact-content";

export function ContactWhatsApp({
  message, children, placement, intent, className,
}: {
  message: string;
  children: ReactNode;
  placement: ContactPlacement;
  intent?: ContactIntentId;
  className: string;
}) {
  function measure(event: MouseEvent<HTMLAnchorElement>) {
    if (!event.nativeEvent.isTrusted || (event.type === "auxclick" ? event.button !== 1 : event.button !== 0)) return;
    if (!isLocalPreview(window.location.hostname)) return;
    const search = window.location.search;
    const detail = contactClickEvent(placement, intent, search);
    if (detail) window.dispatchEvent(new CustomEvent(QA_EVENT, {
      detail: Object.freeze({ ...readAttribution(search), ...detail }),
    }));
  }

  return (
    <a
      href={getWhatsAppLink(contactWhatsAppMessage(message))}
      target="_blank"
      rel="noopener noreferrer"
      data-contact-placement={placement}
      data-intent-id={intent}
      onClick={measure}
      onAuxClick={measure}
      className={className}
    >
      {children}
    </a>
  );
}
