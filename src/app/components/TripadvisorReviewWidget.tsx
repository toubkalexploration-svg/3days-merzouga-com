"use client";

import Script from "next/script";

const widgetScript =
  "https://www.jscache.com/wejs?wtype=cdswritereviewlgvi&uniq=961&locationId=34844044&lang=en_US&display_version=2";

const writeReviewUrl =
  "https://www.tripadvisor.com/UserReviewEdit-g293734-d34844044-3_Day_Marrakech_to_Merzouga_Desert_Tours_with_Camel_Trekking-Marrakech_Marrakech_Safi.html";

export function TripadvisorReviewWidget() {
  return (
    <aside
      className="relative overflow-hidden rounded-2xl bg-[#132028] p-6 text-white shadow-xl ring-1 ring-black/5 sm:p-7"
      aria-labelledby="tripadvisor-review-title"
    >
      <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#00aa6c]/20 blur-2xl" aria-hidden="true" />
      <div className="relative">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#84e9bd]">Travelled with us?</p>
        <h3 id="tripadvisor-review-title" className="mt-3 text-2xl font-black tracking-tight">
          Share your experience on TripAdvisor.
        </h3>
        <p className="mt-3 text-sm leading-6 text-white/75">
          Your honest review helps future travelers plan their Morocco journey with confidence.
        </p>

        <div className="mt-6 flex min-h-28 items-center justify-center rounded-xl bg-white p-4 text-slate-900 shadow-inner">
          <div id="TA_cdswritereviewlgvi961" className="TA_cdswritereviewlgvi">
            <ul id="TjChkmsMP" className="TA_links DFn6Rv">
              <li id="GszLBHyBS" className="IHCa43">
                <a target="_blank" rel="noopener noreferrer" href={writeReviewUrl}>
                  {/* This third-party widget requires TripAdvisor's supplied SVG fallback markup. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://static.tacdn.com/img2/brand_refresh/Tripadvisor_lockup_horizontal_secondary_registered.svg"
                    alt="TripAdvisor"
                    className="mx-auto h-auto w-full max-w-52"
                  />
                  <span className="sr-only">Write a review on TripAdvisor</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <Script
        id="tripadvisor-write-review-widget"
        src={widgetScript}
        strategy="lazyOnload"
        data-loadtrk=""
        onLoad={(event) => {
          event.currentTarget.dataset.loadtrk = "true";
        }}
      />
    </aside>
  );
}
