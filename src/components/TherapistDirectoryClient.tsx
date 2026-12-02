"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, Clock, Globe } from "lucide-react";
import type { Therapist } from "@/data/therapists";

interface TherapistDirectoryClientProps {
  therapists: Therapist[];
}

export function TherapistDirectoryClient({ therapists }: TherapistDirectoryClientProps) {
  const [query, setQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All Specialties");

  const allSpecialties = useMemo(() => {
    const set = new Set<string>();
    therapists.forEach((t) => t.specialties.forEach((s) => set.add(s)));
    return ["All Specialties", ...Array.from(set).sort()];
  }, [therapists]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return therapists.filter((t) => {
      const matchesSpecialty =
        selectedSpecialty === "All Specialties" || t.specialties.includes(selectedSpecialty);
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.specialization.toLowerCase().includes(q) ||
        t.qualification.toLowerCase().includes(q) ||
        t.specialties.some((s) => s.toLowerCase().includes(q)) ||
        t.consultationDays.some((d) => d.toLowerCase().includes(q));
      return matchesSpecialty && matchesQuery;
    });
  }, [therapists, query, selectedSpecialty]);

  return (
    <div>
      {/* Search & Filter Bar */}
      <div className="rounded-3xl border border-[#DCEAE2] bg-white p-5 shadow-xs sm:p-6">
        <div className="grid gap-4 md:grid-cols-12">
          <div className="relative md:col-span-7">
            <label htmlFor="therapist-search" className="sr-only">
              Search physiotherapists by name, specialty, or consultation day
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526474]"
              aria-hidden="true"
            />
            <input
              id="therapist-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, specialty, or day (e.g. Back Pain, Saturday, Elena)..."
              className="w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] py-3 pl-10 pr-4 text-sm text-[#19354D] placeholder:text-[#526474] focus:border-[#178C83] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="md:col-span-5">
            <label htmlFor="therapist-specialty-filter" className="sr-only">
              Filter by service specialty
            </label>
            <select
              id="therapist-specialty-filter"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-4 py-3 text-sm font-medium text-[#19354D] focus:border-[#178C83] focus:bg-white focus:outline-none"
            >
              {allSpecialties.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-3 text-xs text-[#526474]">
          Showing {filtered.length} of {therapists.length} fictional demonstration physiotherapists
        </p>
      </div>

      {/* Directory Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-10 text-center">
          <p className="text-lg font-bold text-[#19354D]">No matching therapists found</p>
          <p className="mt-2 text-sm text-[#526474]">
            Try clearing your search or selecting &ldquo;All Specialties&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedSpecialty("All Specialties");
            }}
            className="mt-4 rounded-xl bg-[#178C83] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((therapist) => (
            <article
              key={therapist.slug}
              className="flex flex-col overflow-hidden rounded-3xl border border-[#DCEAE2] bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="bg-[#F3F8F5] p-4">
                <Image
                  src={therapist.image}
                  alt={`${therapist.name} profile portrait`}
                  width={400}
                  height={480}
                  className="mx-auto h-64 w-full rounded-2xl object-contain"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
                  {therapist.experience}
                </span>
                <h2 className="mt-1.5 text-xl font-bold text-[#19354D]">{therapist.name}</h2>
                <p className="text-xs font-medium text-[#526474]">{therapist.title}</p>
                <p className="mt-2 text-xs text-[#263746]">{therapist.qualification}</p>

                <p className="mt-3 text-sm font-semibold text-[#19354D]">
                  {therapist.specialization}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#526474]">
                  {therapist.shortBio}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-[#EDF4F0] pt-4 text-xs text-[#526474]">
                  <p className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#178C83]" aria-hidden="true" />
                    <span>{therapist.scheduleSummary}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#178C83]" aria-hidden="true" />
                    <span>Languages: {therapist.languages.join(", ")}</span>
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <Link
                    href={`/therapists/${therapist.slug}`}
                    className="flex-1 rounded-xl border border-[#DCEAE2] py-2.5 text-center text-sm font-semibold text-[#19354D] transition-colors hover:bg-[#F3F8F5]"
                  >
                    Full Profile
                  </Link>
                  <Link
                    href={`/book?therapist=${therapist.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#178C83] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#116D66]"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Book
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
