"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent, trackWhatsAppClick } from "../lib/analytics";

type TrackedCtaProps = {
  href: string;
  children: ReactNode;
  className?: string;
  location: string;
  kind?: "internal" | "whatsapp";
};

export function TrackedCta({
  href,
  children,
  className,
  location,
  kind = "internal",
}: TrackedCtaProps) {
  function handleClick() {
    if (kind === "whatsapp") {
      trackWhatsAppClick(location);
      return;
    }

    trackEvent("cta_click", {
      event_category: "cta",
      event_label: location,
      destination: href,
    });
  }

  if (kind === "whatsapp") {
    return (
      <a href={href} className={className} onClick={handleClick} data-analytics-event="handled">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
