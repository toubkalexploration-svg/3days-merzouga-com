"use client";

import { useMemo, useState } from "react";
import { contactEmail, createWhatsAppUrl } from "../data/contact";
import type { Tour } from "../data/tours";
import { getPriceForGroup } from "../data/tours";
import { trackEmailClick, trackInquiryPrepared, trackWhatsAppClick } from "../lib/analytics";

type BookingWidgetProps = {
  tour: Tour;
  idPrefix?: string;
};

export function BookingWidget({ tour, idPrefix = "booking" }: BookingWidgetProps) {
  const [peopleInput, setPeopleInput] = useState("2");
  const people = useMemo(() => {
    const parsed = Math.max(2, Number.parseInt(peopleInput, 10) || 2);
    return tour.maximumGroupSize ? Math.min(parsed, tour.maximumGroupSize) : parsed;
  }, [peopleInput, tour.maximumGroupSize]);
  const tier = useMemo(() => getPriceForGroup(tour, people), [people, tour]);
  const total = tier.pricePerPerson * people;
  const whatsappUrl = createWhatsAppUrl(
    `Hello 3 Days Merzouga, I am interested in the ${tour.title} (${tour.departureCity} to ${tour.endingCity}) for ${people} travelers. The estimate shown is EUR ${total} total (EUR ${tier.pricePerPerson} per person). Please confirm availability and the final quote.`,
  );

  function updatePeopleInput(value: string) {
    const digits = value.replace(/\D/g, "");

    if (!digits) {
      setPeopleInput("");
      return;
    }

    const parsed = Math.max(2, Number.parseInt(digits, 10));
    setPeopleInput(String(tour.maximumGroupSize ? Math.min(parsed, tour.maximumGroupSize) : parsed));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    trackInquiryPrepared(tour.title, total, people);
    trackEmailClick("tour_booking_form", tour.slug);

    const formData = new FormData(event.currentTarget);
    const subject = `Desert Tour Booking Request: ${tour.title} (${people} travelers)`;
    const body = [
      "Hello 3 Days Merzouga Team,",
      "",
      "I would like to request a booking:",
      `Tour: ${tour.title}`,
      `Route: ${tour.departureCity} to ${tour.endingCity}`,
      `Travelers: ${people}`,
      `Estimated total: EUR ${total} (EUR ${tier.pricePerPerson} per person)`,
      `Preferred date: ${formData.get("Date") || "To be confirmed"}`,
      `Camp request: ${formData.get("Camp preference") || "Included luxury camp"}`,
      `Pickup location: ${formData.get("Pickup location") || "To be confirmed"}`,
      "",
      `Full name: ${formData.get("Name") || ""}`,
      `Email: ${formData.get("Email") || ""}`,
      `WhatsApp: ${formData.get("WhatsApp") || "Not provided"}`,
      "",
      "Special requests / route questions:",
      `${formData.get("Message") || "None"}`,
    ].join("\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-stone-200/90 lg:sticky lg:top-24">
      <div className="bg-[linear-gradient(135deg,#132028,#213946)] p-6 text-white">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#e8b86f]">Reserve your Sahara tour</p>
        <h2 className="mt-2 text-2xl font-black tracking-tight">Book {tour.shortTitle}</h2>
        <p className="mt-2 text-sm leading-6 text-white/75">
          Enter your group size and travel dates to calculate the estimated price before we confirm availability.
        </p>
      </div>

      <form
        className="grid gap-4 bg-white p-6"
        onSubmit={handleSubmit}
      >
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-slate-800">
          <p className="font-black text-slate-950">{tour.departureCity} &rarr; {tour.endingCity}</p>
          <p className="mt-1 leading-6">Private route for your group. Luxury ensuite camp, real bed, heating/AC, dinner, and breakfast are included.</p>
        </div>
        <div className="grid gap-2">
          <label htmlFor={`${idPrefix}-people`} className="text-sm font-bold text-slate-800">
            Number of travelers (private group{tour.maximumGroupSize ? `, 2–${tour.maximumGroupSize}` : ""})
          </label>
          <div className="grid gap-3 rounded-xl border border-stone-200 bg-white p-2 shadow-inner sm:grid-cols-[1fr_auto] sm:items-center">
            <input
              id={`${idPrefix}-people`}
              name="People"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={peopleInput}
              onChange={(event) => updatePeopleInput(event.target.value)}
              onBlur={() => {
                if (!peopleInput) {
                  setPeopleInput("2");
                }
              }}
              onFocus={(event) => event.currentTarget.select()}
              className="min-h-11 rounded-lg border border-stone-200 bg-white px-4 text-[#132028] outline-none ring-[#e8b86f] transition focus:border-[#b8793c] focus:bg-white focus:ring-2"
              required
            />
            <div className="rounded-lg bg-[#132028] px-4 py-3 text-left text-white ring-1 ring-stone-200 sm:min-w-44 sm:text-right">
              <p className="text-[10px] font-black uppercase tracking-[0.14em] text-white/60">Estimated Total</p>
              <p className="mt-1 text-2xl font-black text-[#e8b86f]">&euro;{total}</p>
              <p className="text-xs font-bold text-white/80">&euro;{tier.pricePerPerson} per person</p>
            </div>
          </div>
        </div>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Preferred departure date
          <input
            name="Date"
            type="date"
            className="min-h-12 rounded-lg border border-stone-200 bg-white px-4 text-[#132028] outline-none ring-[#e8b86f] transition focus:border-[#b8793c] focus:ring-2"
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-slate-800">
            Full name
            <input
              name="Name"
              type="text"
              placeholder="Your full name"
              className="min-h-12 rounded-lg border border-stone-200 bg-white px-4 text-[#132028] outline-none ring-[#e8b86f] transition focus:border-[#b8793c] focus:ring-2"
              required
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-slate-800">
            Email address
            <input
              name="Email"
              type="email"
              placeholder="you@example.com"
              className="min-h-12 rounded-lg border border-stone-200 bg-white px-4 text-[#132028] outline-none ring-[#e8b86f] transition focus:border-[#b8793c] focus:ring-2"
              required
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          WhatsApp number (optional for faster communication)
          <input
            name="WhatsApp"
            type="tel"
            placeholder="+1 / +44 / +33 / +212 ..."
            className="min-h-12 rounded-lg border border-stone-200 bg-white px-4 text-[#132028] outline-none ring-[#e8b86f] transition focus:border-[#b8793c] focus:ring-2"
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-bold text-slate-800">
            Marrakech pickup location
            <input
              name="Pickup location"
              type="text"
              placeholder="Hotel, riad name, or address"
              className="min-h-12 rounded-lg border border-stone-200 bg-white px-4 text-[#132028] outline-none ring-[#e8b86f] transition focus:border-[#b8793c] focus:ring-2"
            />
          </label>
          <label className="grid gap-2 text-sm font-bold text-slate-800">
            Camp request
            <select
              name="Camp preference"
              defaultValue="Included luxury camp"
              className="min-h-12 appearance-none rounded-lg border border-stone-200 bg-white bg-[linear-gradient(45deg,transparent_50%,#64748b_50%),linear-gradient(135deg,#64748b_50%,transparent_50%)] bg-[position:calc(100%-18px)_52%,calc(100%-13px)_52%] bg-[size:5px_5px,5px_5px] bg-no-repeat px-4 pr-10 text-[#132028] outline-none ring-[#e8b86f] transition focus:border-[#b8793c] focus:ring-2"
            >
              <option>Included luxury camp</option>
              <option>I have a specific camp in mind</option>
              <option>Please advise me</option>
            </select>
          </label>
        </div>

        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Special requests or route questions
          <textarea
            name="Message"
            rows={3}
            placeholder="Children's ages, dietary requirements (vegetarian/gluten-free), extra nights, or custom route adjustments..."
            className="rounded-lg border border-stone-200 bg-white px-4 py-3 text-[#132028] outline-none ring-[#e8b86f] transition focus:border-[#b8793c] focus:ring-2"
          />
        </label>

        <button
          type="submit"
          className="min-h-12 rounded-full bg-[#b8793c] px-6 font-black text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#96612f] hover:shadow-lg"
        >
          Prepare Email Enquiry
        </button>

        <a
          href={whatsappUrl}
          onClick={() => trackWhatsAppClick("tour_booking_form", tour.slug)}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#1f9d55] bg-white px-6 text-center font-black text-[#147a41] transition hover:bg-[#f0fff6]"
        >
          Ask for This Tour on WhatsApp
        </a>

        <p className="text-center text-xs leading-5 text-slate-600">
          This prepares an enquiry in your email application; it does not send automatically or confirm a booking. We verify availability, accommodation, inclusions, and the final price before requesting payment.
        </p>

        <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-black text-slate-900">What happens next</p>
          <ol className="mt-2 space-y-2 leading-6">
            <li>We review your date, group size, route, and any specific camp request.</li>
            <li>We send a written quote with confirmed availability and inclusions.</li>
            <li>Your booking is secured only after you accept the terms and complete the agreed payment.</li>
          </ol>
        </div>
      </form>
    </div>
  );
}
