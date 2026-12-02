import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UserCheck,
  BookOpenCheck,
  Activity,
  Quote,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { therapists } from "@/data/therapists";
import { facilities } from "@/data/programs";
import { sessionPackages } from "@/data/packages";
import { testimonials, blogPosts, faqs } from "@/data/community";
import { SectionHeading } from "@/components/SectionHeading";
import { FaqAccordion } from "@/components/FaqAccordion";

const whyIconMap = {
  UserCheck,
  BookOpenCheck,
  Sparkles,
  Activity,
} as const;

export default function HomePage() {
  const popularServices = services.filter((s) => s.popular).slice(0, 6);
  const featuredTherapists = therapists.filter((t) => t.featured);
  const featuredFacilities = facilities.slice(0, 3);
  const featuredArticles = blogPosts.slice(0, 3);
  const homeTestimonials = testimonials.slice(0, 3);
  const homeFaqs = faqs.slice(0, 5);

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hello Crea Physio (Demo), I would like to enquire about booking a consultation."
  )}`;

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F3F8F5] subtle-grid-pattern">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B5D9C2] bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#178C83] shadow-xs">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Supportive, Patient-Centric Rehabilitation (Demo)
            </span>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#19354D] sm:text-5xl lg:text-[3.35rem]">
              Move Better. Recover Stronger. Live More Actively.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#263746] sm:text-lg">
              Welcome to <strong>Crea Physio</strong>—a calm, modern physiotherapy and
              rehabilitation centre dedicated to helping you understand your body, restore
              comfortable movement, and build lasting physical confidence at your own pace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#116D66] sm:text-base"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book a Session
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-xl border border-[#19354D]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#19354D] transition-all hover:border-[#178C83] hover:text-[#178C83] sm:text-base"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-[#DCEAE2] pt-6">
              <div>
                <p className="text-xl font-bold text-[#19354D] sm:text-2xl">1-on-1</p>
                <p className="text-xs text-[#526474] sm:text-sm">50–60 min Assessments</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#19354D] sm:text-2xl">9 Specialties</p>
                <p className="text-xs text-[#526474] sm:text-sm">Spine, Sport &amp; Neuro</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#19354D] sm:text-2xl">Movement Lab</p>
                <p className="text-xs text-[#526474] sm:text-sm">Reformer &amp; Force-Plates</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white p-3 shadow-xl">
              <Image
                src="/images/scenes/hero-rehab.svg"
                alt="Physiotherapist guiding a patient through a calm supported shoulder mobility exercise at Crea Physio"
                width={960}
                height={640}
                priority
                className="h-auto w-full rounded-2xl object-cover"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F3F8F5] px-4 py-3 text-xs text-[#263746] sm:text-sm">
                <span className="font-semibold text-[#19354D]">
                  Calm Studio Care • No Rushed Consultations
                </span>
                <Link
                  href="/patient-journey"
                  className="font-semibold text-[#178C83] hover:underline"
                >
                  See Your First Visit →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT CREA PHYSIO */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-3">
              <Image
                src="/images/scenes/about-clinic.svg"
                alt="Sunlit private physiotherapy consultation and treatment suite at Crea Physio"
                width={800}
                height={560}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Crea Physio"
              title="Thoughtful, Unhurried Care Built Around Real Life"
              description="We created Crea Physio as an antidote to rushed appointments and intimidating gym spaces. Whether you are easing persistent back tension, rebuilding after surgery, or strengthening balance for active ageing, we meet you where you are."
            />
            <ul className="mt-6 space-y-3 text-sm text-[#263746] sm:text-base">
              {[
                "Dedicated 1-on-1 private consultation rooms and open movement studio",
                "Clear, plain-language explanations without unnecessary medical jargon",
                "Realistic home programs designed around your actual daily schedule",
                "Transparent demonstration pricing and flexible session packages",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl bg-[#19354D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#244866]"
              >
                About Our Centre
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAE2] px-5 py-3 text-sm font-semibold text-[#19354D] transition-colors hover:bg-[#F3F8F5]"
              >
                Explore Rehab Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR PHYSIOTHERAPY SERVICES */}
      <section className="bg-[#F3F8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Physiotherapy Services"
              title="Targeted Rehabilitation for Every Stage of Movement"
              description="Explore our most requested consultations—from sports recovery and spine care to post-surgical and active-ageing therapy."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#19354D] shadow-xs ring-1 ring-[#DCEAE2] transition-colors hover:text-[#178C83]"
            >
              View All 9 Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white transition-all hover:-translate-y-0.5 hover:border-[#178C83]/50 hover:shadow-lg"
              >
                <div className="bg-[#F3F8F5] p-3">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={800}
                    height={560}
                    className="h-44 w-full rounded-2xl object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#F3F8F5] px-3 py-1 text-xs font-semibold text-[#178C83]">
                      {service.category}
                    </span>
                    <span className="text-xs font-medium text-[#526474]">{service.duration}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#19354D] transition-colors group-hover:text-[#178C83]">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#526474]">
                    {service.shortDescription}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#178C83]">
                    View Service Details
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED THERAPISTS */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Meet Our Physiotherapists"
              title="Supportive Specialists Who Listen First"
              description="All profiles below are fictional demonstration clinicians showcasing Crea Physio's multidisciplinary team structure."
            />
            <Link
              href="/therapists"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-5 py-3 text-sm font-semibold text-[#19354D] transition-colors hover:border-[#178C83]"
            >
              View All 6 Therapists
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredTherapists.map((therapist) => (
              <div
                key={therapist.slug}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white transition-shadow hover:shadow-lg"
              >
                <div className="bg-[#F3F8F5] p-4">
                  <Image
                    src={therapist.image}
                    alt={`${therapist.name} portrait`}
                    width={400}
                    height={480}
                    className="mx-auto h-64 w-full rounded-2xl object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                    {therapist.experience}
                  </span>
                  <h3 className="mt-1.5 text-xl font-bold text-[#19354D]">{therapist.name}</h3>
                  <p className="text-xs font-medium text-[#526474]">{therapist.qualification}</p>
                  <p className="mt-3 text-sm font-semibold text-[#19354D]">
                    {therapist.specialization}
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#526474]">
                    {therapist.shortBio}
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t border-[#EDF4F0] pt-4">
                    <Link
                      href={`/therapists/${therapist.slug}`}
                      className="text-sm font-semibold text-[#19354D] hover:text-[#178C83]"
                    >
                      View Profile
                    </Link>
                    <Link
                      href={`/book?therapist=${therapist.slug}`}
                      className="ml-auto rounded-xl bg-[#178C83] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#116D66]"
                    >
                      Book Session
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE CREA PHYSIO + 6. REHABILITATION APPROACH */}
      <section className="bg-[#19354D] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#B5D9C2]">
              Why Choose Crea Physio
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Calm Precision Meets Human Encouragement
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80 sm:text-lg">
              We focus on clear communication, measurable movement progress, and realistic
              rehabilitation habits—without overpromising or rushing your care.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.whyChooseUs.map((item) => {
              const Icon = whyIconMap[item.icon as keyof typeof whyIconMap] ?? Activity;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#178C83] text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
                </div>
              );
            })}
          </div>

          {/* Our Rehabilitation Approach */}
          <div className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B5D9C2]">
                  Our Rehabilitation Approach
                </p>
                <h3 className="mt-1.5 text-2xl font-bold text-white sm:text-3xl">
                  Four Clear Phases From First Assessment to Active Independence
                </h3>
              </div>
              <Link
                href="/programs"
                className="text-sm font-semibold text-[#B5D9C2] hover:underline"
              >
                See Structured Programs →
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-4">
              {siteConfig.rehabApproach.map((item) => (
                <div key={item.step} className="rounded-2xl bg-[#13293C] p-5">
                  <span className="text-xs font-bold tracking-widest text-[#B5D9C2]">
                    PHASE {item.step}
                  </span>
                  <h4 className="mt-2 text-lg font-bold text-white">{item.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. MODERN THERAPY EQUIPMENT */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Equipment & Facilities"
              title="Purpose-Built Movement Lab & Private Treatment Suites"
              description="Modern clinical rehabilitation apparatus designed to measure symmetry, reduce joint strain, and support safe balance practice."
            />
            <Link
              href="/facilities"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-5 py-3 text-sm font-semibold text-[#19354D] hover:border-[#178C83]"
            >
              Tour All Facilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredFacilities.map((facility) => (
              <div
                key={facility.id}
                className="overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white"
              >
                <div className="bg-[#F3F8F5] p-3">
                  <Image
                    src={facility.image}
                    alt={facility.name}
                    width={960}
                    height={560}
                    className="h-48 w-full rounded-2xl object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                    {facility.zone}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-[#19354D]">{facility.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526474]">
                    {facility.description}
                  </p>
                  <p className="mt-3 rounded-xl bg-[#F3F8F5] px-3 py-2 text-xs font-medium text-[#19354D]">
                    Focus: {facility.clinicalPurpose}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PATIENT JOURNEY */}
      <section className="bg-[#F3F8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Patient Journey"
            title="What Your Experience at Crea Physio Looks Like"
            description="From your initial 5-minute online booking to confident self-management, every visit is predictable, calm, and transparent."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {siteConfig.patientJourneySteps.map((step) => (
              <div
                key={step.phase}
                className="flex flex-col rounded-3xl border border-[#DCEAE2] bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#178C83] px-3 py-1 text-xs font-bold text-white">
                    {step.phase}
                  </span>
                  <span className="text-xs font-medium text-[#526474]">{step.duration}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#19354D]">{step.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#526474]">{step.summary}</p>
                <ul className="mt-4 space-y-1.5 border-t border-[#EDF4F0] pt-4 text-xs text-[#263746]">
                  {step.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#178C83]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/patient-journey"
              className="inline-flex items-center gap-2 rounded-xl bg-[#19354D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#234868]"
            >
              Explore Full Patient Journey
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. SESSION PACKAGES (DEMO PRICING) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Session Packages (Demonstration Pricing)"
            title="Flexible Options for Short Resets or Multi-Week Rehabilitation"
            description="Sample demonstration rates shown below illustrate transparent care tiers. Start with a single consultation or choose a structured recovery package."
            align="center"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {sessionPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-3xl border p-6 transition-shadow hover:shadow-lg ${
                  pkg.highlighted
                    ? "border-[#178C83] bg-[#F3F8F5] ring-2 ring-[#178C83]/20"
                    : "border-[#DCEAE2] bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                    {pkg.sessionsCount} {pkg.sessionsCount === 1 ? "Session" : "Sessions"}
                  </span>
                  {pkg.badge && (
                    <span className="rounded-full bg-[#178C83] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {pkg.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-xl font-bold text-[#19354D]">{pkg.name}</h3>
                <p className="mt-1 text-xs text-[#526474]">{pkg.subtitle}</p>

                <div className="mt-5 border-y border-[#DCEAE2] py-4">
                  <span className="text-3xl font-extrabold text-[#19354D]">${pkg.demoPrice}</span>
                  <span className="ml-1.5 text-xs font-medium text-[#526474]">
                    Demo Rate ({pkg.validity})
                  </span>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5 text-sm text-[#263746]">
                  {pkg.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/book?package=${pkg.id}`}
                  className={`mt-6 inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    pkg.highlighted
                      ? "bg-[#178C83] text-white hover:bg-[#116D66]"
                      : "bg-[#19354D] text-white hover:bg-[#234868]"
                  }`}
                >
                  Select in Booking Demo
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm">
            <Link href="/packages" className="font-semibold text-[#178C83] hover:underline">
              Compare Packages Side-by-Side →
            </Link>
            <span className="text-[#DCEAE2]">|</span>
            <Link href="/pricing" className="font-semibold text-[#19354D] hover:underline">
              View Full Demonstration Price List →
            </Link>
          </div>
        </div>
      </section>

      {/* 10. PATIENT TESTIMONIALS */}
      <section className="bg-[#F3F8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Patient Testimonials (Demo)"
              title="Stories of Calm, Supportive Progress"
              description="Fictional patient reflections illustrating Crea Physio's reassuring, collaborative care style."
            />
            <div className="flex gap-3">
              <Link
                href="/testimonials"
                className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#19354D] ring-1 ring-[#DCEAE2] hover:text-[#178C83]"
              >
                All Testimonials
              </Link>
              <Link
                href="/recovery-stories"
                className="rounded-xl bg-[#19354D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#234868]"
              >
                Recovery Stories
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {homeTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-3xl border border-[#DCEAE2] bg-white p-6"
              >
                <Quote className="h-7 w-7 text-[#B5D9C2]" aria-hidden="true" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#263746] sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-[#EDF4F0] pt-4">
                  <p className="font-bold text-[#19354D]">{item.patientName}</p>
                  <p className="text-xs font-medium text-[#178C83]">
                    {item.serviceTag} • With {item.therapistName}
                  </p>
                  <p className="mt-1 text-[11px] text-[#526474]">{item.context}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. HEALTH & MOVEMENT ARTICLES */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Physiotherapy Blog"
              title="Health & Movement Articles"
              description="Evidence-informed guides on posture variety, tendon loading, post-surgery milestones, and active ageing."
            />
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-5 py-3 text-sm font-semibold text-[#19354D] hover:border-[#178C83]"
            >
              Read All Articles
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white transition-all hover:shadow-lg"
              >
                <div className="bg-[#F3F8F5] p-3">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={560}
                    className="h-44 w-full rounded-2xl object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-[#526474]">
                    <span className="font-semibold text-[#178C83]">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold leading-snug text-[#19354D] group-hover:text-[#178C83]">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#526474]">
                    {post.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#178C83]">
                    Read Article →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. FAQS */}
      <section className="bg-[#F3F8F5] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Clear Answers Before You Visit"
            description="Everything you may want to know about referrals, session length, demonstration pricing, and what to wear."
            align="center"
          />
          <div className="mt-10">
            <FaqAccordion items={homeFaqs} />
          </div>
          <div className="mt-8 text-center">
            <Link href="/faq" className="text-sm font-semibold text-[#178C83] hover:underline">
              View All FAQs →
            </Link>
          </div>
        </div>
      </section>

      {/* 13. CONTACT DETAILS & FINAL CTA */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-[#DCEAE2] bg-[#19354D] text-white shadow-xl">
            <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#B5D9C2]">
                  Visit Crea Physio (Demo Clinic)
                </span>
                <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                  Ready to Begin a Calm, Supportive Recovery Plan?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80">
                  Book a demonstration physiotherapy session online, explore our patient enquiry
                  dashboard, or reach out via WhatsApp with your questions.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/book"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#116D66]"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Book a Session
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                  >
                    <MessageCircle className="h-4 w-4 text-[#B5D9C2]" aria-hidden="true" />
                    WhatsApp Enquiry
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold text-[#B5D9C2] hover:underline"
                  >
                    Contact Page →
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl bg-white/10 p-6 lg:col-span-5">
                <h3 className="text-lg font-bold text-white">Clinic Location &amp; Hours</h3>
                <ul className="mt-4 space-y-4 text-sm text-white/85">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B5D9C2]" aria-hidden="true" />
                    <span>
                      {siteConfig.contact.addressLine1}
                      <br />
                      {siteConfig.contact.addressLine2}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#B5D9C2]" aria-hidden="true" />
                    <span>{siteConfig.contact.phone}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B5D9C2]" aria-hidden="true" />
                    <div className="space-y-1">
                      {siteConfig.contact.hours.map((h) => (
                        <div key={h.days}>
                          <span className="font-semibold text-white">{h.days}:</span> {h.time}
                        </div>
                      ))}
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
