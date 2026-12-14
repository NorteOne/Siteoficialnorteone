import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { getWhatsAppLink } from "@/lib/site-config";
import { fronts, generalSolutionMessage, type SolutionFront } from "./solution-content";

export function SolutionContact({ front, children, className, placement = "main" }: {
  front?: SolutionFront;
  children: ReactNode;
  className?: string;
  placement?: "hero" | "main";
}) {
  const message = fronts.find((entry) => entry.id === front)?.message ?? generalSolutionMessage;
  return <a className={className} href={getWhatsAppLink(message)}
    data-solution-primary={placement === "hero" ? "" : undefined}
    data-solution-contact={front ?? "general"} data-solution-placement={placement}
    target="_blank" rel="noopener noreferrer">
    {children}{!(typeof children === "string" && children.includes("WhatsApp")) && <span className="sr-only"> pelo WhatsApp</span>} <ArrowUpRight size={17} aria-hidden="true" />
  </a>;
}
