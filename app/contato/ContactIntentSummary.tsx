"use client";

import type { MouseEvent, ReactNode } from "react";
import { isLocalPreview, QA_EVENT, readAttribution } from "@/lib/commercial-measurement";
import { contactIntentExpandEvent, type ContactIntentId } from "./contact-content";

export function ContactIntentSummary({ intent, className, children }: {
  intent: ContactIntentId;
  className: string;
  children: ReactNode;
}) {
  function measure(event: MouseEvent<HTMLElement>) {
    // A native activation, including Enter/Space, runs before details toggles.
    if (!event.nativeEvent.isTrusted || event.defaultPrevented ||
        !(event.currentTarget.parentElement instanceof HTMLDetailsElement) ||
        event.currentTarget.parentElement.open || !isLocalPreview(window.location.hostname)) return;
    const search = window.location.search;
    const detail = contactIntentExpandEvent(intent, search);
    if (detail) window.dispatchEvent(new CustomEvent(QA_EVENT, {
      detail: Object.freeze({ ...readAttribution(search), ...detail }),
    }));
  }

  return <summary className={className} onClick={measure}>{children}</summary>;
}
