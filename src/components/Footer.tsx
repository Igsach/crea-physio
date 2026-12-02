import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";

export function Footer() {
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Crea Physio (Demo), I would like to enquire about a physiotherapy consultation."
  )}`;

  return (
    <footer className="border-t border-[#DCEAE2] bg-[#19354D] pb-24 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#178C83] text-white">
                <svg viewBox="0 0 32 32" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path
                    d="M7 20C10.5 11 16 10 19.5 16C22 20.5 25 14 26 11"
                    stroke="#B5D9C2"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="25.5" cy="10.5" r="2.5" fill="#FFFFFF" />
                </svg>
              </span>
              <div>
                <span className="block text-lg font-bold text-white">Crea Physio</span>
                <span className="block text-xs text-[#B5D9C2]">
                  Physiotherapy &amp; Rehabilitation
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              {siteConfig.tagline} Calm, patient-centric physical therapy and structured
              movement rehabilitation in a welcoming clinical studio.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#116D66]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Enquiry (Demo)
            </a>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B5D9C2]">
              Physiotherapy Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#B5D9C2]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Centre & Care */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B5D9C2]">
              Centre &amp; Patient Info
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {[
                { label: "About Our Centre", href: "/about" },
                { label: "Meet Our Physiotherapists", href: "/therapists" },
                { label: "Rehabilitation Programs", href: "/programs" },
                { label: "Equipment & Facilities", href: "/facilities" },
                { label: "Patient Journey", href: "/patient-journey" },
                { label: "Session Packages", href: "/packages" },
                { label: "Pricing (Demo)", href: "/pricing" },
                { label: "Patient Testimonials", href: "/testimonials" },
                { label: "Recovery Stories", href: "/recovery-stories" },
                { label: "Physiotherapy Blog", href: "/blog" },
                { label: "FAQ", href: "/faq" },
                { label: "Patient Enquiry Dashboard", href: "/enquiries" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#B5D9C2]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#B5D9C2]">
              Visit &amp; Hours (Demo)
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B5D9C2]" aria-hidden="true" />
                <span>
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B5D9C2]" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B5D9C2]" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B5D9C2]" aria-hidden="true" />
                <div className="space-y-1">
                  {siteConfig.contact.hours.map((h) => (
                    <div key={h.days}>
                      <span className="font-medium text-white">{h.days}:</span> {h.time}
                    </div>
                  ))}
                </div>
              </li>
            </ul>
            <Link
              href="/book"
              className="mt-5 inline-flex rounded-xl border border-[#B5D9C2]/50 px-4 py-2 text-sm font-semibold text-[#B5D9C2] transition-colors hover:bg-white/10"
            >
              Book Consultation →
            </Link>
          </div>
        </div>

        {/* Bottom Disclaimer */}
        <div className="mt-12 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/70">
          <p>{siteConfig.demoNotice}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} Crea Physio (Fictional Healthcare Portfolio Demonstration).
          </p>
        </div>
      </div>
    </footer>
  );
}
