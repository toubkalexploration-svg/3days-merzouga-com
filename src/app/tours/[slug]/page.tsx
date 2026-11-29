import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookingWidget } from "../../components/BookingWidget";
import { DesktopBookingDock } from "../../components/DesktopBookingDock";
import { Header } from "../../components/Header";
import { JsonLd } from "../../components/JsonLd";
import { SectionHeading } from "../../components/SectionHeading";
import { TourRouteMap } from "../../components/TourRouteMap";
import { blogPosts } from "../../data/blog";
import { createWhatsAppUrl } from "../../data/contact";
import { siteName } from "../../data/site";
import { getRelatedTours, getTourBySlug, siteUrl, tours } from "../../data/tours";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function formatPeopleRange(minPeople: number, maxPeople?: number) {
  if (maxPeople === undefined) {
    return `${minPeople}+ people`;
  }
  if (minPeople === maxPeople) {
    return minPeople === 1 ? "1 person" : `${minPeople} people`;
  }
  return `${minPeople}–${maxPeople} people`;
}

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    return {};
  }

  return {
    title: tour.seo.title,
    description: tour.seo.description,
    alternates: {
      canonical: `/tours/${tour.slug}`,
    },
    openGraph: {
      title: tour.seo.title,
      description: tour.seo.description,
      url: `${siteUrl}/tours/${tour.slug}`,
      siteName,
      type: "website",
      images: [{ url: tour.heroImage, width: 1200, height: 630, alt: tour.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: tour.seo.title,
      description: tour.seo.description,
      images: [tour.heroImage],
    },
  };
}

export default async function TourPage({ params }: PageProps) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const relatedTours = getRelatedTours(tour.slug);
  const tourWhatsAppUrl = createWhatsAppUrl(
    `Hello 3 Days Merzouga, I am interested in the ${tour.title}. Please send me availability and a quote.`,
  );
  const relatedGuides = blogPosts
    .filter((post) => post.primaryTourSlug === tour.slug || post.slug.includes("merzouga"))
    .slice(0, 4);

  // Requirement 7: Accurate, non-bloated schema (TouristTrip, Offer, BreadcrumbList)
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: tour.title,
      description: `${tour.summary} ${tour.positioning}`,
      url: `${siteUrl}/tours/${tour.slug}`,
      image: tour.heroImage,
      itinerary: tour.route.join(" - "),
      offers: tour.priceTiers.map((tier) => ({
        "@type": "Offer",
        priceCurrency: "EUR",
        price: tier.pricePerPerson,
        description: `Price per person based on ${formatPeopleRange(tier.minPeople, tier.maxPeople)}: €${tier.pricePerPerson}`,
        availability: "https://schema.org/InStock",
      })),
      provider: {
        "@type": "TravelAgency",
        name: "3 Days Merzouga",
        url: siteUrl,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Tours", item: `${siteUrl}/tours` },
        { "@type": "ListItem", position: 3, name: tour.title, item: `${siteUrl}/tours/${tour.slug}` },
      ],
    },
  ];

  return (
    <main className="tour-editorial">
      <JsonLd data={schema} />
      <Header />
      <DesktopBookingDock tour={tour} />

      {/* 1. Clear H1 and short value proposition */}
      <section className="relative isolate min-h-[64svh] overflow-hidden bg-[#132028] text-white">
        <Image
          src={tour.heroImage}
          alt={`${tour.title} route across southern Morocco to the Erg Chebbi dunes`}
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-brand-slate/65" />
        <div className="mx-auto flex min-h-[64svh] max-w-7xl items-end px-4 pb-12 pt-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Link href="/tours" className="text-xs font-bold uppercase tracking-wider text-white/70 transition hover:text-white">
              &larr; Back to all tours
            </Link>
            <p className="mt-4 text-xs font-black uppercase tracking-[0.24em] text-[#e8b86f]">
              Private tour &bull; {tour.duration} &bull; {tour.departureCity} to {tour.endingCity}
            </p>
            <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {tour.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/85">
              {tour.positioning}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#booking"
                className="rounded-full bg-[#b8793c] px-6 py-3 text-center text-sm font-black text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#96612f]"
              >
                Check price &amp; book
              </a>
              <a
                href="#itinerary"
                className="rounded-full border border-white/50 bg-white/10 px-6 py-3 text-center text-sm font-black text-white backdrop-blur transition hover:-translate-y-0.5 hover:border-white hover:bg-white/20"
              >
                View day-by-day itinerary
              </a>
            </div>
          </div>
        </div>
      </section>

      <nav className="sticky top-0 z-30 border-y border-slate-200 bg-white/95 px-4 shadow-sm backdrop-blur" aria-label="Tour page sections">
        <div className="mx-auto flex max-w-7xl gap-6 overflow-x-auto py-3 text-sm font-bold text-slate-700 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <a href="#overview" className="whitespace-nowrap hover:text-brand-terracotta">Overview</a>
          <a href="#itinerary" className="whitespace-nowrap hover:text-brand-terracotta">Itinerary</a>
          <a href="#route-map" className="whitespace-nowrap hover:text-brand-terracotta">Route map</a>
          <a href="#inclusions" className="whitespace-nowrap hover:text-brand-terracotta">Inclusions</a>
          <a href="#faq" className="whitespace-nowrap hover:text-brand-terracotta">FAQ</a>
          <a href="#booking" className="whitespace-nowrap text-brand-terracotta">Prices &amp; enquiry</a>
        </div>
      </nav>

      <section className="border-b border-slate-200 bg-white px-4 py-10 sm:px-6 lg:px-8" aria-labelledby="quick-answer-title">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-brand-terracotta">Quick answer</p>
            <h2 id="quick-answer-title" className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
              The essential details, before you read the full itinerary.
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-slate-700">
              {tour.summary} This is a private tour for a minimum of two travelers. Prices are per person and depend on group size; submitting an enquiry does not confirm a booking.
            </p>
          </div>
          <div className="rounded-2xl bg-[#132028] p-6 text-white shadow-lg">
            <p className="text-sm font-bold text-white/65">Starting price</p>
            <p className="mt-1 text-4xl font-black text-[#e8b86f]">&euro;{tour.startingPrice}</p>
            <p className="mt-1 text-sm text-white/75">per person, {tour.startingPriceCondition}</p>
            <a href="#booking" className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-black text-slate-950">
              Check your group price
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-[#f8f4eb] px-4 py-6 sm:px-6 lg:px-8" aria-label="Tour route sequence">
        <div className="mx-auto max-w-7xl overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ol className="flex min-w-max items-center gap-3 text-sm font-bold text-slate-800">
            {tour.route.map((stop, index) => (
              <li key={`${stop}-${index}`} className="flex items-center gap-3">
                {index > 0 ? <span className="h-px w-8 bg-brand-terracotta/50" aria-hidden="true" /> : null}
                <span className="rounded-full border border-brand-terracotta/25 bg-white px-4 py-2">{stop}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. Quick facts */}
      <section className="border-b border-slate-200 bg-slate-50 px-4 py-10 sm:px-6 lg:px-8" aria-label="Quick tour facts">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-brand-terracotta">Start &amp; Finish</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{tour.quickFacts.start} &rarr; {tour.quickFacts.finish}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-brand-terracotta">Total Distance</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{tour.quickFacts.totalDistanceKm}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-brand-terracotta">Longest Driving Day</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{tour.quickFacts.longestDrivingDay}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-brand-terracotta">Availability</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{tour.quickFacts.availability}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-brand-terracotta">Accommodation</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{tour.quickFacts.accommodationNights}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-brand-terracotta">Included Camp</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{tour.quickFacts.campCategories}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-brand-terracotta">Meals Included</p>
              <p className="mt-1 text-sm font-bold text-slate-900">{tour.quickFacts.mealsIncluded}</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-[11px] font-black uppercase tracking-wider text-brand-terracotta">Customizable</p>
              <p className="mt-1 text-sm font-bold text-slate-900">
                {tour.quickFacts.customizable ? "Yes — private itinerary can be adjusted" : "Fixed route"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Price and group-size explanation & 4. Primary booking button */}
      <section className="bg-white px-4 py-12 sm:px-6 lg:px-8" id="pricing-summary">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-2xl border border-slate-200 bg-orange-50/40 p-6 sm:p-8 md:flex md:items-center md:justify-between md:gap-8">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-brand-terracotta">Transparent Pricing</span>
              <div className="mt-2 flex flex-wrap items-baseline gap-2">
                <span className="text-3xl font-black text-slate-900">&euro;{tour.startingPrice}</span>
                <span className="text-sm font-bold text-slate-600">per person</span>
                <span className="text-xs font-semibold text-slate-500">({tour.startingPriceCondition})</span>
              </div>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-700">
                All tours are operated privately for your group. The per-person rate drops as group size increases because the private vehicle and dedicated driver costs are shared across your party.
              </p>
            </div>
            <div className="mt-6 flex shrink-0 flex-col gap-2.5 sm:flex-row md:mt-0">
              <a
                href="#booking"
                className="inline-flex items-center justify-center rounded-xl bg-brand-terracotta px-6 py-3.5 text-center text-sm font-black text-white shadow-md transition hover:bg-brand-terracotta-dark"
              >
                Estimate price &amp; book
              </a>
              <a
                href={tourWhatsAppUrl}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-center text-sm font-bold text-slate-800 transition hover:border-brand-terracotta hover:text-brand-terracotta"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#132028] px-4 py-14 text-white sm:px-6 lg:px-8" aria-labelledby="highlights-title">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#e8b86f]">Tour highlights</p>
          <h2 id="highlights-title" className="mt-2 max-w-3xl text-3xl font-black sm:text-4xl">What makes this route worth the journey.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tour.highlights.map((highlight) => (
              <div key={highlight} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                <span className="block h-1 w-10 rounded-full bg-[#e8b86f]" aria-hidden="true" />
                <p className="mt-4 text-base font-bold leading-7 text-white/90">{highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Honest tour description */}
      <section className="px-4 py-12 sm:px-6 lg:px-8" id="overview">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Tour Overview" title={`${tour.shortTitle}: What to know before you travel.`}>
            <p>{tour.summary}</p>
          </SectionHeading>

          <div className="mt-10 grid gap-8">
            {tour.experience.map((block) => (
              <article key={block.heading} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">{block.heading}</h2>
                <div className="mt-4 space-y-4 text-base leading-8 text-slate-700">
                  {block.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Detailed day-by-day itinerary */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8" id="itinerary">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Day-by-day itinerary" title="The complete route and daily rhythm.">
            <p>
              Detailed breakdown of driving segments, planned stops, overnight locations, and desert camp timing.
            </p>
          </SectionHeading>

          <div className="mt-10 grid gap-6">
            {tour.itinerary.map((day, index) => (
              <article
                key={day.day}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition sm:p-8"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <span className="grid min-h-9 min-w-16 place-items-center rounded-lg bg-brand-terracotta px-2 text-xs font-black text-white">
                      Day {index + 1}
                    </span>
                    <div>
                      <h2 className="text-xl font-black text-slate-900">{day.title}</h2>
                    </div>
                  </div>
                  {day.drivingTime && (
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                      &#9201; {day.drivingTime}
                    </span>
                  )}
                </div>

                <p className="mt-4 leading-8 text-slate-700">{day.description}</p>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Stops along the way:</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {day.stops.map((stop) => (
                      <li key={stop} className="rounded-full border border-orange-200/80 bg-orange-50 px-3 py-1 text-xs font-bold text-amber-900">
                        {stop}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Route and distance information */}
      <section className="px-4 py-16 sm:px-6 lg:px-8" id="route-map">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Route &amp; distances" title="Driving geography at a glance.">
            <p>
              Visual map of the route with approximate road kilometers between pauses. Distinguishes between pure road driving hours and total day duration including visits, meals, and photo stops.
            </p>
          </SectionHeading>
          <div className="mt-8">
            <TourRouteMap route={tour.route} duration={tour.duration} overnightStops={tour.overnightStops} />
          </div>
        </div>
      </section>

      {/* 8. Included and not included */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8" id="inclusions">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Inclusions" title="What is included and what costs extra.">
            <p>Clear, unambiguous breakdown of included travel services and personal expenses.</p>
          </SectionHeading>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-black text-slate-900">Included in this tour</h2>
              <ul className="mt-5 space-y-3.5 text-sm text-slate-700">
                {tour.included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-bold text-green-700">&#10003;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-black text-slate-900">Not included</h2>
              <ul className="mt-5 space-y-3.5 text-sm text-slate-700">
                {tour.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="font-bold text-brand-terracotta">&times;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Accommodation and camp options */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8" id="accommodation">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Overnight stays" title="Luxury desert accommodation is included.">
            <p>
              Every normal tour package includes a luxury tent with a real bed, heating/AC, and a private internal bathroom. We confirm the selected camp and room arrangement in writing.
            </p>
          </SectionHeading>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-900">Included in the normal price</span>
              <h2 className="mt-3 text-lg font-black text-slate-900">Luxury Ensuite Desert Camp</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Your tent includes a real bed, heating/AC, and a private bathroom inside the tent. Dinner and breakfast are included with the camp night.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">Specific camp request</span>
              <h2 className="mt-3 text-lg font-black text-slate-900">Your Preferred Camp</h2>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Already have a camp in mind? Send us its name. We check availability and include any difference from the normal package as a clearly itemized upgrade in your quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Who the tour is best for */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Suitability" title="Who is this tour best for?">
            <p>Match your group&apos;s schedule and travel style with the right Sahara itinerary.</p>
          </SectionHeading>
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <ul className="grid gap-4 sm:grid-cols-2">
              {tour.bestFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-800">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-terracotta text-[10px] font-black text-white">
                    +
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 11. Relevant tour-specific FAQs */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8" id="faq">
        <div className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Tour FAQ" title="Common questions for this route." />
          <div className="mt-8 grid gap-3">
            {tour.faqs.map((item) => (
              <details key={item.question} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-[#d8b778]">
                <summary className="cursor-pointer font-black text-slate-900">{item.question}</summary>
                <p className="mt-4 leading-8 text-slate-700">
                  {item.answer}
                  {item.link ? (
                    <>
                      {" "}
                      <a href={item.link.href} className="font-black text-brand-terracotta underline underline-offset-4">
                        {item.link.label}
                      </a>
                    </>
                  ) : null}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Related guides */}
      <section className="px-4 py-16 sm:px-6 lg:px-8" id="related-guides">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Planning guides" title="Helpful articles for this Sahara route.">
            <p>Practical advice on packing, seasonal weather, driving times, and route decisions.</p>
          </SectionHeading>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/blog/${guide.slug}`}
                className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-terracotta hover:shadow-md"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-brand-terracotta">{guide.readingTime}</p>
                <h2 className="mt-2 text-base font-bold text-slate-900 group-hover:text-brand-terracotta">{guide.title}</h2>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-600">{guide.excerpt}</p>
                <span className="mt-4 text-xs font-black text-slate-900 group-hover:text-brand-terracotta">
                  Read guide &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Alternative tour comparison */}
      <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8" id="compare-tours">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Route comparison" title="Compare other Marrakech Sahara routes.">
            <p>Each itinerary solves a different travel requirement. Compare pace, destinations, and ending cities.</p>
          </SectionHeading>

          {/* Special 3-Day vs 4-Day dedicated comparison callout */}
          {tour.slug.includes("3-day-marrakech-to-merzouga") && (
            <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/60 p-6 sm:p-8">
              <h2 className="text-xl font-black text-slate-900">Comparing 3-Day vs 4-Day Merzouga Tours</h2>
              <p className="mt-2 leading-7 text-slate-700">
                The 3-day round trip is the classic compact route. The 4-day circuit travels through the Draa Valley and Zagora, crosses the Anti-Atlas to Merzouga, and returns through Todra, Dades, and Ait Ben Haddou.
              </p>
              <Link
                href="/tours/4-day-marrakech-to-merzouga-desert-tour"
                className="mt-4 inline-flex items-center text-sm font-black text-brand-terracotta underline decoration-brand-terracotta/40 underline-offset-4 hover:decoration-brand-terracotta"
              >
                Compare the 3-day and 4-day Merzouga tours
              </Link>
            </div>
          )}

          {tour.slug.includes("4-day-marrakech-to-merzouga") && (
            <div className="mt-6 rounded-2xl border border-orange-200 bg-orange-50/60 p-6 sm:p-8">
              <h2 className="text-xl font-black text-slate-900">Comparing 4-Day vs 3-Day Merzouga Tours</h2>
              <p className="mt-2 leading-7 text-slate-700">
                The 4-day tour is a broader circular itinerary through Zagora and the Anti-Atlas, with nights in Zagora, Erg Chebbi, and Dades. The 3-day option is more direct and better suited to a tighter schedule.
              </p>
              <Link
                href="/tours/3-day-marrakech-to-merzouga-desert-tour"
                className="mt-4 inline-flex items-center text-sm font-black text-brand-terracotta underline decoration-brand-terracotta/40 underline-offset-4 hover:decoration-brand-terracotta"
              >
                Compare the 3-day and 4-day Merzouga tours
              </Link>
            </div>
          )}

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {relatedTours.map((related) => (
              <div
                key={related.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-brand-terracotta">{related.duration}</p>
                  <h3 className="mt-2 text-lg font-black text-slate-900">{related.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{related.positioning}</p>
                  <p className="mt-3 text-xs font-bold text-slate-600">
                    From &euro;{related.startingPrice} per person ({related.startingPriceCondition})
                  </p>
                </div>
                <Link
                  href={`/tours/${related.slug}`}
                  className="mt-5 inline-flex items-center text-sm font-black text-slate-900 transition hover:text-brand-terracotta"
                >
                  Explore {related.shortTitle}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Final booking call to action */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:px-8" id="booking">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <SectionHeading eyebrow="Price estimate &amp; booking" title="Private desert tour pricing by party size.">
              <p>
                Private transport and driver costs are shared across your party. The more travelers in your group, the lower the per-person rate.
              </p>
            </SectionHeading>
            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="bg-brand-slate px-5 py-3 text-xs font-black uppercase tracking-wider text-white">
                Price Breakdown
              </div>
              <div className="divide-y divide-slate-100">
                {tour.priceTiers.map((tier) => (
                  <div key={`${tier.minPeople}-${tier.maxPeople}`} className="flex items-center justify-between p-4 text-sm">
                    <span className="font-bold text-slate-800">{formatPeopleRange(tier.minPeople, tier.maxPeople)}</span>
                    <strong className="text-brand-terracotta">&euro;{tier.pricePerPerson} per person</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <BookingWidget tour={tour} idPrefix="inline-booking" />
        </div>
      </section>
    </main>
  );
}
