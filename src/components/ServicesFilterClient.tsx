"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Search } from "lucide-react";
import { serviceCategories, type ServiceItem } from "@/data/services";

interface ServicesFilterClientProps {
  services: ServiceItem[];
}

export function ServicesFilterClient({ services }: ServicesFilterClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Services");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((s) => {
      const catMatch =
        selectedCategory === "All Services" || s.category === selectedCategory;
      const queryMatch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q) ||
        s.overview.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [services, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="rounded-3xl border border-[#DCEAE2] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
            {serviceCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "bg-[#19354D] text-white"
                      : "bg-[#F3F8F5] text-[#263746] hover:bg-[#B5D9C2]/45"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="service-search" className="sr-only">
              Search physiotherapy services
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526474]"
              aria-hidden="true"
            />
            <input
              id="service-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter services (e.g. knee, posture)..."
              className="w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] py-2.5 pl-10 pr-4 text-sm text-[#19354D] placeholder:text-[#526474] focus:border-[#178C83] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#DCEAE2] bg-white p-10 text-center">
          <p className="text-lg font-bold text-[#19354D]">No services match that search</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All Services");
              setSearchQuery("");
            }}
            className="mt-4 rounded-xl bg-[#178C83] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Show All 9 Services
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service) => (
            <article
              key={service.slug}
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
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#526474]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {service.duration}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-bold text-[#19354D] group-hover:text-[#178C83]">
                  <Link href={`/services/${service.slug}`}>{service.title}</Link>
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#526474]">
                  {service.shortDescription}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#EDF4F0] pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#178C83] hover:underline"
                  >
                    Service Guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/book?service=${service.slug}`}
                    className="rounded-xl bg-[#19354D] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#178C83]"
                  >
                    Book Session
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
