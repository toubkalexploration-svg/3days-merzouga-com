import { operatorGoogleProfileUrl, operatorName, operatorUrl } from "../data/site";

export function OperatorTrustCard() {
  return (
    <aside className="rounded-2xl bg-[#132028] p-6 text-white shadow-xl ring-1 ring-black/5 sm:p-7" aria-labelledby="operator-card-title">
      <p className="text-xs font-black uppercase tracking-[0.22em] text-[#84e9bd]">Verify before you book</p>
      <h3 id="operator-card-title" className="mt-3 text-2xl font-black tracking-tight">
        A real local operator, easy to check.
      </h3>
      <p className="mt-3 text-sm leading-6 text-white/75">
        3 Days Merzouga is operated by {operatorName}. Review the established operator profile and public traveler feedback before making a decision.
      </p>
      <ul className="mt-5 space-y-3 text-sm font-bold text-white/90">
        <li className="flex gap-3"><span className="text-[#84e9bd]" aria-hidden="true">✓</span>Direct contact with the Morocco-based team</li>
        <li className="flex gap-3"><span className="text-[#84e9bd]" aria-hidden="true">✓</span>Written availability and price confirmation</li>
        <li className="flex gap-3"><span className="text-[#84e9bd]" aria-hidden="true">✓</span>No payment required to request a quote</li>
      </ul>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <a href={operatorGoogleProfileUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-white px-4 py-3 text-center text-sm font-black text-slate-950 transition hover:bg-[#84e9bd]">
          Check Google profile
        </a>
        <a href={operatorUrl} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/25 px-4 py-3 text-center text-sm font-black text-white transition hover:bg-white/10">
          Visit operator website
        </a>
      </div>
    </aside>
  );
}
