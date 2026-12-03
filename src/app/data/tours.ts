import { contactEmail, contactPhoneDisplay } from "./contact";
import { photos, siteUrl } from "./site";

export type PriceTier = {
  minPeople: number;
  maxPeople?: number;
  pricePerPerson: number;
};

export type TourStatus = "published" | "draft";

export type FaqItem = {
  question: string;
  answer: string;
  link?: {
    href: string;
    label: string;
  };
};

export type Tour = {
  slug: string;
  /** ISO date of the last substantial change to this tour page. */
  modifiedAt?: string;
  status: TourStatus;
  title: string;
  shortTitle: string;
  duration: string;
  durationDays: number;
  durationNights: number;
  departureCity: string;
  endingCity: string;
  tripType: "round-trip" | "one-way";
  tourType: "private" | "shared" | "both";
  maximumGroupSize?: number;
  startingPrice: number;
  /** Human-readable condition for the "From" price, e.g. "based on 5 or more travelers" */
  startingPriceCondition: string;
  heroImage: string;
  cardImage: string;
  summary: string;
  positioning: string;
  bestFor: string[];
  route: string[];
  overnightStops: string[];
  highlights: string[];
  /** Quick-fact summary displayed at the top of the tour page */
  quickFacts: {
    start: string;
    finish: string;
    totalDistanceKm: string;
    longestDrivingDay: string;
    availability: string;
    accommodationNights: string;
    campCategories: string;
    mealsIncluded: string;
    majorExclusions: string;
    returnTime: string;
    customizable: boolean;
  };
  experience: {
    heading: string;
    body: string[];
  }[];
  itinerary: {
    day: string;
    title: string;
    description: string;
    stops: string[];
    drivingTime?: string;
  }[];
  included: string[];
  excluded: string[];
  priceTiers: PriceTier[];
  /** Tour-specific FAQs only (6–10 questions). General booking FAQs live on /faq. */
  faqs: FaqItem[];
  /** Slugs of related tours for cross-linking */
  relatedTourSlugs: string[];
  seo: {
    title: string;
    description: string;
  };
};

// ---------------------------------------------------------------------------
// Shared included / excluded lists
// ---------------------------------------------------------------------------

const commonIncluded = [
  "Air-conditioned transportation for the published itinerary",
  "Professional local driver experienced with desert roads",
  "Breakfasts and dinners during overnight stays",
  "Luxury desert camp tent with a real bed, heating/AC, and a private internal bathroom",
  "Hotel or kasbah accommodation during the journey",
  "Scenic stops and photo opportunities throughout the route",
];

const commonExcluded = [
  "Lunches and drinks",
  "Personal expenses and travel insurance",
  "Optional quad biking, buggy rides, or extra 4x4 dune activities",
  "Local monument guides or entrance fees at Ait Ben Haddou and other sites (available on request)",
];

// ---------------------------------------------------------------------------
// Shared general FAQs — used on /faq page only, NOT injected into tour pages
// ---------------------------------------------------------------------------

export const sharedFaqs: FaqItem[] = [
  {
    question: "What types of Morocco desert tours do you offer?",
    answer:
      "We focus on Marrakech to Merzouga desert tours, including 3-day Sahara routes, Marrakech to Fes desert crossings, and a slower 4-day Erg Chebbi itinerary. Every tour is private, with a dedicated vehicle for your group.",
  },
  {
    question: "How many people can join a tour?",
    answer:
      "We arrange tours for couples, families, friends, and larger private groups, starting from two travelers. Vehicle size and pricing depend on your group size, so share the number of travelers when you contact us.",
  },
  {
    question: "Are your desert tours suitable for children and families?",
    answer:
      "Yes. Families are welcome, and private tours allow us to adjust stops, pickup time, and accommodation style around children. Every Sahara route includes substantial driving, so share the children's ages and we will explain which itinerary best fits your family.",
  },
  {
    question: "Is there a minimum number of participants?",
    answer:
      "Our private tours require a minimum of two travelers, subject to vehicle, accommodation, and camp availability for the requested date.",
  },
  {
    question: "Do you provide tours in different languages?",
    answer:
      "English and French are commonly available, and other languages may be possible on request. Tell us your preferred language early so we can match the right driver when available.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "Booking at least two weeks ahead is best, especially for spring, autumn, holidays, and requests for a specific camp. Last-minute tours may still be possible if vehicles and camps are available.",
  },
  {
    question: "How do I book a Merzouga desert tour?",
    answer: `Send your preferred tour, travel date, group size, pickup location, and any special requests by email at ${contactEmail} or by phone/WhatsApp at ${contactPhoneDisplay}. We will confirm availability, price, and the best route before you reserve.`,
  },
  {
    question: "Can I reserve a specific travel date?",
    answer:
      "Yes. We organize tours around your preferred date when drivers, vehicles, and desert camp tents are available. For peak dates, booking early gives you the best chance of securing your preferred camp.",
  },
  {
    question: "Can I change my tour date after booking?",
    answer:
      "Date changes are often possible when requested early and when camps and vehicles are still available. Very late changes may depend on supplier rules, so contact us as soon as your plans shift.",
  },
  {
    question: "Do you offer discounts for groups?",
    answer:
      "Yes. Per-person pricing usually becomes lower as the group gets larger because transport costs are shared. Send your group size and route choice and we will prepare a clear quote.",
  },
  {
    question: "Is a deposit required to secure a reservation?",
    answer:
      "A deposit may be required to hold your vehicle, driver, and desert camp, especially during busy periods. We confirm the deposit amount and balance details before you book.",
  },
  {
    question: "Can I pay the remaining balance in cash?",
    answer:
      "Yes, cash balance payment is usually possible in Moroccan dirhams, euros, or US dollars. We will confirm the accepted currency and exact balance in your booking details.",
  },
  {
    question: "Do tours run during Ramadan?",
    answer:
      "Yes, desert tours can run during Ramadan. Some local services may adjust opening hours, but the main route, accommodation, meals, and camel trek can still be arranged. Let us know if you have timing or meal concerns.",
  },
  {
    question: "Do tours run during Eid holidays in Morocco?",
    answer:
      "Tours around Eid al-Fitr and Eid al-Adha depend on driver, camp, restaurant, and local service availability. If your dates fall close to a major holiday, contact us early so we can advise on the best plan.",
  },
  {
    question: "What type of desert camp is included?",
    answer:
      "The normal tour package already includes a luxury desert tent with a real bed, heating/AC, and a private internal bathroom. We confirm the exact camp and room arrangement before booking.",
  },
  {
    question: "Can I request a specific desert camp?",
    answer:
      "Yes. If you already have a particular camp in mind, send us its name before booking. If that property costs more than the luxury camp included in the normal package, we will show the upgrade amount clearly in your quote.",
  },
  {
    question: "Can I book my own desert camp separately?",
    answer:
      "Yes, but please tell us before confirming the tour. We need to coordinate pickup, luggage, camel or 4x4 access, dinner timing, and the route so everything works smoothly.",
  },
  {
    question: "Are family tents available at the desert camp?",
    answer:
      "Family tents are often available on request, depending on the camp and date. Share your rooming preferences early so we can check the best option for your group.",
  },
  {
    question: "Do hotels and desert camps provide towels and toiletries?",
    answer:
      "Hotels, riads, kasbahs, and the included luxury camp normally provide towels and basic toiletries. We still recommend carrying your personal essentials, and we confirm the selected accommodation facilities before departure.",
  },
  {
    question: "Where will I be picked up in Marrakech?",
    answer:
      "Pickup is normally from your hotel or riad when it is accessible by vehicle. If your riad is inside a pedestrian-only medina lane, we arrange a nearby meeting point that is easy to reach.",
  },
  {
    question: "Where will I be dropped off after the tour?",
    answer:
      "Drop-off is usually at your accommodation or the nearest accessible point. Some routes can also finish at an airport, train station, or another city such as Fes when arranged in advance.",
  },
  {
    question: "Will there be space for my luggage?",
    answer:
      "Yes, regular suitcases, backpacks, and carry-on bags can travel with you in the vehicle. For oversized luggage, sports equipment, or large camera cases, tell us before booking so we can plan the right vehicle.",
  },
  {
    question: "What time do tours usually return to Marrakech?",
    answer:
      "Return time depends on the route, stops, traffic, and season, but most Marrakech-return desert tours arrive in the evening, generally between 6 pm and 9 pm. Avoid booking a tight flight or train on the same night unless we have confirmed the timing with you in advance.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancellation terms depend on the tour type, notice period, and supplier commitments already made for camps or hotels. We share the exact conditions before booking and encourage you to contact us early if your plans change.",
  },
  {
    question: "Are online payments secure?",
    answer:
      "When online payment is used, it is handled through secure payment methods rather than storing card details on our website. We confirm the payment link or method directly with you during booking.",
  },
  {
    question: "Can this Merzouga desert tour be private?",
    answer:
      "Yes. We operate private tours for two or more travelers, with a dedicated vehicle and flexible stops, pickup time, accommodation level, and pace for couples, families, friends, or groups.",
  },
  {
    question: "Can you adapt the itinerary?",
    answer:
      "Yes. We can adjust stops, add extra time in Dades Valley or Merzouga, upgrade the desert camp, or create a custom route around your flights and hotel plans.",
  },
  {
    question: "What should I pack for the desert?",
    answer:
      "Bring comfortable walking shoes, sunglasses, sunscreen, a warm layer for the evening, a small overnight bag for camp, and any personal medication you need. See our full packing guide for more detail.",
  },
];

