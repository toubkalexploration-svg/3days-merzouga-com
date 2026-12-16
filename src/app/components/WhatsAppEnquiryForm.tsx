"use client";

import type { FormEvent, ReactNode } from "react";
import { createWhatsAppUrl } from "../data/contact";
import { trackEvent, trackWhatsAppClick } from "../lib/analytics";

type WhatsAppEnquiryFormProps = {
  children: ReactNode;
  className?: string;
};

export function WhatsAppEnquiryForm({ children, className }: WhatsAppEnquiryFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const tour = formData.get("Tour")?.toString().trim() || "Custom Morocco desert tour";
    const message = [
      "Hello 3 Days Merzouga Team,",
      "",
      "I would like to check availability and request a quote.",
      "",
      `Full name: ${formData.get("Name") || ""}`,
      `Email: ${formData.get("Email") || "Not provided"}`,
      `WhatsApp: ${formData.get("WhatsApp") || "Not provided"}`,
      `Preferred date: ${formData.get("Date") || "To be confirmed"}`,
      `Tour: ${tour}`,
      `Travelers: ${formData.get("Travelers") || "Not specified"}`,
      `Pickup location: ${formData.get("Pickup location") || "To be confirmed"}`,
      `Camp request: ${formData.get("Camp preference") || "Included luxury camp"}`,
      "",
      "Tour request and questions:",
      `${formData.get("Message") || "None"}`,
    ].join("\n");

    trackEvent("enquiry_prepared", {
      event_category: "contact",
      event_label: "contact_form",
      tour,
    });
    trackWhatsAppClick("contact_form_submit");
    window.location.href = createWhatsAppUrl(message);
  }

  return (
    <form className={className} onSubmit={handleSubmit}>
      {children}
    </form>
  );
}
