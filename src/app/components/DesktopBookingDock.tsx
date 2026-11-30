"use client";

import { useEffect, useRef, useState } from "react";
import type { Tour } from "../data/tours";
import { BookingWidget } from "./BookingWidget";

type DesktopBookingDockProps = {
  tour: Tour;
};

export function DesktopBookingDock({ tour }: DesktopBookingDockProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const triggerButton = triggerRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = previousOverflow;
      triggerButton?.focus();
    };
  }, [isOpen]);

  return (
    <div className="hidden lg:block">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed right-0 top-1/2 z-40 -translate-y-1/2 rounded-l-2xl bg-[#132028] px-3 py-5 text-sm font-black text-white shadow-2xl ring-1 ring-white/15 transition hover:bg-[#213946] focus:outline-none focus:ring-2 focus:ring-[#e8b86f]"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <span className="block [writing-mode:vertical-rl]">Price &amp; Enquiry</span>
      </button>

      {isOpen ? (
        <div ref={dialogRef} className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`Enquire about ${tour.title}`}>
          <button
            type="button"
            className="absolute inset-0 h-full w-full bg-slate-950/50 backdrop-blur-[2px]"
            onClick={() => setIsOpen(false)}
            aria-label="Close booking panel"
          />
          <aside className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-slate-50 p-4 shadow-2xl sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-brand-terracotta">Private tour enquiry</p>
                <p className="mt-1 text-sm font-bold text-slate-700">From &euro;{tour.startingPrice} per person</p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setIsOpen(false)}
                className="min-h-11 rounded-full border border-slate-300 bg-white px-4 text-sm font-black text-slate-800 hover:border-brand-terracotta hover:text-brand-terracotta"
              >
                Close
              </button>
            </div>
            <BookingWidget tour={tour} idPrefix="desktop-dock" />
          </aside>
        </div>
      ) : null}
    </div>
  );
}
