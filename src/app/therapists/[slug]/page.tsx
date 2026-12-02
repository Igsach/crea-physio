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
  GraduationCap,
  Globe,
  ShieldAlert,
} from "lucide-react";
import { therapists, getTherapistBySlug } from "@/data/therapists";
import { services } from "@/data/services";

export function generateStaticParams() {
  return therapists.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const therapist = getTherapistBySlug(slug);
  if (!therapist) return { title: "Therapist Not Found" };
  return {
    title: `${therapist.name} — Physiotherapist Profile`,
    description: `${therapist.name}, ${therapist.specialization}. ${therapist.shortBio}`,
  };
}

export default async function TherapistProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const therapist = getTherapistBySlug(slug);
  if (!therapist) notFound();

  const matchingServices = services.filter((s) =>
    therapist.specialties.includes(s.title)
  );

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/therapists"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#178C83] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to All Physiotherapists
        </Link>

        {/* Profile Header */}
        <div className="mt-6 grid gap-10 rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white p-3">
              <Image
                src={therapist.image}
                alt={therapist.name}
                width={400}
                height={480}
                className="mx-auto h-80 w-full rounded-2xl object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-8">
            <span className="inline-flex rounded-full bg-[#B5D9C2]/55 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#19354D]">
              {therapist.experience}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-[#19354D] sm:text-4xl">
              {therapist.name}
            </h1>
            <p className="mt-1 text-base font-semibold text-[#178C83]">{therapist.title}</p>
            <p className="mt-2 text-sm font-medium text-[#526474]">{therapist.qualification}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
                  Primary Focus
                </p>
                <p className="mt-1 text-sm font-bold text-[#19354D]">
                  {therapist.specialization}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
                  Languages Spoken
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-sm font-bold text-[#19354D]">
                  <Globe className="h-4 w-4 text-[#178C83]" aria-hidden="true" />
                  {therapist.languages.join(", ")}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/book?therapist=${therapist.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-6 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Book with {therapist.name}
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCEAE2] bg-white px-5 py-3 text-sm font-semibold text-[#19354D] hover:border-[#178C83]"
              >
                Send Clinic Enquiry
              </Link>
            </div>
          </div>
        </div>

        {/* Bio, Clinical Approach, Schedule */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="rounded-3xl border border-[#DCEAE2] bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#19354D]">Clinical Biography</h2>
              <p className="mt-3 text-base leading-relaxed text-[#263746]">
                {therapist.biography}
              </p>

              <h3 className="mt-6 text-lg font-bold text-[#19354D]">Care Approach</h3>
              <p className="mt-2 text-base leading-relaxed text-[#526474]">
                {therapist.clinicalApproach}
              </p>
            </section>

            <section className="rounded-3xl border border-[#DCEAE2] bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#19354D]">
                <GraduationCap className="h-5 w-5 text-[#178C83]" aria-hidden="true" />
                Qualifications &amp; Continuing Education (Demo)
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#263746]">
                {therapist.education.map((edu) => (
                  <li key={edu} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
                    <span>{edu}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Schedule & Services */}
          <div className="space-y-6 lg:col-span-5">
            <section className="rounded-3xl border border-[#DCEAE2] bg-white p-6 sm:p-8">
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#19354D]">
                <Clock className="h-5 w-5 text-[#178C83]" aria-hidden="true" />
                Consultation Schedule
              </h2>
              <p className="mt-2 text-sm text-[#526474]">{therapist.scheduleSummary}</p>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
                  Clinic Days
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {therapist.consultationDays.map((day) => (
                    <span
                      key={day}
                      className="rounded-full bg-[#F3F8F5] px-3 py-1 text-xs font-semibold text-[#19354D]"
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
                  Typical Sample Time Slots
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {therapist.timeSlots.map((slot) => (
                    <Link
                      key={slot}
                      href={`/book?therapist=${therapist.slug}`}
                      className="rounded-xl border border-[#DCEAE2] px-3 py-1.5 text-xs font-semibold text-[#178C83] transition-colors hover:bg-[#178C83] hover:text-white"
                    >
                      {slot}
                    </Link>
                  ))}
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#19354D]">Services Supported</h2>
              <ul className="mt-4 space-y-2.5">
                {matchingServices.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="block rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#19354D] transition-colors hover:text-[#178C83]"
                    >
                      {service.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <div className="flex items-start gap-2.5 rounded-2xl border border-[#DCEAE2] bg-white p-4 text-xs text-[#526474]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
              <p>
                Fictional demo clinician profile created for the Crea Physio healthcare website
                portfolio demonstration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
