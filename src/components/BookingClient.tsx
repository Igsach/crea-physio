"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MessageCircle,
  UserCheck,
  AlertCircle,
  LayoutDashboard,
} from "lucide-react";
import { services } from "@/data/services";
import { therapists } from "@/data/therapists";
import { sessionPackages } from "@/data/packages";
import { siteConfig } from "@/data/site";
import { saveDemoEnquiry, type DemoEnquiry } from "@/lib/enquiries";

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // Avoid Sunday (0)
  if (d.getDay() === 0) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split("T")[0];
}

export function BookingClient() {
  const searchParams = useSearchParams();
  const initialServiceSlug = searchParams.get("service") ?? services[0].slug;
  const initialTherapistSlug = searchParams.get("therapist") ?? "";
  const initialPackageId = searchParams.get("package") ?? sessionPackages[0].id;

  const validService = services.find((s) => s.slug === initialServiceSlug) ?? services[0];
  const validTherapist = therapists.find((t) => t.slug === initialTherapistSlug);
  const validPackage =
    sessionPackages.find((p) => p.id === initialPackageId) ?? sessionPackages[0];

  const [serviceSlug, setServiceSlug] = useState(validService.slug);
  const [therapistSlug, setTherapistSlug] = useState(
    validTherapist?.slug ?? validService.leadTherapistSlug
  );
  const [date, setDate] = useState(getTomorrowIso);
  const [timeSlot, setTimeSlot] = useState(
    (validTherapist ?? therapists.find((t) => t.slug === validService.leadTherapistSlug))
      ?.timeSlots[0] ?? "10:00 AM"
  );
  const [packageId, setPackageId] = useState(validPackage.id);

  const [patientName, setPatientName] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [acceptedDemo, setAcceptedDemo] = useState(true);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedEnquiry, setConfirmedEnquiry] = useState<DemoEnquiry | null>(null);

  const selectedService = useMemo(
    () => services.find((s) => s.slug === serviceSlug) ?? services[0],
    [serviceSlug]
  );

  const selectedTherapist = useMemo(
    () => therapists.find((t) => t.slug === therapistSlug) ?? therapists[0],
    [therapistSlug]
  );

  const selectedPackage = useMemo(
    () => sessionPackages.find((p) => p.id === packageId) ?? sessionPackages[0],
    [packageId]
  );

  const availableTimeSlots = useMemo(() => {
    return selectedTherapist?.timeSlots ?? [
      "08:30 AM",
      "10:00 AM",
      "11:30 AM",
      "02:00 PM",
      "04:00 PM",
    ];
  }, [selectedTherapist]);

  const handleServiceChange = (newSlug: string) => {
    setServiceSlug(newSlug);
    const svc = services.find((s) => s.slug === newSlug);
    if (svc) {
      const lead = therapists.find((t) => t.slug === svc.leadTherapistSlug);
      if (lead) {
        setTherapistSlug(lead.slug);
        setTimeSlot(lead.timeSlots[0] ?? "10:00 AM");
      }
    }
  };

  const handleTherapistChange = (newSlug: string) => {
    setTherapistSlug(newSlug);
    const th = therapists.find((t) => t.slug === newSlug);
    if (th && th.timeSlots.length > 0) {
      setTimeSlot(th.timeSlots[0]);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const todayIso = new Date().toISOString().split("T")[0];

    if (!date) {
      nextErrors.date = "Please choose a preferred appointment date.";
    } else if (date < todayIso) {
      nextErrors.date = "Please select today or a future date.";
    } else {
      const chosenDay = new Date(`${date}T12:00:00`).getDay();
      if (chosenDay === 0) {
        nextErrors.date = "Crea Physio is closed on Sundays. Please pick Monday–Saturday.";
      }
    }

    if (!timeSlot) {
      nextErrors.timeSlot = "Please select an available time slot.";
    }

    if (!patientName.trim() || patientName.trim().length < 2) {
      nextErrors.patientName = "Please enter your full name (at least 2 characters).";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patientEmail.trim() || !emailRegex.test(patientEmail.trim())) {
      nextErrors.patientEmail = "Please enter a valid email address.";
    }

    const phoneDigits = patientPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      nextErrors.patientPhone = "Please enter a valid contact phone number (at least 7 digits).";
    }

    if (!acceptedDemo) {
      nextErrors.acceptedDemo =
        "Please acknowledge that this is a portfolio demonstration booking.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const saved = saveDemoEnquiry({
      type: "Session Booking",
      patientName: patientName.trim(),
      patientEmail: patientEmail.trim(),
      patientPhone: patientPhone.trim(),
      serviceTitle: selectedService.title,
      therapistName: selectedTherapist.name,
      preferredDate: date,
      preferredTime: timeSlot,
      packageName: selectedPackage.name,
      notes: notes.trim() || "No additional notes provided.",
    });

    setConfirmedEnquiry(saved);
  };

  if (confirmedEnquiry) {
    const waSummary = encodeURIComponent(
      `Hello Crea Physio (Demo), my booking enquiry reference is ${confirmedEnquiry.referenceCode} for ${confirmedEnquiry.serviceTitle} with ${confirmedEnquiry.therapistName} on ${confirmedEnquiry.preferredDate} at ${confirmedEnquiry.preferredTime}.`
    );

    return (
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#B5D9C2] bg-white p-8 shadow-lg sm:p-10">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F3F8F5] text-[#178C83]">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>

        <span className="mt-5 inline-block rounded-full bg-[#B5D9C2]/55 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#19354D]">
          Demo Booking Confirmation • {confirmedEnquiry.referenceCode}
        </span>
        <h2 className="mt-3 text-3xl font-extrabold text-[#19354D]">
          Thank You, {confirmedEnquiry.patientName}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#526474] sm:text-base">
          Your demonstration appointment request has been recorded locally and added to the{" "}
          <strong>Patient Enquiry Dashboard Demo</strong>. No real clinical booking or charge
          has occurred.
        </p>

        <dl className="mt-6 grid gap-4 rounded-2xl bg-[#F3F8F5] p-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
              Service Selected
            </dt>
            <dd className="mt-1 font-bold text-[#19354D]">{confirmedEnquiry.serviceTitle}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
              Physiotherapist (Demo)
            </dt>
            <dd className="mt-1 font-bold text-[#19354D]">{confirmedEnquiry.therapistName}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
              Preferred Date &amp; Time
            </dt>
            <dd className="mt-1 font-bold text-[#19354D]">
              {confirmedEnquiry.preferredDate} at {confirmedEnquiry.preferredTime}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[#526474]">
              Sample Package
            </dt>
            <dd className="mt-1 font-bold text-[#19354D]">{confirmedEnquiry.packageName}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/enquiries"
            className="inline-flex items-center gap-2 rounded-xl bg-[#19354D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#234868]"
          >
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            View in Enquiry Dashboard
          </Link>
          <a
            href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${waSummary}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#178C83] px-5 py-3 text-sm font-semibold text-white hover:bg-[#116D66]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Send via WhatsApp (Demo)
          </a>
          <button
            type="button"
            onClick={() => {
              setConfirmedEnquiry(null);
              setNotes("");
            }}
            className="rounded-xl border border-[#DCEAE2] px-5 py-3 text-sm font-semibold text-[#19354D] hover:bg-[#F3F8F5]"
          >
            Submit Another Demo Booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Main Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-8 rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8"
      >
        {/* Step 1: Service & Therapist */}
        <div>
          <h2 className="text-xl font-bold text-[#19354D]">1. Select Service &amp; Physiotherapist</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-service"
                className="block text-sm font-semibold text-[#19354D]"
              >
                Physiotherapy Service
              </label>
              <select
                id="booking-service"
                value={serviceSlug}
                onChange={(e) => handleServiceChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:bg-white focus:outline-none"
              >
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title} ({s.duration})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-therapist"
                className="block text-sm font-semibold text-[#19354D]"
              >
                Preferred Physiotherapist (Demo)
              </label>
              <select
                id="booking-therapist"
                value={therapistSlug}
                onChange={(e) => handleTherapistChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:bg-white focus:outline-none"
              >
                {therapists.map((t) => {
                  const matchesService = t.specialties.includes(selectedService.title);
                  return (
                    <option key={t.slug} value={t.slug}>
                      {t.name} {matchesService ? "★ Specialty Match" : ""}
                    </option>
                  );
                })}
              </select>
              <p className="mt-1.5 text-xs text-[#526474]">
                Schedule: {selectedTherapist.scheduleSummary}
              </p>
            </div>
          </div>
        </div>

        {/* Step 2: Date & Time */}
        <div className="border-t border-[#EDF4F0] pt-6">
          <h2 className="text-xl font-bold text-[#19354D]">2. Choose Session Date &amp; Time</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="booking-date" className="block text-sm font-semibold text-[#19354D]">
                Preferred Date
              </label>
              <input
                id="booking-date"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                aria-invalid={Boolean(errors.date)}
                className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] bg-[#F3F8F5] px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:bg-white focus:outline-none"
              />
              {errors.date && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-700">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  {errors.date}
                </p>
              )}
            </div>

            <div>
              <span className="block text-sm font-semibold text-[#19354D]">
                Available Time Slots
              </span>
              <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Time slots">
                {availableTimeSlots.map((slot) => {
                  const selected = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                        selected
                          ? "bg-[#178C83] text-white"
                          : "border border-[#DCEAE2] bg-[#F3F8F5] text-[#19354D] hover:border-[#178C83]"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              {errors.timeSlot && (
                <p className="mt-1.5 text-xs font-medium text-red-700">{errors.timeSlot}</p>
              )}
            </div>
          </div>
        </div>

        {/* Step 3: Sample Package */}
        <div className="border-t border-[#EDF4F0] pt-6">
          <h2 className="text-xl font-bold text-[#19354D]">
            3. Choose a Sample Package (Demonstration Pricing)
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {sessionPackages.map((pkg) => {
              const selected = packageId === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setPackageId(pkg.id)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? "border-[#178C83] bg-[#F3F8F5] ring-2 ring-[#178C83]/20"
                      : "border-[#DCEAE2] bg-white hover:border-[#178C83]/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-[#19354D]">{pkg.name}</span>
                    <span className="text-sm font-extrabold text-[#178C83]">
                      ${pkg.demoPrice}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#526474]">
                    {pkg.sessionsCount} {pkg.sessionsCount === 1 ? "Session" : "Sessions"} •{" "}
                    {pkg.validity}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 4: Patient Details */}
        <div className="border-t border-[#EDF4F0] pt-6">
          <h2 className="text-xl font-bold text-[#19354D]">4. Your Contact Details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="patient-name" className="block text-sm font-semibold text-[#19354D]">
                Full Name <span className="text-[#178C83]">*</span>
              </label>
              <input
                id="patient-name"
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="e.g. Jordan Taylor"
                aria-invalid={Boolean(errors.patientName)}
                className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] bg-white px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
              />
              {errors.patientName && (
                <p className="mt-1 text-xs font-medium text-red-700">{errors.patientName}</p>
              )}
            </div>

            <div>
              <label htmlFor="patient-email" className="block text-sm font-semibold text-[#19354D]">
                Email Address <span className="text-[#178C83]">*</span>
              </label>
              <input
                id="patient-email"
                type="email"
                value={patientEmail}
                onChange={(e) => setPatientEmail(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.patientEmail)}
                className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] bg-white px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
              />
              {errors.patientEmail && (
                <p className="mt-1 text-xs font-medium text-red-700">{errors.patientEmail}</p>
              )}
            </div>

            <div>
              <label htmlFor="patient-phone" className="block text-sm font-semibold text-[#19354D]">
                Phone / WhatsApp Number <span className="text-[#178C83]">*</span>
              </label>
              <input
                id="patient-phone"
                type="tel"
                value={patientPhone}
                onChange={(e) => setPatientPhone(e.target.value)}
                placeholder="+1 (555) 234-5678"
                aria-invalid={Boolean(errors.patientPhone)}
                className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] bg-white px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
              />
              {errors.patientPhone && (
                <p className="mt-1 text-xs font-medium text-red-700">{errors.patientPhone}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="patient-notes" className="block text-sm font-semibold text-[#19354D]">
                Brief Reason for Visit (Optional)
              </label>
              <textarea
                id="patient-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share what area feels stiff or sore, or any goals you have in mind..."
                className="mt-1.5 w-full rounded-xl border border-[#DCEAE2] bg-white px-4 py-3 text-sm text-[#19354D] focus:border-[#178C83] focus:outline-none"
              />
            </div>
          </div>

          <label className="mt-4 flex items-start gap-3 text-xs leading-relaxed text-[#526474]">
            <input
              type="checkbox"
              checked={acceptedDemo}
              onChange={(e) => setAcceptedDemo(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#DCEAE2] text-[#178C83] focus:ring-[#178C83]"
            />
            <span>
              I understand that Crea Physio is a fictional portfolio demonstration clinic and
              submitting this form generates a local demonstration confirmation only.
            </span>
          </label>
          {errors.acceptedDemo && (
            <p className="mt-1 text-xs font-medium text-red-700">{errors.acceptedDemo}</p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#178C83] px-6 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#116D66]"
        >
          <Calendar className="h-5 w-5" aria-hidden="true" />
          Submit Demo Booking Enquiry
        </button>
      </form>

      {/* Right Summary Sidebar */}
      <aside className="space-y-6 lg:col-span-4">
        <div className="rounded-3xl border border-[#DCEAE2] bg-white p-6 shadow-xs">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#178C83]">
            Booking Summary
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#19354D]">{selectedService.title}</h3>

          <dl className="mt-5 space-y-3.5 border-t border-[#EDF4F0] pt-4 text-sm">
            <div className="flex items-start gap-3">
              <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#526474]">Physiotherapist</dt>
                <dd className="font-semibold text-[#19354D]">{selectedTherapist.name}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#526474]">Date &amp; Time</dt>
                <dd className="font-semibold text-[#19354D]">
                  {date || "Select date"} • {timeSlot}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#178C83]" aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#526474]">Selected Package (Demo)</dt>
                <dd className="font-semibold text-[#19354D]">
                  {selectedPackage.name} — ${selectedPackage.demoPrice}
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="rounded-3xl border border-[#DCEAE2] bg-[#F3F8F5] p-6 text-sm">
          <h3 className="font-bold text-[#19354D]">Prefer Quick Chat First?</h3>
          <p className="mt-2 text-xs leading-relaxed text-[#526474]">
            Message our demo coordinator on WhatsApp or review existing submissions in the Patient
            Enquiry Dashboard.
          </p>
          <div className="mt-4 space-y-2.5">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
                `Hello Crea Physio (Demo), I have a question about ${selectedService.title}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#19354D] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#234868]"
            >
              <MessageCircle className="h-4 w-4 text-[#B5D9C2]" aria-hidden="true" />
              WhatsApp Enquiry (Demo)
            </a>
            <Link
              href="/enquiries"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCEAE2] bg-white px-4 py-2.5 text-xs font-semibold text-[#19354D] hover:border-[#178C83]"
            >
              Open Enquiry Dashboard →
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
