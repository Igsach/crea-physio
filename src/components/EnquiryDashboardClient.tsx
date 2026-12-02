"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { RotateCcw, Calendar, Search, CheckCircle2, Clock } from "lucide-react";
import {
  loadDemoEnquiries,
  updateDemoEnquiryStatus,
  resetDemoEnquiries,
  type DemoEnquiry,
  type EnquiryStatus,
} from "@/lib/enquiries";

const statusOptions: EnquiryStatus[] = [
  "Pending Review",
  "Confirmed (Demo)",
  "Reschedule Requested",
  "Completed (Demo)",
];

const statusBadgeClass: Record<EnquiryStatus, string> = {
  "Pending Review": "bg-amber-50 text-amber-800 border-amber-200",
  "Confirmed (Demo)": "bg-[#F3F8F5] text-[#178C83] border-[#B5D9C2]",
  "Reschedule Requested": "bg-sky-50 text-sky-800 border-sky-200",
  "Completed (Demo)": "bg-slate-100 text-[#19354D] border-slate-200",
};

export function EnquiryDashboardClient() {
  const [enquiries, setEnquiries] = useState<DemoEnquiry[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEnquiries(loadDemoEnquiries());
    setMounted(true);
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enquiries.filter((item) => {
      const statusOk = statusFilter === "All" || item.status === statusFilter;
      const queryOk =
        !q ||
        item.patientName.toLowerCase().includes(q) ||
        item.serviceTitle.toLowerCase().includes(q) ||
        item.therapistName.toLowerCase().includes(q) ||
        item.referenceCode.toLowerCase().includes(q);
      return statusOk && queryOk;
    });
  }, [enquiries, search, statusFilter]);

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      pending: enquiries.filter((e) => e.status === "Pending Review").length,
      confirmed: enquiries.filter((e) => e.status === "Confirmed (Demo)").length,
    };
  }, [enquiries]);

  const handleStatusChange = (id: string, nextStatus: EnquiryStatus) => {
    setEnquiries(updateDemoEnquiryStatus(id, nextStatus));
  };

  const handleReset = () => {
    setEnquiries(resetDemoEnquiries());
  };

  if (!mounted) {
    return (
      <div className="rounded-3xl border border-[#DCEAE2] bg-white p-10 text-center text-sm text-[#526474]">
        Loading patient enquiry dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
            Total Demo Enquiries
          </p>
          <p className="mt-2 text-3xl font-extrabold text-[#19354D]">{counts.total}</p>
        </div>
        <div className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
            Pending Coordinator Review
          </p>
          <p className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-amber-700">
            <Clock className="h-6 w-6" aria-hidden="true" />
            {counts.pending}
          </p>
        </div>
        <div className="rounded-2xl border border-[#DCEAE2] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
            Confirmed Demo Visits
          </p>
          <p className="mt-2 flex items-center gap-2 text-3xl font-extrabold text-[#178C83]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            {counts.confirmed}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#DCEAE2] bg-white p-5 sm:flex-row sm:items-center">
        <div className="flex flex-1 flex-wrap gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#526474]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by patient, reference, or service..."
              className="w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] py-2.5 pl-10 pr-4 text-sm text-[#19354D] focus:border-[#178C83] focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-4 py-2.5 text-sm font-medium text-[#19354D] focus:border-[#178C83] focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {statusOptions.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCEAE2] px-4 py-2.5 text-xs font-semibold text-[#19354D] hover:bg-[#F3F8F5]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Demo Data
          </button>
          <Link
            href="/book"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#178C83] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#116D66]"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            New Booking
          </Link>
        </div>
      </div>

      {/* Enquiry List */}
      <div className="space-y-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#EDF4F0] pb-4 sm:flex-row sm:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-lg bg-[#19354D] px-2.5 py-1 text-xs font-bold text-white">
                    {item.referenceCode}
                  </span>
                  <span className="rounded-full bg-[#F3F8F5] px-3 py-1 text-xs font-semibold text-[#178C83]">
                    {item.type}
                  </span>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      statusBadgeClass[item.status]
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <h2 className="mt-2.5 text-lg font-bold text-[#19354D]">{item.patientName}</h2>
                <p className="text-xs text-[#526474]">
                  {item.patientEmail} • {item.patientPhone}
                </p>
              </div>

              <div className="shrink-0">
                <label
                  htmlFor={`status-${item.id}`}
                  className="block text-[11px] font-semibold uppercase tracking-wider text-[#526474]"
                >
                  Update Demo Status
                </label>
                <select
                  id={`status-${item.id}`}
                  value={item.status}
                  onChange={(e) => handleStatusChange(item.id, e.target.value as EnquiryStatus)}
                  className="mt-1 rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-3 py-2 text-xs font-semibold text-[#19354D] focus:border-[#178C83] focus:outline-none"
                >
                  {statusOptions.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <span className="text-xs text-[#526474]">Service / Topic</span>
                <p className="font-semibold text-[#19354D]">{item.serviceTitle}</p>
              </div>
              <div>
                <span className="text-xs text-[#526474]">Clinician &amp; Package</span>
                <p className="font-semibold text-[#19354D]">
                  {item.therapistName} • {item.packageName}
                </p>
              </div>
              <div>
                <span className="text-xs text-[#526474]">Requested Slot</span>
                <p className="font-semibold text-[#19354D]">
                  {item.preferredDate} ({item.preferredTime})
                </p>
              </div>
            </div>

            <p className="mt-3 rounded-xl bg-[#F3F8F5] px-4 py-2.5 text-xs text-[#263746]">
              <strong>Notes:</strong> {item.notes}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
