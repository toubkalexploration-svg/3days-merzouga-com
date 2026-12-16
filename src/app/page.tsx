import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "./components/Header";
import { JsonLd } from "./components/JsonLd";
import { SectionHeading } from "./components/SectionHeading";
import { OperatorTrustCard } from "./components/OperatorTrustCard";
import { TourCard } from "./components/TourCard";
import { TrackedCta } from "./components/TrackedCta";
import { contactEmail, contactPhoneDisplay, createWhatsAppUrl } from "./data/contact";
import { operatorGoogleProfileUrl, operatorName, operatorUrl, photos } from "./data/site";
import { siteUrl, tours } from "./data/tours";

export const metadata: Metadata = {
  title: "Marrakech to Merzouga Desert Tours | 3 Days Merzouga",
  description:
    "Book private Morocco desert tours from Marrakech, including 3-day and 4-day Merzouga routes and a 6-day Sahara journey to Fes and Chefchaouen.",
  alternates: {
    canonical: "/",
  },
};

const trustItems = [
  "Specialists in Marrakech to Merzouga desert tours",
  "Professional local drivers for Atlas and Sahara roads",
  "Comfortable air-conditioned vehicles for long desert routes",
  "Private tours with flexible pacing for your group",
];

const reasons = [
  ["Merzouga Specialists", "We focus on Marrakech to Merzouga tours, Sahara camps, and the classic southern Morocco route."],
  ["Professional Drivers", "Calm, experienced drivers who know the High Atlas, Dades Valley, Todra Gorge, and desert roads."],
  ["Comfortable Vehicles", "Air-conditioned transport sized properly for your group, luggage, and long travel days."],
  ["Private Groups", "Your own comfortable vehicle and a more personal pace without unrelated travelers."],
  ["Flexible Private Tours", "Adjust pickup, hotel level, pace, scenic stops, or request a particular desert camp."],
  ["Fast Communication", "Clear answers before booking, with WhatsApp and email support for your Morocco itinerary."],
  ["Authentic Experiences", "Kasbahs, valleys, Erg Chebbi dunes, desert camp evenings, and meaningful local stops."],
  ["Clear Pricing", "Simple per-person prices with private upgrades and custom tour advice before you confirm."],
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "3 Days Merzouga",
    url: siteUrl,
    inLanguage: "en",
    publisher: { "@id": `${siteUrl}/#organization` },
  },
  {
    "@context": "https://schema.org",
    "@type": ["Organization", "TravelAgency"],
    "@id": `${siteUrl}/#organization`,
    name: "3 Days Merzouga",
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/favicon.png`,
      width: 192,
      height: 192,
    },
    image: `${siteUrl}/logo-transparent.png`,
    description:
      "Specialist Morocco desert tour operator focused on private Marrakech to Merzouga Sahara tours.",
    telephone: contactPhoneDisplay,
    email: contactEmail,
    areaServed: ["Marrakech", "Merzouga", "Dades Valley", "Todra Gorge", "Erg Chebbi", "Fes"],
    parentOrganization: {
      "@type": "Organization",
      name: operatorName,
      url: operatorUrl,
      sameAs: [operatorGoogleProfileUrl],
    },
    makesOffer: tours.map((tour) => ({
      "@type": "Offer",
      priceCurrency: "EUR",
      price: tour.startingPrice,
      description: `From €${tour.startingPrice} per person, ${tour.startingPriceCondition}`,
      availability: "https://schema.org/InStock",
      itemOffered: {
        "@type": "TouristTrip",
        name: tour.title,
        description: tour.summary,
        url: `${siteUrl}/tours/${tour.slug}`,
      },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }],
  },
];

export default function Home() {
  const heroWhatsAppUrl = createWhatsAppUrl(
    "Hello 3 Days Merzouga, I am planning a private desert tour. Please check availability and price for my travel dates.",
  );

  return (
    <main className="min-h-screen">
      <JsonLd data={schema} />
      <Header />
      <section className="relative isolate flex min-h-[86svh] items-center justify-center overflow-hidden bg-brand-slate text-white">
        <Image
          src={photos.camelCaravanSunset.src}
          alt={photos.camelCaravanSunset.alt}
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-brand-slate/65" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <p className="mb-5 inline-flex items-center rounded-full border border-white/20 bg-brand-slate/75 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-100 shadow-lg backdrop-blur-sm">
              Private tour · Luxury camp included · From €230 pp
            </p>
            <h1 className="mx-auto max-w-4xl text-4xl font-black uppercase leading-[1.12] tracking-normal text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.7)] sm:text-5xl md:text-6xl">
              Your private Marrakech to <span className="text-[#f2c987]">Merzouga</span> desert tour
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base font-semibold leading-relaxed text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] md:text-lg">
              Cross the Atlas Mountains, sleep in an ensuite Sahara camp, and ride into the Erg Chebbi dunes—with a local driver and a route built around your group.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <TrackedCta
                href={heroWhatsAppUrl}
                kind="whatsapp"
                location="homepage_hero_primary"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-7 py-4 text-center text-base font-black text-[#092e1a] shadow-[0_14px_34px_rgba(10,80,46,0.36)] transition hover:-translate-y-0.5 hover:bg-[#38e178] sm:w-auto"
              >
                Check dates &amp; price on WhatsApp
                <span aria-hidden="true">→</span>
              </TrackedCta>
              <TrackedCta
                href="/tours/3-day-marrakech-to-merzouga-desert-tour"
                location="homepage_hero_itinerary"
                className="w-full rounded-xl border border-white/45 bg-white/10 px-7 py-4 text-center text-sm font-black text-white backdrop-blur-sm transition hover:bg-white hover:text-brand-slate sm:w-auto"
              >
                See the 3-day itinerary
              </TrackedCta>
            </div>
            <p className="mt-4 text-sm font-semibold text-white/90">
              No payment needed · Ask a question first · Usually answered directly by our local team
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-sm font-bold">
              <Link href="/tours/3-day-marrakech-to-fes-desert-tour" className="text-white underline decoration-white/50 underline-offset-4 transition hover:decoration-white">
                Finishing in Fes? See that route
              </Link>
              <Link href="/tours" className="text-orange-100 underline decoration-orange-100/50 underline-offset-4 transition hover:decoration-orange-100">
                Compare all routes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-4 -mt-10 rounded-2xl border border-slate-100 bg-white py-10 shadow-lg lg:mx-auto lg:max-w-7xl" aria-label="Tour highlights">
        <div className="mx-auto grid gap-8 px-6 md:grid-cols-3">
          {[
            ["Local desert experts", "Native Moroccan driving team for the Atlas and Sahara road"],
            ["Erg Chebbi camps", "Camel trekking, sunset dunes, and Merzouga camp nights"],
            ["Flexible planning", "Private routes, customized stops, and clear support"],
          ].map(([title, text], index) => (
            <div key={title} className={`flex items-center gap-4 ${index === 1 ? "md:border-x md:border-slate-100 md:px-8" : ""}`}>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-terracotta/10 text-sm font-black text-brand-terracotta">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800">{title}</h2>
                <p className="mt-0.5 text-xs leading-5 text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-background px-4 py-20 sm:px-6 lg:px-8" id="about">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <SectionHeading eyebrow="Welcome to 3 Days Merzouga" title="A local team for clear, comfortable Sahara travel.">
            <p>
              We specialize in private Marrakech to Merzouga desert tours because a focused route creates better trips. Couples, families, friends, and groups travel with a professional team in a comfortable air-conditioned vehicle, with flexible pacing and customized stops. Every normal package includes a luxury desert tent with a real bed, heating/AC, and a private internal bathroom.
            </p>
            <p>
              3 Days Merzouga is operated by <a href={operatorUrl} className="font-bold text-brand-terracotta underline decoration-brand-terracotta/35 underline-offset-4 transition hover:decoration-brand-terracotta">Atlas Toubkal Trek</a>, our established local Morocco travel team based in Imlil and Marrakech.
            </p>
          </SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2">
            {trustItems.map((item, index) => (
              <div key={item} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-terracotta/10 text-sm font-black text-brand-terracotta">0{index + 1}</span>
                <p className="mt-4 text-base font-bold leading-snug text-slate-800">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8" id="tours">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Private Morocco Desert Tours" title="Choose the Sahara route that fits your journey." center>
            <p>Find the Sahara itinerary that fits your route: a 3-day Marrakech to Fes crossing, a classic 3-day Marrakech to Merzouga round trip, or a 4-day private circuit through Zagora, the Anti-Atlas, Erg Chebbi, Todra Gorge, and Dades Valley.</p>
          </SectionHeading>
          <div className="mt-12 grid gap-8 lg:grid-cols-2 xl:grid-cols-4">
            {tours.map((tour, index) => (
              <TourCard
                key={tour.slug}
                tour={tour}
                priority={index === 0}
                sizes="(max-width: 640px) 100vw, (max-width: 1023px) 50vw, 33vw"
              />
            ))}
          </div>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">Compare private desert tours from Marrakech by duration, destination, and starting price</caption>
              <thead className="bg-brand-slate text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 font-black">Tour</th>
                  <th scope="col" className="px-5 py-4 font-black">Duration</th>
                  <th scope="col" className="px-5 py-4 font-black">Finishes in</th>
                  <th scope="col" className="px-5 py-4 font-black">From Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tours.map((tour) => (
                  <tr key={tour.slug} className="transition hover:bg-orange-50/50">
                    <th scope="row" className="px-5 py-4 font-bold text-slate-900">
                      <Link href={`/tours/${tour.slug}`} className="transition hover:text-brand-terracotta">{tour.title}</Link>
                    </th>
                    <td className="px-5 py-4 text-slate-700">{tour.duration}</td>
                    <td className="px-5 py-4 text-slate-700">{tour.route[tour.route.length - 1]}</td>
                    <td className="px-5 py-4">
                      <span className="font-black text-brand-terracotta">&euro;{tour.startingPrice} per person</span>
                      <span className="block text-xs text-slate-500">{tour.startingPriceCondition}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-[#132028] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-[#e8b86f]">Why choose us</p>
            <h2 className="mt-3 text-2xl font-black uppercase tracking-tight sm:text-3xl">Why choose 3 Days Merzouga for your Marrakech desert tour?</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">With local route knowledge, flexible private planning, and clear communication, we help travelers understand the journey before they request a booking.</p>
          </div>
          <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 shadow-lg sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(([title, text], index) => (
              <div key={title} className="bg-[#132028] p-5 transition hover:bg-[#182a34]">
                <div className="mb-4 grid h-9 w-9 place-items-center rounded-full bg-[#b8793c] text-xs font-black text-white">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="text-base font-black text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <article className="grid gap-6 rounded-2xl border border-stone-200 bg-white/95 p-7 shadow-sm md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#b8793c]">Private custom tours</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Need a custom Morocco desert tour?</h2>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-700">
                Tell us your travel dates, route preferences, hotel standard, camp style, and party size. We arrange private Marrakech to Merzouga routes with tailored pacing, child-friendly timing, and extra nights where they make sense.
              </p>
            </div>
            <Link href="/contact" className="inline-flex justify-center rounded-full bg-[#132028] px-6 py-3 text-sm font-black text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#b8793c]">
              Request custom tour
            </Link>
          </article>
        </div>
      </section>

      {/* Operator Credibility: Atlas Toubkal Trek profile link without unverified ratings */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="operator-trust">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="max-w-3xl">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-brand-terracotta">Operated by Atlas Toubkal Trek</p>
              <h2 id="operator-trust" className="mt-3 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">Backed by established local Morocco travel operations.</h2>
              <p className="mt-4 leading-7 text-slate-700">
                3 Days Merzouga is operated by {operatorName}, a Morocco travel team with operating roots in Imlil and Marrakech. Tour arrangements are coordinated by local staff familiar with the Atlas passes, southern valleys, and Sahara routes.
              </p>
              <p className="mt-3 leading-7 text-slate-700">
                You can review the operator’s genuine Google business profile and real traveler feedback directly on Google Maps.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <a
                  href={operatorGoogleProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-brand-slate px-6 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#213946]"
                >
                  View Atlas Toubkal Trek on Google Maps
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-black text-slate-800 transition hover:border-brand-terracotta hover:text-brand-terracotta"
                >
                  About our team &amp; standards
                </Link>
              </div>
            </div>
            <OperatorTrustCard />
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#b8793c,#96612f)] p-8 text-white shadow-lg md:grid-cols-[1fr_auto] md:items-center lg:p-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.24em] text-orange-200">Ready when you are</p>
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Tell us your dates. We will shape the right Merzouga desert route.</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/85">Fast answers, clear pricing, and honest advice on the best Marrakech to Merzouga itinerary for your schedule.</p>
          </div>
          <Link href="/contact" className="rounded-full bg-white px-7 py-4 text-center font-black text-slate-950 transition hover:bg-slate-100">
            Start Booking
          </Link>
        </div>
      </section>
    </main>
  );
}
