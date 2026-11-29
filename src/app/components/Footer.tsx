import Image from "next/image";
import Link from "next/link";
import { contactEmail, contactMailtoUrl, contactPhoneDisplay, contactWhatsAppUrl } from "../data/contact";
import { operatorName, operatorUrl } from "../data/site";

const pageLinks = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/booking-policy", label: "Booking Policy" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[linear-gradient(180deg,#132028,#0d171d)] text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">3 Days Merzouga footer</h2>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1fr_auto] md:items-start lg:px-8">
        <div className="max-w-md">
          <Link href="/" className="inline-flex items-center gap-3" aria-label="3 Days Merzouga home">
            <Image
              src="/logo-transparent.png"
              alt="3 Days Merzouga logo"
              width={88}
              height={106}
              unoptimized
              className="h-16 w-14 object-contain"
            />
            <span>
              <span className="block text-sm font-black uppercase tracking-[0.18em] text-[#e8b86f]">3 Days Merzouga</span>
              <span className="mt-1 block text-xs font-bold text-white/55">Marrakech to Merzouga desert tours</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-white/62">
            Focused Marrakech to Merzouga desert tours for couples, families, and private groups, with Dades Valley, Todra Gorge, Erg Chebbi dunes, and Sahara camp nights.
          </p>
          <p className="mt-3 text-xs leading-5 text-white/55">
            3 Days Merzouga is operated by <a href={operatorUrl} className="font-bold text-[#e8b86f] transition hover:text-white">{operatorName}</a>.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 md:gap-12">
          <nav className="grid gap-3 text-sm font-bold" aria-label="Footer pages">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/42">Quick Links</h3>
            {pageLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-white/72 transition hover:text-[#e8b86f]">
                {link.label}
              </Link>
            ))}
          </nav>

          <address className="grid gap-3 text-sm font-bold not-italic text-white/72">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/42">Contact</h3>
            <a href={contactWhatsAppUrl} className="transition hover:text-[#e8b86f]" aria-label="Contact 3 Days Merzouga on WhatsApp">
              WhatsApp: {contactPhoneDisplay}
            </a>
            <a href={contactMailtoUrl} className="break-words transition hover:text-[#e8b86f]">
              {contactEmail}
            </a>
            <span>Marrakech, Morocco</span>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 text-xs text-white/48 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} 3 Days Merzouga. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/booking-policy" className="transition hover:text-white">Booking and refund policy</Link>
            <Link href="/privacy" className="transition hover:text-white">Privacy policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