// ---------------------------------------------------------------------------
// Published tours
// ---------------------------------------------------------------------------

export const tours: Tour[] = [
  // ─────────────────────────────────────────────────────────────────────────
  // 1. 3-Day Marrakech to Fes
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "3-day-marrakech-to-fes-desert-tour",
    modifiedAt: "2026-12-03",
    status: "published",
    title: "3-Day Marrakech to Fes Desert Tour",
    shortTitle: "Marrakech to Fes Tour",
    duration: "3 days / 2 nights",
    durationDays: 3,
    durationNights: 2,
    departureCity: "Marrakech",
    endingCity: "Fes",
    tripType: "one-way",
    tourType: "private",
    startingPrice: 250,
    startingPriceCondition: "based on 5 or more travelers",
    heroImage: photos.threeDayFesHero.src,
    cardImage: photos.threeDayFesHero.src,
    summary:
      "A complete 3-day Marrakech to Fes desert tour via Merzouga, with Ait Ben Haddou, Dades Valley, Todra Gorge, Erg Chebbi camel trekking, and a Sahara camp night.",
    positioning:
      "Best for travelers who want to travel from Marrakech to Fes through the Sahara Desert instead of returning by the same road.",
    bestFor: [
      "Travelers flying into Marrakech and out of Fes (or the reverse)",
      "Anyone who wants to see the Sahara without backtracking the same road twice",
      "First-time visitors combining Erg Chebbi with the imperial city of Fes",
      "Couples and small groups happy with two full travel days for big scenery",
    ],
    route: ["Marrakech", "Ait Ben Haddou", "Dades Valley", "Todra Gorge", "Merzouga", "Fes"],
    overnightStops: ["Dades Valley", "Merzouga"],
    highlights: [
      "Cross the High Atlas Mountains by the Tizi n'Tichka Pass",
      "Visit Ait Ben Haddou and Ouarzazate on the road south",
      "Sleep one night in Dades Valley and one night in a Berber desert camp",
      "Ride camels across the Erg Chebbi dunes at sunset",
      "Continue through Ziz Valley, Midelt, Ifrane, and the Middle Atlas to Fes",
    ],
    quickFacts: {
      start: "Marrakech (hotel or riad pickup)",
      finish: "Fes (hotel or riad drop-off)",
      totalDistanceKm: "Approximately 1,050–1,100 km over 3 days",
      longestDrivingDay: "Day 1 (Marrakech to Dades Valley, approx. 7 hrs) and Day 3 (Merzouga to Fes, approx. 7–8 hrs)",
      availability: "Private tour — dedicated vehicle for your group",
      accommodationNights: "1 night hotel or kasbah (Dades Valley), 1 night desert camp (Merzouga)",
      campCategories: "Luxury tent included: real bed, heating/AC, and private internal bathroom",
      mealsIncluded: "2 breakfasts, 2 dinners (camp and hotel)",
      majorExclusions: "Lunches, drinks, entrance fees, optional activities, travel insurance",
      returnTime: "Late afternoon or early evening arrival in Fes on Day 3",
      customizable: true,
    },
    experience: [
      {
        heading: "Why finish in Fes instead of returning to Marrakech",
        body: [
          "The 3-day Marrakech to Fes desert tour is built around one simple advantage: you never drive the same road twice. Instead of looping back to Marrakech after the dunes, you keep heading north through the Ziz Valley and the Middle Atlas and finish in Fes. That turns what would be a there-and-back trip into a genuine south-to-north crossing of Morocco, and it saves you a full day compared with returning to Marrakech and then transferring to Fes separately.",
          "This works especially well if your flights are split — for example arriving in Marrakech and departing from Fes. You cover Ait Ben Haddou, the Dades Valley, Todra Gorge and Erg Chebbi in a single line, and you step out of the car in Fes ready for the medina rather than facing another long transfer.",
        ],
      },
      {
        heading: "Honest drive times and how the days feel",
        body: [
          "This is a real road-trip itinerary, so it helps to know the driving up front. Day one from Marrakech to the Dades Valley is roughly 7 hours of driving broken by the Tizi n'Tichka pass, Ait Ben Haddou, and Ouarzazate. Day two from Dades to Merzouga is around 5 hours with the Todra Gorge walk and tea stops in between. Day three from Merzouga to Fes is the longest at about 7 to 8 hours through the Ziz Valley, Midelt, the cedar forest and Ifrane.",
          "Because the scenery changes constantly and we stop for photos, viewpoints, mint tea and legs-stretching breaks, the hours pass more easily than the numbers suggest. Travelers with four days can instead choose the broader circuit through Zagora and the Anti-Atlas before returning through Dades and Ait Ben Haddou.",
        ],
      },
      {
        heading: "The night in the Sahara at Erg Chebbi",
        body: [
          "The heart of the trip is the late-afternoon camel trek into the Erg Chebbi dunes. You ride out as the light turns gold, watch the sun set over the sand sea, and reach a Berber desert camp for dinner, drumming around the fire and a night under an unusually clear sky. In the morning you wake early for sunrise over the dunes before riding back to Merzouga for breakfast.",
          "If you would rather not ride a camel, ask about a 4x4 transfer when you book. The normal package includes a luxury tent with a real bed, heating/AC, and a private internal bathroom; a specific preferred camp may require a supplement.",
        ],
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Marrakech to Dades Valley",
        description:
          "Your 3-Day Marrakech to Fes Desert Tour begins with pickup from your hotel or riad in Marrakech. Travel through the High Atlas Mountains via the Tizi n'Tichka Pass, passing traditional Amazigh villages and mountain scenery. Visit the UNESCO World Heritage Site of Ait Ben Haddou, then continue to Ouarzazate for a stop at Taourirt Kasbah before crossing the Valley of Roses toward Dades Valley. Upon arrival, enjoy a light walk near the river and the Dades Gorges before dinner and overnight at your hotel or kasbah.",
        stops: ["Marrakech", "Tizi n'Tichka Pass", "Ait Ben Haddou", "Taourirt Kasbah", "Dades Gorges"],
        drivingTime: "Approximately 7 hours driving",
      },
      {
        day: "Day 2",
        title: "Dades Valley to Merzouga and Erg Chebbi",
        description:
          "After breakfast in Dades Valley, follow the road toward Todra Gorge with comfortable stops for mint tea, photos, and short breaks along the desert route. Take time for a walk inside Todra Gorge, where dramatic limestone cliffs rise above the riverbed, then continue through oasis towns toward Merzouga. In the late afternoon, begin your camel trek across the Erg Chebbi dunes, watch sunset over the Sahara, and reach your Berber desert camp for dinner, local music, and a night beneath the stars.",
        stops: ["Dades Valley", "Todra Gorge", "Desert route stops", "Merzouga", "Erg Chebbi camp"],
        drivingTime: "Approximately 5 hours driving",
      },
      {
        day: "Day 3",
        title: "Merzouga to Fes",
        description:
          "Wake early to witness sunrise over the Sahara Desert, then ride back to Merzouga for breakfast. Continue through the lush Ziz Valley, cross the Middle Atlas, stop in Midelt, and pass cedar forests where Barbary macaques can often be seen. Before arriving in Fes, pass through Ifrane, known for its alpine-style architecture. The tour ends in the late afternoon or early evening with drop-off at your accommodation in Fes. This is a long final day — plan to rest on arrival rather than rushing onward.",
        stops: ["Merzouga", "Ziz Valley", "Midelt", "Cedar Forest", "Ifrane", "Fes"],
        drivingTime: "Approximately 7–8 hours driving",
      },
    ],
    included: [
      "Hotel or riad pickup in Marrakech",
      "Comfortable air-conditioned vehicle",
      "Professional local driver",
      "Camel trek across the Erg Chebbi dunes",
      "1 night in a hotel or kasbah in Dades Valley",
      "1 night in a luxury desert camp tent with a real bed, heating/AC, and a private internal bathroom",
      "Breakfasts and dinners",
      "Drop-off at your accommodation in Fes",
    ],
    excluded: [
      ...commonExcluded,
      "Ticket to enter Ait Ben Haddou ksar (payable at the site)",
    ],
    priceTiers: [
      { minPeople: 2, maxPeople: 2, pricePerPerson: 390 },
      { minPeople: 3, maxPeople: 4, pricePerPerson: 300 },
      { minPeople: 5, pricePerPerson: 250 },
    ],
    faqs: [
      {
        question: "Does this tour end in Fes?",
        answer:
          "Yes. This tour starts with pickup in Marrakech and finishes with drop-off at your accommodation in Fes, making it ideal for travelers continuing north after the Sahara.",
      },
      {
        question: "Is the camel trek included?",
        answer:
          "Yes. The camel trek across the Erg Chebbi dunes is included, with sunset on the dunes and one night in the included luxury ensuite desert camp.",
      },
      {
        question: "How much driving is involved on this Marrakech to Fes desert tour?",
        answer:
          "All three days involve significant driving: roughly 7 hours on Day 1, 5 hours on Day 2, and 7–8 hours on Day 3. The route is designed with viewpoints, kasbahs, Dades Valley, Todra Gorge, Ziz Valley, and short comfort stops to break up the road time, but this is genuinely an active road-trip itinerary.",
      },
      {
        question: "Can you drop me at my riad or the airport in Fes?",
        answer:
          "Yes. We drop you wherever suits your plans in Fes — whether that is a riad inside the medina, a hotel in the new town, or Fes-Saiss airport for an onward flight. Just share the address when you book.",
      },
      {
        question: "What time does the tour usually reach Fes on Day 3?",
        answer:
          "Most groups arrive in Fes in the late afternoon or early evening, depending on stops and the season. If you have an evening flight or dinner reservation, tell us in advance so we can plan the pace of the final day.",
      },
      {
        question: "Is the Marrakech to Fes route better than a return tour to Marrakech?",
        answer:
          "It depends on your flights. If you are leaving from Fes or continuing north to Chefchaouen, the one-way route saves a full backtracking day. If you must return to Marrakech, the classic 3-Day Marrakech to Merzouga Tour is the better fit.",
      },
      {
        question: "When is the best time of year for this desert crossing?",
        answer:
          "Spring (March to May) and autumn (September to November) are ideal, with warm days and comfortable desert nights. Summer is hot in the Sahara but still popular, and winter brings cold nights at camp and the chance of snow on the Middle Atlas near Ifrane.",
      },
      {
        question: "Is a local guide included at Ait Ben Haddou?",
        answer:
          "A local monument guide is not included in the standard tour price. Our driver will accompany you to the site, but a dedicated local guide for the ksar is optional and available for an additional fee. If you would like one arranged in advance, let us know when booking.",
      },
    ],
    relatedTourSlugs: [
      "3-day-marrakech-to-merzouga-desert-tour",
      "4-day-marrakech-to-merzouga-desert-tour",
    ],
    seo: {
      title: "3-Day Marrakech to Fes Desert Tour via Merzouga",
      description:
        "Book a 3-day Marrakech to Fes desert tour via Merzouga, Ait Ben Haddou, Dades Valley, Todra Gorge, Erg Chebbi camel trek, and Sahara desert camp.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. 3-Day Marrakech to Merzouga (classic round trip)
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "3-day-marrakech-to-merzouga-desert-tour",
    modifiedAt: "2026-12-03",
    status: "published",
    title: "3-Day Marrakech to Merzouga Desert Tour",
    shortTitle: "3-Day Merzouga Tour",
    duration: "3 days / 2 nights",
    durationDays: 3,
    durationNights: 2,
    departureCity: "Marrakech",
    endingCity: "Marrakech",
    tripType: "round-trip",
    tourType: "private",
    startingPrice: 230,
    startingPriceCondition: "based on 5 or more travelers",
    heroImage: photos.threeDayMarrakechHero.src,
    cardImage: photos.threeDayMarrakechHero.src,
    summary:
      "Our classic 3-day Marrakech to Merzouga desert tour with Dades Valley, Todra Gorge, Erg Chebbi camel trekking, and a Sahara camp night.",
    positioning:
      "The best first Merzouga tour from Marrakech for travelers who want the full Sahara Desert experience in three carefully organized days.",
    bestFor: [
      "First-time visitors who want the classic Sahara loop from Marrakech",
      "Travelers on a tight schedule who still want a real desert-camp night",
      "Couples and friends who want a private vehicle and flexible pace",
      "Anyone returning to Marrakech for an onward flight or riad stay",
    ],
    route: ["Marrakech", "Ait Ben Haddou", "Dades Valley", "Todra Gorge", "Merzouga", "Marrakech"],
    overnightStops: ["Dades Valley", "Merzouga"],
    highlights: [
      "Visit Ait Ben Haddou and Ouarzazate on the way south",
      "Sleep in Dades Valley before crossing Todra Gorge",
      "Ride camels at sunset in Erg Chebbi",
      "Spend the night in a Merzouga desert camp",
      "Return to Marrakech through pre-Sahara landscapes",
    ],
    quickFacts: {
      start: "Marrakech (hotel or riad pickup)",
      finish: "Marrakech (hotel or riad drop-off)",
      totalDistanceKm: "Approximately 1,100–1,150 km round trip over 3 days",
      longestDrivingDay: "Day 3 (Merzouga to Marrakech, approx. 8–9 hrs) — plan a relaxed evening on return",
      availability: "Private tour — dedicated vehicle for your group",
      accommodationNights: "1 night hotel or kasbah (Dades Valley), 1 night desert camp (Merzouga)",
      campCategories: "Luxury tent included: real bed, heating/AC, and private internal bathroom",
      mealsIncluded: "2 breakfasts, 2 dinners (camp and hotel)",
      majorExclusions: "Lunches, drinks, entrance fees, optional activities, travel insurance",
      returnTime: "Evening arrival in Marrakech on Day 3, typically between 6 pm and 9 pm",
      customizable: true,
    },
    experience: [
      {
        heading: "The most efficient way to reach Erg Chebbi from Marrakech",
        body: [
          "Merzouga sits roughly 560 km from Marrakech, and there is no shortcut across the mountains and pre-Sahara that makes it a day trip. Three days is the sweet spot: enough time to cross the High Atlas, see Ait Ben Haddou and the Dades Valley, walk in Todra Gorge, ride into the Erg Chebbi dunes and sleep in a desert camp, then return — without adding nights you may not have.",
          "This is the itinerary most first-time visitors are really looking for when they search for a Marrakech to Merzouga desert tour. It covers the landmark stops in a logical line and gets you to the big dunes — the ones that actually look like the Sahara from the photos — rather than the smaller dunes closer to Marrakech.",
        ],
      },
      {
        heading: "An honest look at the driving",
        body: [
          "Day one to the Dades Valley is the longest outbound push — roughly 7 hours of driving spread across the Tizi n'Tichka pass, Ait Ben Haddou and Ouarzazate. Day two to Merzouga is around 5 hours with the Todra Gorge walk in the middle. Day three back to Marrakech is another long day of about 8 to 9 hours, so plan a relaxed evening once you return rather than booking a tight flight or late activity.",
          "If the direct return-day drive sounds like too much, the 4-day Marrakech to Merzouga circuit returns through Todra Gorge and Dades Valley, with the third night in Dades before continuing to Ait Ben Haddou and Marrakech.",
        ],
      },
      {
        heading: "Camel trek, sunset and the desert camp",
        body: [
          "You reach Merzouga in the late afternoon of day two, which is exactly the right time to begin the camel trek. The ride into the dunes takes about an hour, timed so you are among the sand as the sun goes down. Dinner, Berber music and a sky full of stars follow at the camp, and you wake for sunrise before riding back.",
          "The normal package includes a luxury desert tent with a real bed, heating/AC, and a private internal bathroom. If you have a particular camp in mind, tell us its name and we will confirm availability and any difference in price.",
        ],
      },
      {
        heading: "How private-tour pricing works",
        body: [
          "Prices on this page are per person and drop as your private group grows, because the vehicle and driver cost is divided among the people booking together. Two people pay more each than a private group of five.",
          "Every departure is private, giving your group its own vehicle, flexible pickup, customized stops, and freedom to adjust the pace. Send us your dates and group size and we will provide a clear quote before you commit.",
        ],
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Marrakech to Dades Valley",
        description:
          "Start your 3-day Marrakech to Merzouga desert tour by crossing the High Atlas Mountains and the Tizi n'Tichka road toward Ait Ben Haddou. After the kasbah visit, continue to Ouarzazate for Taourirt Kasbah, then travel through palm valleys and the Valley of Roses. Arrive in Dades Valley in time for a light walk near the river and Dades Gorges before dinner at your hotel or kasbah.",
        stops: ["High Atlas", "Ait Ben Haddou", "Taourirt Kasbah", "Dades Valley", "Dades Gorges"],
        drivingTime: "Approximately 7 hours driving",
      },
      {
        day: "Day 2",
        title: "Dades Valley to Merzouga",
        description:
          "Leave Dades Valley after breakfast and follow the classic road to Merzouga with comfortable stops for tea, photos, and short breaks before the desert. Walk through Todra Gorge near Tinghir, then continue through Erfoud and the pre-Sahara landscapes to Merzouga. Your Erg Chebbi camel trek begins in the late afternoon, followed by sunset dunes, dinner, and a night in the Merzouga desert camp.",
        stops: ["Dades Valley", "Todra Gorge", "Tinghir", "Erfoud", "Erg Chebbi"],
        drivingTime: "Approximately 5 hours driving",
      },
      {
        day: "Day 3",
        title: "Merzouga to Marrakech",
        description:
          "Wake for sunrise over the dunes, return from camp for breakfast, then begin the long return journey to Marrakech. The road crosses the pre-Sahara landscapes and High Atlas Mountains with scenic stops along the way. Expect to arrive in Marrakech in the evening — plan a relaxed night rather than a tight onward connection.",
        stops: ["Merzouga", "Rissani", "Pre-Sahara route", "High Atlas", "Marrakech"],
        drivingTime: "Approximately 8–9 hours driving",
      },
    ],
    included: commonIncluded,
    excluded: [
      ...commonExcluded,
      "Ticket to enter Ait Ben Haddou ksar (payable at the site)",
    ],
    priceTiers: [
      { minPeople: 2, maxPeople: 2, pricePerPerson: 360 },
      { minPeople: 3, maxPeople: 4, pricePerPerson: 280 },
      { minPeople: 5, pricePerPerson: 230 },
    ],
    faqs: [
      {
        question: "Is three days enough for Merzouga from Marrakech?",
        answer:
          "Yes. Three days is the classic route for travelers who want Erg Chebbi dunes, Dades Valley, Todra Gorge, and a real desert camp without adding extra nights. The driving days are long, particularly the return on Day 3 (around 8–9 hours), so plan a relaxed evening back in Marrakech.",
      },
      {
        question: "Does this 3-day Merzouga tour return to Marrakech?",
        answer:
          "Yes. This itinerary starts in Marrakech and returns to Marrakech on Day 3, usually through pre-Sahara valleys and the High Atlas road. If you would prefer to finish in Fes, see the 3-Day Marrakech to Fes Desert Tour instead.",
      },
      {
        question: "How long is the drive from Marrakech to Merzouga?",
        answer:
          "Merzouga is about 560 km from Marrakech, or roughly 8 to 9 hours of pure driving. That is why the trip is split across two days with an overnight stop in Dades Valley — so you actually enjoy the Atlas, valleys and gorges along the way.",
      },
      {
        question: "Can I upgrade the Merzouga desert camp?",
        answer:
          "A luxury camp tent with a real bed, heating/AC, and a private internal bathroom is already included. You can request a particular camp, subject to availability and any price difference.",
      },
      {
        question: "What if I don't want to ride a camel?",
        answer:
          "That is no problem. The camel trek is the classic way into the dunes, but we can arrange a 4x4 transfer directly to the desert camp instead, which also suits travelers with back or knee concerns.",
      },
      {
        question: "Can you cater to vegetarian or other dietary needs?",
        answer:
          "Yes. Moroccan cooking is very vegetable-friendly, and the camp and hotel kitchens can prepare vegetarian, halal and simple options. Let us know about allergies or specific requirements in advance so we can pass them on.",
      },
      {
        question: "When is the best time to do this Merzouga tour?",
        answer:
          "March to May and September to November offer the most comfortable balance of warm days and cool desert nights. Summer days are very hot in the Sahara, and winter nights at camp are cold, so pack a warm layer whatever the season.",
      },
      {
        question: "Is a local guide included at Ait Ben Haddou?",
        answer:
          "A local monument guide is not included in the standard tour price. Our driver will accompany you to the site. A dedicated local guide for the ksar is optional and available for an additional fee — let us know when booking if you would like one arranged.",
      },
    ],
    relatedTourSlugs: [
      "4-day-marrakech-to-merzouga-desert-tour",
      "3-day-marrakech-to-fes-desert-tour",
    ],
    seo: {
      title: "3-Day Marrakech to Merzouga Desert Tour",
      description:
        "Book a private 3-day Marrakech to Merzouga round trip, returning to Marrakech after Dades, Todra Gorge, camel trekking, and a luxury Sahara camp.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. 4-Day Marrakech to Merzouga
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "4-day-marrakech-to-merzouga-desert-tour",
    status: "published",
    title: "4-Day Marrakech to Merzouga Desert Tour",
    shortTitle: "4-Day Merzouga Tour",
    duration: "4 days / 3 nights",
    durationDays: 4,
    durationNights: 3,
    departureCity: "Marrakech",
    endingCity: "Marrakech",
    tripType: "round-trip",
    tourType: "private",
    startingPrice: 300,
    startingPriceCondition: "based on 5 or more travelers",
    heroImage: photos.fourDayTourHero.src,
    cardImage: photos.fourDayTourHero.src,
    summary:
      "A private 4-day desert circuit from Marrakech through the Draa Valley and Zagora to Erg Chebbi, returning by Todra Gorge, Dades Valley, Ait Ben Haddou, and the High Atlas.",
    positioning:
      "Best for travelers who want a varied Sahara journey through two desert regions, the Anti-Atlas, Erg Chebbi, dramatic gorges, and Morocco's southern kasbah route.",
    bestFor: [
      "Travelers who prefer a circular route with different scenery each day",
      "Couples, families, and friends who want a private vehicle and flexible stops",
      "Photographers interested in oasis valleys, volcanic landscapes, dunes, and kasbahs",
      "Visitors who want to combine Zagora and Erg Chebbi in one four-day itinerary",
    ],
    route: ["Marrakech", "Zagora", "Merzouga", "Todra Gorge", "Dades Valley", "Ait Ben Haddou", "Marrakech"],
    overnightStops: ["Zagora", "Merzouga", "Dades Valley"],
    highlights: [
      "Follow the palm-filled Draa Valley south to Zagora",
      "Cross the stark Anti-Atlas landscapes through Tazarine and Alnif",
      "Reach Erg Chebbi for sunset, a desert camp night, and Sahara sunrise",
      "Return through Todra Gorge, Dades Valley, Skoura, and Ait Ben Haddou",
      "Luxury desert tent included, with specific camp requests available on request",
    ],
    quickFacts: {
      start: "Marrakech (hotel or riad pickup)",
      finish: "Marrakech (hotel or riad drop-off)",
      totalDistanceKm: "Approximately 1,200–1,300 km over the complete 4-day circuit",
      longestDrivingDay: "Day 1 to Zagora (approx. 7 hrs including the mountain and valley route)",
      availability: "Private tour — dedicated vehicle for your group",
      accommodationNights: "1 night in Zagora, 1 night at an Erg Chebbi desert camp, 1 night in Dades Valley",
      campCategories: "Luxury tent included: real bed, heating/AC, and private internal bathroom",
      mealsIncluded: "3 breakfasts, 3 dinners (camp and hotel)",
      majorExclusions: "Lunches, drinks, entrance fees, optional activities (quad, sandboard, buggy), travel insurance",
      returnTime: "Late-afternoon or evening arrival in Marrakech on Day 4, depending on stops and traffic",
      customizable: true,
    },
    experience: [
      {
        heading: "Two desert regions in one continuous circuit",
        body: [
          "This four-day route does not simply add a stationary day to the classic three-day tour. It travels south through the Draa Valley to Zagora, crosses the Anti-Atlas toward Merzouga, and returns through Todra Gorge, Dades Valley, and Ait Ben Haddou. The result is a genuine circuit with a different landscape and overnight stop each day.",
          "Zagora introduces the palm oases and pre-Sahara. Erg Chebbi brings the high dunes and desert camp. The return route then changes again, moving through limestone gorges, rose country, historic kasbahs, and the High Atlas before reaching Marrakech.",
        ],
      },
      {
        heading: "From the Draa Valley across the Anti-Atlas",
        body: [
          "Day one follows the long oasis corridor of the Draa Valley toward Zagora. On day two the road turns east through Tazarine and Alnif, where dark rock, open plateaus, small oases, and fossil country replace the High Atlas scenery.",
          "This crossing is the defining difference between this itinerary and the direct Merzouga route. It creates a broader view of southern Morocco before the first sight of the Erg Chebbi dunes in the late afternoon.",
        ],
      },
      {
        heading: "A Sahara night followed by the gorge route",
        body: [
          "The Erg Chebbi stay is the heart of the tour: sunset among the dunes, dinner and an overnight luxury camp, followed by sunrise and breakfast. The included tent has a real bed, heating/AC, and a private internal bathroom. Camel access or a 4x4 alternative is confirmed with your quote.",
          "After Merzouga, the itinerary continues west rather than returning directly to Marrakech. Rissani, Tinghir, Todra Gorge, and Dades Valley divide the return into two days and place the third night in Dades.",
        ],
      },
      {
        heading: "What to expect from the pace",
        body: [
          "This remains a substantial road trip, with roughly six to seven hours of pure driving on the longest days. Visits, meals, viewpoints, and comfort breaks make the total travel day longer, so the route suits travelers who enjoy changing landscapes as much as the destinations themselves.",
          "The advantage over the three-day round trip is not a rest day in Merzouga. It is the varied circular route, a third overnight stop, and a return that avoids one direct eight-to-nine-hour push from Merzouga to Marrakech.",
        ],
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Marrakech to the Draa Valley and Zagora",
        description:
          "Leave Marrakech for the High Atlas and cross the Tizi n'Tichka road toward Ouarzazate. After time for mountain viewpoints and a stop in the Ouarzazate area, turn south through the palm-filled Draa Valley. Continue past oasis villages and earthen kasbahs to Zagora for dinner and your first hotel or kasbah night.",
        stops: ["High Atlas", "Tizi n'Tichka", "Ouarzazate", "Draa Valley", "Zagora"],
        drivingTime: "Approximately 7 hours driving",
      },
      {
        day: "Day 2",
        title: "Zagora across the Anti-Atlas to Merzouga",
        description:
          "Travel east from Zagora across the open Anti-Atlas landscapes, passing Tazarine and the oasis town of Alnif before continuing toward Erfoud and Merzouga. Arrive near Erg Chebbi in the late afternoon for the agreed camp transfer, sunset in the dunes, dinner, and an overnight desert stay.",
        stops: ["Zagora", "Tazarine", "Alnif", "Erfoud", "Merzouga", "Erg Chebbi camp"],
        drivingTime: "Approximately 6 hours driving",
      },
      {
        day: "Day 3",
        title: "Merzouga to Todra Gorge and Dades Valley",
        description:
          "Begin with sunrise near the dunes and breakfast before leaving Merzouga. Continue through Rissani and oasis country toward Tinghir, then stop for a walk in Todra Gorge. Follow the kasbah-lined road to Dades Valley for dinner and your third overnight stay.",
        stops: ["Erg Chebbi", "Rissani", "Tinghir", "Todra Gorge", "Dades Valley"],
        drivingTime: "Approximately 4–5 hours driving",
      },
      {
        day: "Day 4",
        title: "Dades Valley, Ait Ben Haddou, and Marrakech",
        description:
          "Travel through the Valley of Roses and Skoura toward Ouarzazate, then continue to Ait Ben Haddou for time to explore the historic ksar. Cross the High Atlas by the Tizi n'Tichka road and return to your Marrakech accommodation in the late afternoon or evening.",
        stops: ["Dades Valley", "Valley of Roses", "Skoura", "Ait Ben Haddou", "High Atlas", "Marrakech"],
        drivingTime: "Approximately 6 hours driving",
      },
    ],
    included: commonIncluded,
    excluded: [
      ...commonExcluded,
      "Ticket to enter Ait Ben Haddou ksar (payable at the site)",
    ],
    priceTiers: [
      { minPeople: 2, maxPeople: 2, pricePerPerson: 450 },
      { minPeople: 3, maxPeople: 4, pricePerPerson: 360 },
      { minPeople: 5, pricePerPerson: 300 },
    ],
    faqs: [
      {
        question: "How is this route different from the three-day Merzouga tour?",
        answer:
          "The four-day tour travels south through the Draa Valley and Zagora, crosses the Anti-Atlas to Merzouga, and returns through Todra, Dades, and Ait Ben Haddou. The three-day tour uses the more direct Dades and Todra route in both directions and has one fewer overnight stop.",
      },
      {
        question: "Where do we sleep on each night?",
        answer:
          "The planned route uses a hotel or kasbah in Zagora on Night 1, the included luxury camp near Erg Chebbi on Night 2, and a hotel or kasbah in Dades Valley on Night 3. We confirm the specific properties before you book.",
      },
      {
        question: "Does the tour include both Zagora and Merzouga?",
        answer:
          "Yes. Zagora is the first overnight stop after the Draa Valley, while Merzouga and the Erg Chebbi dunes are reached on Day 2 for the desert camp night. They are different landscapes and form two distinct stages of the circuit.",
      },
      {
        question: "Is this an easy-paced tour?",
        answer:
          "It is better balanced than returning directly from Merzouga to Marrakech, but it is still a substantial road journey. Expect four active travel days, with approximately six to seven hours of pure driving on the longest days plus sightseeing and meal stops.",
      },
      {
        question: "Is the camel ride definitely included?",
        answer:
          "The camp arrival experience can be arranged by camel or, where available, by 4x4. The luxury tent is included; if you request a particular camp, we confirm its availability and any price supplement in writing.",
      },
      {
        question: "Can we add quad biking, sandboarding, or a buggy ride?",
        answer:
          "These are optional activities and are not part of the published base price. Tell us what interests you and we will confirm what is available, the timing, and any extra cost before the tour.",
      },
      {
        question: "How does the price compare to the 3-day tour?",
        answer:
          "The 4-day tour adds a third hotel night and follows a broader circuit through Zagora and the Anti-Atlas. The 3-day route is more compact; the 4-day route is designed for travelers who value landscape variety and a different return road.",
      },
      {
        question: "Can the 4-day tour end in Fes instead of Marrakech?",
        answer:
          "This published circuit returns to Marrakech. A route finishing in Fes would be a different custom itinerary, so send us your dates and flight plans and we will confirm whether it can be arranged and quote it separately.",
      },
    ],
    relatedTourSlugs: [
      "3-day-marrakech-to-merzouga-desert-tour",
      "3-day-marrakech-to-fes-desert-tour",
    ],
    seo: {
      title: "4-Day Marrakech to Merzouga Desert Tour via Zagora",
      description:
        "Private 4-day Marrakech to Merzouga desert tour via the Draa Valley, Zagora, Anti-Atlas, Erg Chebbi, Todra Gorge, Dades Valley, and Ait Ben Haddou.",
    },
  },
  {
    slug: "6-day-marrakech-to-chefchaouen-desert-tour",
    status: "published",
    title: "6-Day Marrakech to Chefchaouen Desert Tour",
    shortTitle: "Marrakech to Chefchaouen Tour",
    duration: "6 days / 5 nights",
    durationDays: 6,
    durationNights: 5,
    departureCity: "Marrakech",
    endingCity: "Chefchaouen",
    tripType: "one-way",
    tourType: "private",
    startingPrice: 540,
    startingPriceCondition: "based on 11 or more travelers",
    heroImage: photos.sixDayChefchaouenHero.src,
    cardImage: photos.sixDayChefchaouenHero.src,
    summary:
      "A private six-day journey from Marrakech to Chefchaouen through Ait Ben Haddou, Dades Valley, Erg Chebbi, Fes, Volubilis, and the Rif Mountains.",
    positioning:
      "Travel from Morocco's red city to its blue city with the Sahara in between, combining a luxury desert camp, a full guided day in Fes, Roman Volubilis, and time in Chefchaouen.",
    bestFor: [
      "First-time visitors who want southern landscapes and northern culture in one route",
      "Travelers starting in Marrakech and continuing north without backtracking",
      "Couples, families, and friends who prefer a private journey with group pricing",
      "Guests who want the Sahara, Fes, Volubilis, and Chefchaouen in one itinerary",
    ],
    route: ["Marrakech", "Ait Ben Haddou", "Dades Valley", "Todra Gorge", "Merzouga", "Fes", "Volubilis", "Chefchaouen"],
    overnightStops: ["Dades Valley", "Merzouga", "Fes", "Fes", "Chefchaouen"],
    highlights: [
      "Cross the High Atlas and visit the earthen ksar of Ait Ben Haddou",
      "Walk in Todra Gorge before sunset and a luxury camp night at Erg Chebbi",
      "Travel north through the Ziz Valley, Middle Atlas, cedar country, and Ifrane",
      "Explore Fes with a local guide and a full day dedicated to the historic medina",
      "Visit Volubilis before finishing among Chefchaouen's blue streets and Rif scenery",
    ],
    quickFacts: {
      start: "Marrakech (hotel, riad, or airport pickup)",
      finish: "Chefchaouen, with an optional same-day transfer to Casablanca or Marrakech",
      totalDistanceKm: "Approximately 1,300 km from Marrakech to Chefchaouen",
      longestDrivingDay: "Day 3 from Merzouga to Fes (approximately 7–8 hours driving)",
      availability: "Private tour from 2 travelers",
      accommodationNights: "1 night Dades, 1 luxury desert camp, 2 nights Fes, 1 night Chefchaouen",
      campCategories: "Luxury tent included: real bed, heating/AC, and private internal bathroom",
      mealsIncluded: "5 breakfasts and dinners on Nights 1, 2, 3, and 5; Day 4 dinner is at leisure",
      majorExclusions: "Lunches, drinks, entrance fees, tips, personal expenses, and travel insurance",
      returnTime: "Tour ends in Chefchaouen on Day 6; optional onward transfer timing is confirmed before booking",
      customizable: true,
    },
    experience: [
      {
        heading: "From Marrakech to Chefchaouen, with the Sahara between them",
        body: [
          "This route is designed as a south-to-north journey rather than a return tour. It begins with the High Atlas, kasbah country, and the gorges, reaches Erg Chebbi on the second evening, then continues through the Middle Atlas to Fes and the Rif Mountains.",
          "The sequence gives each part of Morocco enough room to feel distinct: mountain roads and earthen architecture first, desert landscapes next, then the medina culture of Fes, the Roman site of Volubilis, and finally Chefchaouen.",
        ],
      },
      {
        heading: "A complete Sahara experience early in the journey",
        body: [
          "The desert is reached on Day 2 while the trip is still young. After Todra Gorge and the road through Rissani, you continue to Merzouga for the agreed camp transfer, sunset in Erg Chebbi, dinner, and an overnight luxury tent.",
          "The included tent has a real bed, heating/AC, and a private internal bathroom. Camel access or a 4x4 alternative, as well as any request for a particular camp, is confirmed in your written quote.",
        ],
      },
      {
        heading: "Two nights in Fes, not a rushed overnight stop",
        body: [
          "After the long but scenic drive from Merzouga through the Ziz Valley, Midelt, cedar country, and Ifrane, you spend two nights in Fes. Day 4 is reserved for the medina with a local guide rather than treating the city as a brief transfer point.",
          "The guided day is planned around the historic gates, viewpoints, religious and educational landmarks visible to visitors, artisan quarters, souks, and the traditional tanneries. Entrance fees and personal purchases remain separate unless listed in the final quote.",
        ],
      },
      {
        heading: "A cultural finish through Volubilis and the Rif",
        body: [
          "Day 5 leaves Fes for the archaeological landscape of Volubilis before continuing into the greener Rif Mountains. You reach Chefchaouen with time for an evening walk and stay overnight inside or near the medina.",
          "The final morning is intentionally light, leaving time for the blue lanes, Plaza Uta el-Hammam, local shops, or the Spanish Mosque viewpoint. The tour ends in Chefchaouen, with an optional same-day transfer to Casablanca or Marrakech arranged when required.",
        ],
      },
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Marrakech, Ait Ben Haddou, and Dades Valley",
        description:
          "Depart Marrakech and cross the High Atlas by the Tizi n'Tichka road, stopping at mountain viewpoints before descending toward Ait Ben Haddou. Continue through the Ouarzazate and Skoura region, then follow the Valley of Roses to Dades Valley for dinner and your first overnight stay.",
        stops: ["Marrakech", "High Atlas", "Ait Ben Haddou", "Ouarzazate", "Skoura", "Dades Valley"],
        drivingTime: "Approximately 6–7 hours driving",
      },
      {
        day: "Day 2",
        title: "Dades Valley, Todra Gorge, and Erg Chebbi",
        description:
          "Travel through the Dades landscapes to Tinghir and take time to walk inside Todra Gorge. Continue through oasis towns, Erfoud, and Rissani toward Merzouga. Arrive near Erg Chebbi for the agreed sunset camp transfer, dinner, and a night in the included luxury desert tent.",
        stops: ["Dades Valley", "Tinghir", "Todra Gorge", "Erfoud", "Rissani", "Merzouga"],
        drivingTime: "Approximately 5 hours driving",
      },
      {
        day: "Day 3",
        title: "Merzouga, Ziz Valley, Middle Atlas, and Fes",
        description:
          "Begin with sunrise and breakfast before traveling north through the Ziz Valley. Pause around Midelt, continue through Middle Atlas cedar country and Ifrane, and reach Fes in the late afternoon or evening for dinner and your first riad night.",
        stops: ["Merzouga", "Ziz Valley", "Midelt", "Cedar Forest", "Ifrane", "Fes"],
        drivingTime: "Approximately 7–8 hours driving",
      },
      {
        day: "Day 4",
        title: "Full Guided Day in Fes",
        description:
          "Meet a local guide for a structured exploration of Fes. The day can include panoramic viewpoints, the Royal Palace gates, the old medina, historic educational landmarks accessible to visitors, artisan workshops, souks, and the traditional tanneries. Return to your riad, with dinner at leisure.",
        stops: ["Royal Palace gates", "Fes viewpoints", "Old Medina", "Artisan souks", "Tanneries"],
        drivingTime: "Local transfers and walking only",
      },
      {
        day: "Day 5",
        title: "Fes, Volubilis, and Chefchaouen",
        description:
          "Leave Fes and travel to Volubilis for time among the Roman ruins and surviving mosaics. Continue north through the changing Rif landscape to Chefchaouen. Check into your riad and spend the evening discovering the blue medina at your own pace.",
        stops: ["Fes", "Volubilis", "Rif Mountains", "Chefchaouen"],
        drivingTime: "Approximately 4 hours driving",
      },
      {
        day: "Day 6",
        title: "Chefchaouen Morning and Tour End",
        description:
          "Use the morning for Chefchaouen's blue lanes, Plaza Uta el-Hammam, artisan shops, or the Spanish Mosque viewpoint. The tour ends in Chefchaouen. If requested in advance, continue the same day by private transfer to Casablanca or Marrakech.",
        stops: ["Blue Medina", "Plaza Uta el-Hammam", "Spanish Mosque viewpoint", "Chefchaouen"],
        drivingTime: "No scheduled driving unless an onward transfer is requested",
      },
    ],
    included: [
      "Private air-conditioned transportation for the six-day itinerary",
      "Professional local driver experienced with the complete route",
      "Five nights of accommodation: Dades, Erg Chebbi, Fes (2), and Chefchaouen",
      "Luxury desert tent with a real bed, heating/AC, and private internal bathroom",
      "Five breakfasts and dinners on Nights 1, 2, 3, and 5",
      "Local guide for the full Fes medina day",
      "Hotel, riad, or airport pickup in Marrakech",
      "Optional same-day private transfer from Chefchaouen to Casablanca or Marrakech",
    ],
    excluded: [
      "Lunches and drinks",
      "Dinner on Day 4 in Fes",
      "Entrance fees at monuments, museums, and Volubilis",
      "Tips for the driver and local guide",
      "Personal expenses and travel insurance",
      "Activities or route changes not confirmed in the written quote",
    ],
    priceTiers: [
      { minPeople: 2, maxPeople: 2, pricePerPerson: 990 },
      { minPeople: 3, maxPeople: 3, pricePerPerson: 800 },
      { minPeople: 4, maxPeople: 4, pricePerPerson: 700 },
      { minPeople: 5, maxPeople: 5, pricePerPerson: 630 },
      { minPeople: 6, maxPeople: 6, pricePerPerson: 580 },
      { minPeople: 7, maxPeople: 10, pricePerPerson: 560 },
      { minPeople: 11, pricePerPerson: 540 },
    ],
    faqs: [
      {
        question: "Is six days enough for the Sahara, Fes, and Chefchaouen?",
        answer:
          "Yes, provided you are comfortable with an active private itinerary. The route includes one Dades night, one desert-camp night, two nights in Fes with a full guided day, and one Chefchaouen night with time there on Day 6.",
      },
      {
        question: "How much driving should we expect?",
        answer:
          "The longest leg is Merzouga to Fes on Day 3 at approximately 7 to 8 hours of pure driving. Days 1 and 2 are also substantial road-trip days, while Day 4 has only local transfers and Day 6 has no scheduled drive unless you request an onward transfer.",
      },
      {
        question: "Where do we stay each night?",
        answer:
          "Night 1 is in Dades Valley, Night 2 is at the included luxury Erg Chebbi camp, Nights 3 and 4 are in Fes, and Night 5 is in Chefchaouen. Specific properties are confirmed with availability before booking.",
      },
      {
        question: "Is the guided Fes day included?",
        answer:
          "Yes. A local guide is included for Day 4 in Fes. Entrance fees, lunch, personal purchases, and guide tips are not included unless your written quote says otherwise.",
      },
      {
        question: "Does the price include Volubilis entrance fees?",
        answer:
          "No. The route and transport to Volubilis are included, but entrance fees are paid separately at the site unless added to your final quote.",
      },
      {
        question: "What happens after the tour ends in Chefchaouen?",
        answer:
          "You can remain in Chefchaouen, or request the included same-day private transfer to Casablanca or Marrakech. Confirm the destination before booking so the final day's timing can be planned safely.",
      },
      {
        question: "What group sizes can book this tour?",
        answer:
          "This private tour starts from two travelers. Prices are shown for each exact group size from 2 to 6, then for groups of 7–10 and 11 or more travelers.",
      },
      {
        question: "What type of desert camp is included?",
        answer:
          "The normal package includes a luxury tent with a real bed, heating/AC, and a private internal bathroom. If you request a particular named camp, any price difference is itemized before booking.",
      },
    ],
    relatedTourSlugs: [
      "3-day-marrakech-to-fes-desert-tour",
      "3-day-marrakech-to-merzouga-desert-tour",
    ],
    seo: {
      title: "6-Day Marrakech to Chefchaouen Tour via Sahara & Fes",
      description:
        "Private 6-day Marrakech to Chefchaouen tour via Ait Ben Haddou, Dades, Erg Chebbi, Fes, Volubilis, and the Rif Mountains, with group pricing.",
    },
  },
];

