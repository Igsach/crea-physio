import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Building2,
  Info,
  Shirt,
  ShieldCheck,
} from "lucide-react";
import { services, getServiceBySlug } from "@/data/services";
import { getTherapistBySlug } from "@/data/therapists";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const leadTherapist = getTherapistBySlug(service.leadTherapistSlug);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#178C83] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Services
        </Link>

        {/* Service Hero */}
        <div className="mt-6 grid items-center gap-10 rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#178C83]">
              {service.category}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold text-[#19354D] sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#263746]">
              {service.overview}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={`/book?service=${service.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book {service.title}
              </Link>
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAE2] bg-white px-5 py-3 text-sm font-semibold text-[#19354D] hover:border-[#178C83]"
              >
                View Sample Packages
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white p-3">
              <Image
                src={service.image}
                alt={service.title}
                width={800}
                height={560}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left 7 cols */}
          <div className="space-y-8 lg:col-span-7">
            {/* Who May Benefit */}
            <section className="rounded-3xl border border-[#DCEAE2] bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#19354D]">
                Who May Benefit From Consultation
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#263746] sm:text-base">
                {service.whoMayBenefit.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#178C83]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Therapy Approach */}
            <section className="rounded-3xl border border-[#DCEAE2] bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#19354D]">Our Therapy Approach</h2>
              <div className="mt-5 space-y-4">
                {service.therapyApproach.map((step, idx) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-[#EDF4F0] bg-[#F3F8F5]/65 p-5"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-[#178C83]">
                      Focus {idx + 1}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-[#19354D]">{step.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#526474]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Available Facilities */}
            <section className="rounded-3xl border border-[#DCEAE2] bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-2xl font-bold text-[#19354D]">
                <Building2 className="h-6 w-6 text-[#178C83]" aria-hidden="true" />
                Available Studio Facilities
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.availableFacilities.map((facility) => (
                  <div
                    key={facility}
                    className="rounded-2xl bg-[#F3F8F5] px-4 py-3 text-sm font-medium text-[#19354D]"
                  >
                    {facility}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right 5 cols */}
          <div className="space-y-6 lg:col-span-5">
            {/* Session Information */}
            <section className="rounded-3xl border border-[#DCEAE2] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#19354D]">Session Information</h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#19354D]">Initial Consultation</dt>
                    <dd className="text-[#526474]">{service.sessionInformation.initialDuration}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#19354D]">Follow-Up Sessions</dt>
                    <dd className="text-[#526474]">{service.sessionInformation.followUpDuration}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shirt className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#19354D]">Suggested Attire</dt>
                    <dd className="text-[#526474]">{service.sessionInformation.whatToWear}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#19354D]">Helpful Preparation</dt>
                    <dd className="text-[#526474]">{service.sessionInformation.notes}</dd>
                  </div>
                </div>
              </dl>
            </section>

            {/* Lead Therapist Profile Card */}
            {leadTherapist && (
              <section className="rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                  Lead Clinician for This Service (Demo)
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <Image
                    src={leadTherapist.image}
                    alt={leadTherapist.name}
                    width={96}
                    height={112}
                    className="h-20 w-20 rounded-2xl bg-white object-contain p-1"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[#19354D]">{leadTherapist.name}</h3>
                    <p className="text-xs text-[#526474]">{leadTherapist.qualification}</p>
                    <p className="mt-1 text-xs font-semibold text-[#178C83]">
                      {leadTherapist.experience}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#263746]">
                  {leadTherapist.shortBio}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/therapists/${leadTherapist.slug}`}
                    className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-[#19354D] ring-1 ring-[#DCEAE2] hover:text-[#178C83]"
                  >
                    View Therapist Profile
                  </Link>
                  <Link
                    href={`/book?service=${service.slug}&therapist=${leadTherapist.slug}`}
                    className="rounded-xl bg-[#178C83] px-4 py-2 text-xs font-semibold text-white hover:bg-[#116D66]"
                  >
                    Book With {leadTherapist.name.split(" ")[0]}
                  </Link>
                </div>
              </section>
            )}

            {/* Appointment CTA + Ethical Disclaimer */}
            <section className="rounded-3xl bg-[#19354D] p-6 text-white sm:p-8">
              <h2 className="text-xl font-bold text-white">Ready to Schedule?</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Select your preferred date, therapist, and sample package in our interactive booking
                form.
              </p>
              <Link
                href={`/book?service=${service.slug}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#178C83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book {service.title}
              </Link>
            </section>

            <div className="flex items-start gap-2.5 rounded-2xl border border-[#DCEAE2] bg-white p-4 text-xs leading-relaxed text-[#526474]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
              <p>{service.careDisclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
