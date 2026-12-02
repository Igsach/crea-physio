export type EnquiryStatus = "Pending Review" | "Confirmed (Demo)" | "Reschedule Requested" | "Completed (Demo)";

export interface DemoEnquiry {
  id: string;
  referenceCode: string;
  type: "Session Booking" | "General Enquiry";
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  serviceTitle: string;
  therapistName: string;
  preferredDate: string;
  preferredTime: string;
  packageName: string;
  notes: string;
  status: EnquiryStatus;
  createdAt: string;
}

const STORAGE_KEY = "crea_physio_demo_enquiries_v1";

export const seedDemoEnquiries: DemoEnquiry[] = [
  {
    id: "enq-seed-1",
    referenceCode: "CP-2026-104",
    type: "Session Booking",
    patientName: "Maya Lin (Demo Patient)",
    patientEmail: "maya.demo@example.com",
    patientPhone: "+1 (555) 310-4421",
    serviceTitle: "Back Pain Consultation",
    therapistName: "Elena Vance",
    preferredDate: "2026-12-08",
    preferredTime: "10:00 AM",
    packageName: "Basic Recovery Package",
    notes: "Lower back tightness after long desk hours; morning stiffness eases after walking.",
    status: "Confirmed (Demo)",
    createdAt: "2026-12-01T09:15:00Z",
  },
  {
    id: "enq-seed-2",
    referenceCode: "CP-2026-105",
    type: "Session Booking",
    patientName: "Oliver Grant (Demo Patient)",
    patientEmail: "oliver.demo@example.com",
    patientPhone: "+1 (555) 489-1190",
    serviceTitle: "Sports Injury Rehabilitation",
    therapistName: "Marcus Chen",
    preferredDate: "2026-12-09",
    preferredTime: "03:30 PM",
    packageName: "Standard Therapy Package",
    notes: "Mild Achilles soreness ramping up 10K training volume.",
    status: "Pending Review",
    createdAt: "2026-12-01T14:30:00Z",
  },
  {
    id: "enq-seed-3",
    referenceCode: "CP-2026-106",
    type: "General Enquiry",
    patientName: "Grace Patel (Demo Patient)",
    patientEmail: "grace.demo@example.com",
    patientPhone: "+1 (555) 701-8832",
    serviceTitle: "Geriatric Physiotherapy",
    therapistName: "Priya Nair",
    preferredDate: "2026-12-11",
    preferredTime: "11:30 AM",
    packageName: "Single Session",
    notes: "Enquiring about step-free access and accompanying my mother for a balance review.",
    status: "Confirmed (Demo)",
    createdAt: "2026-12-02T08:05:00Z",
  },
];

export function loadDemoEnquiries(): DemoEnquiry[] {
  if (typeof window === "undefined") return seedDemoEnquiries;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedDemoEnquiries));
      return seedDemoEnquiries;
    }
    const parsed = JSON.parse(raw) as DemoEnquiry[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : seedDemoEnquiries;
  } catch {
    return seedDemoEnquiries;
  }
}

export function saveDemoEnquiry(
  input: Omit<DemoEnquiry, "id" | "referenceCode" | "createdAt" | "status">
): DemoEnquiry {
  const existing = loadDemoEnquiries();
  const nextNum = 107 + existing.length;
  const newItem: DemoEnquiry = {
    ...input,
    id: `enq-${Date.now()}`,
    referenceCode: `CP-2026-${nextNum}`,
    status: "Pending Review",
    createdAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([newItem, ...existing]));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }
  return newItem;
}

export function updateDemoEnquiryStatus(id: string, status: EnquiryStatus): DemoEnquiry[] {
  const existing = loadDemoEnquiries();
  const updated = existing.map((item) => (item.id === id ? { ...item, status } : item));
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}

export function resetDemoEnquiries(): DemoEnquiry[] {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedDemoEnquiries));
    } catch {
      // Ignore
    }
  }
  return seedDemoEnquiries;
}
