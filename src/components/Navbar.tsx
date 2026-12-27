"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Calendar, ChevronDown, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";

const careDropdownLinks = [
  { label: "All Physiotherapy Services", href: "/services" },
  { label: "Rehabilitation Programs", href: "/programs" },
  { label: "Equipment & Facilities", href: "/facilities" },
  { label: "Patient Journey", href: "/patient-journey" },
];

const communityDropdownLinks = [
  { label: "About Our Centre", href: "/about" },
  { label: "Patient Testimonials", href: "/testimonials" },
  { label: "Recovery Stories", href: "/recovery-stories" },
  { label: "Physiotherapy Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Enquiry Dashboard (Demo)", href: "/enquiries" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCEAE2] bg-white/95 backdrop-blur-md">
      {/* Subtle Top Info Bar */}
      <div className="bg-[#19354D] text-xs text-white/90">
        <div className="mx-auto hidden max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:flex">
          <p className="truncate">
            Crea Physio Portfolio Demo • Calm, Evidence-Informed Rehabilitation Centre
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/enquiries"
              className="text-[#B5D9C2] underline-offset-2 hover:underline"
            >
              Patient Enquiry Dashboard
            </Link>
            <span className="inline-flex items-center gap-1.5 text-white/90">
              <Phone className="h-3.5 w-3.5 text-[#B5D9C2]" aria-hidden="true" />
              {siteConfig.contact.phone}
            </span>
          </div>
        </div>
        {/* Mobile single-line marquee */}
        <div className="crea-marquee overflow-hidden whitespace-nowrap py-1.5 sm:hidden" aria-label="Centre info and contact">
          <div className="crea-marquee-track">
            {[0, 1].map((dup) => (
              <span key={dup} aria-hidden={dup === 1} className="inline-flex items-center gap-5 pr-7">
                <span>Crea Physio Portfolio Demo • Calm, Evidence-Informed Rehabilitation Centre</span>
                <span className="h-1 w-1 rounded-full bg-[#B5D9C2]/80" aria-hidden="true" />
                <Link href="/enquiries" tabIndex={dup === 1 ? -1 : undefined} className="text-[#B5D9C2]">
                  Patient Enquiry Dashboard
                </Link>
                <span className="h-1 w-1 rounded-full bg-[#B5D9C2]/80" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 text-white/90">
                  <Phone className="h-3 w-3 text-[#B5D9C2]" aria-hidden="true" />
                  {siteConfig.contact.phone}
                </span>
                <span className="h-1 w-1 rounded-full bg-[#B5D9C2]/80" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Crea Physio Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#19354D] text-white shadow-sm transition-colors group-hover:bg-[#178C83]">
            <svg
              viewBox="0 0 32 32"
              className="h-6 w-6"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M7 20C10.5 11 16 10 19.5 16C22 20.5 25 14 26 11"
                stroke="#B5D9C2"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx="25.5" cy="10.5" r="2.5" fill="#FFFFFF" />
              <circle cx="8" cy="20" r="2" fill="#178C83" />
            </svg>
          </span>
          <div>
            <span className="block text-lg font-bold tracking-tight text-[#19354D]">
              Crea Physio
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-[#178C83]">
              Physiotherapy &amp; Rehab
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {/* Care Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isActive("/services") ||
                isActive("/programs") ||
                isActive("/facilities") ||
                isActive("/patient-journey")
                  ? "text-[#178C83]"
                  : "text-[#263746] hover:bg-[#F3F8F5] hover:text-[#19354D]"
              }`}
            >
              Services &amp; Care
              <ChevronDown className="h-4 w-4 opacity-70" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full w-64 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-[#DCEAE2] bg-white p-2 shadow-xl">
                {careDropdownLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#263746] transition-colors hover:bg-[#F3F8F5] hover:text-[#178C83]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/therapists"
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/therapists")
                ? "text-[#178C83]"
                : "text-[#263746] hover:bg-[#F3F8F5] hover:text-[#19354D]"
            }`}
          >
            Therapists
          </Link>

          <Link
            href="/packages"
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/packages") || isActive("/pricing")
                ? "text-[#178C83]"
                : "text-[#263746] hover:bg-[#F3F8F5] hover:text-[#19354D]"
            }`}
          >
            Packages &amp; Pricing
          </Link>

          {/* Community / About Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isActive("/about") ||
                isActive("/testimonials") ||
                isActive("/recovery-stories") ||
                isActive("/blog") ||
                isActive("/faq") ||
                isActive("/enquiries")
                  ? "text-[#178C83]"
                  : "text-[#263746] hover:bg-[#F3F8F5] hover:text-[#19354D]"
              }`}
            >
              Centre &amp; Stories
              <ChevronDown className="h-4 w-4 opacity-70" aria-hidden="true" />
            </button>
            <div className="invisible absolute left-0 top-full w-64 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-[#DCEAE2] bg-white p-2 shadow-xl">
                {communityDropdownLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#263746] transition-colors hover:bg-[#F3F8F5] hover:text-[#178C83]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
              isActive("/contact")
                ? "text-[#178C83]"
                : "text-[#263746] hover:bg-[#F3F8F5] hover:text-[#19354D]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/pricing"
            className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[#19354D] transition-colors hover:bg-[#F3F8F5]"
          >
            Pricing
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#116D66] focus:outline-none focus:ring-2 focus:ring-[#178C83] focus:ring-offset-2"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Book a Session
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCEAE2] text-[#19354D] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DCEAE2] bg-white px-4 py-4 lg:hidden">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {[
              { label: "Home", href: "/" },
              { label: "Physiotherapy Services", href: "/services" },
              { label: "Rehabilitation Programs", href: "/programs" },
              { label: "Equipment & Facilities", href: "/facilities" },
              { label: "Meet Our Physiotherapists", href: "/therapists" },
              { label: "Patient Journey", href: "/patient-journey" },
              { label: "Session Packages", href: "/packages" },
              { label: "Pricing", href: "/pricing" },
              { label: "About Our Centre", href: "/about" },
              { label: "Patient Testimonials", href: "/testimonials" },
              { label: "Recovery Stories", href: "/recovery-stories" },
              { label: "Physiotherapy Blog", href: "/blog" },
              { label: "FAQ", href: "/faq" },
              { label: "Patient Enquiry Dashboard (Demo)", href: "/enquiries" },
              { label: "Contact Us", href: "/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                  isActive(item.href)
                    ? "bg-[#F3F8F5] font-semibold text-[#178C83]"
                    : "text-[#263746] hover:bg-[#F3F8F5]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/book"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#178C83] px-5 py-3 text-sm font-semibold text-white"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Book a Session
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