// ---------------------------------------------------------------------------
// Draft future tours (not published, not in sitemap, not rendered)
// ---------------------------------------------------------------------------

export type DraftTourStub = {
  slug: string;
  status: "draft";
  title: string;
  duration: string;
  durationDays: number;
  departureCity: string;
  endingCity: string;
  tripType: "round-trip" | "one-way";
  tourType: "private" | "shared" | "both";
  route: string[];
  notes: string;
};

export const draftTours: DraftTourStub[] = [
  {
    slug: "3-day-fes-to-merzouga-to-fes-desert-tour",
    status: "draft",
    title: "3-Day Fes to Merzouga to Fes Desert Tour",
    duration: "3 days / 2 nights",
    durationDays: 3,
    departureCity: "Fes",
    endingCity: "Fes",
    tripType: "round-trip",
    tourType: "private",
    route: ["Fes", "Ifrane", "Midelt", "Merzouga", "Fes"],
    notes:
      "TODO: Confirm itinerary, accommodation partners, prices, and inclusions before publishing. Do not create a commercial page until confirmed.",
  },
  {
    slug: "3-day-fes-to-merzouga-to-marrakech-desert-tour",
    status: "draft",
    title: "3-Day Fes to Merzouga to Marrakech Desert Tour",
    duration: "3 days / 2 nights",
    durationDays: 3,
    departureCity: "Fes",
    endingCity: "Marrakech",
    tripType: "one-way",
    tourType: "private",
    route: ["Fes", "Merzouga", "Dades Valley", "Marrakech"],
    notes:
      "TODO: Confirm itinerary, accommodation partners, prices, and inclusions before publishing.",
  },
  {
    slug: "4-day-marrakech-to-merzouga-to-fes-desert-tour",
    status: "draft",
    title: "4-Day Marrakech to Merzouga to Fes Desert Tour",
    duration: "4 days / 3 nights",
    durationDays: 4,
    departureCity: "Marrakech",
    endingCity: "Fes",
    tripType: "one-way",
    tourType: "private",
    route: ["Marrakech", "Ait Ben Haddou", "Dades Valley", "Merzouga", "Fes"],
    notes:
      "TODO: Confirm itinerary, prices, and inclusions before publishing. One extra desert day before north leg to Fes.",
  },
  {
    slug: "5-day-marrakech-dades-merzouga-draa-marrakech-tour",
    status: "draft",
    title: "5-Day Marrakech – Dades – Merzouga – Draa Valley – Marrakech",
    duration: "5 days / 4 nights",
    durationDays: 5,
    departureCity: "Marrakech",
    endingCity: "Marrakech",
    tripType: "round-trip",
    tourType: "private",
    route: ["Marrakech", "Dades Valley", "Todra Gorge", "Merzouga", "Draa Valley", "Marrakech"],
    notes:
      "TODO: Confirm the Draa Valley return leg is genuinely operational. Confirm accommodation at each stop, prices, and inclusions before publishing.",
  },
  {
    slug: "2-day-fes-to-merzouga-to-fes-desert-tour",
    status: "draft",
    title: "2-Day Fes to Merzouga to Fes Desert Tour (Short)",
    duration: "2 days / 1 night",
    durationDays: 2,
    departureCity: "Fes",
    endingCity: "Fes",
    tripType: "round-trip",
    tourType: "private",
    route: ["Fes", "Merzouga", "Fes"],
    notes:
      "TODO: Confirm feasibility, total distance, and honest driving time. Do not publish without confirming this is genuinely comfortable from Fes. A 2-day Marrakech–Merzouga commercial page must NOT be created.",
  },
];

// ---------------------------------------------------------------------------
// Helper exports
// ---------------------------------------------------------------------------

export { siteUrl };

export function getTourBySlug(slug: string) {
  return tours.find((tour) => tour.slug === slug && tour.status === "published");
}

export function getRelatedTours(slug: string) {
  const tour = getTourBySlug(slug);
  if (!tour) return tours.filter((t) => t.slug !== slug && t.status === "published");
  return tour.relatedTourSlugs
    .map((s) => getTourBySlug(s))
    .filter((t): t is Tour => t !== undefined);
}

export function getPriceForGroup(tour: Tour, people: number) {
  const groupSize = tour.maximumGroupSize
    ? Math.min(tour.maximumGroupSize, Math.max(2, people))
    : Math.max(2, people);
  const tier = tour.priceTiers.find(
    (priceTier) =>
      groupSize >= priceTier.minPeople &&
      (priceTier.maxPeople === undefined || groupSize <= priceTier.maxPeople),
  );

  return tier ?? tour.priceTiers[tour.priceTiers.length - 1];
}
