export interface Therapist {
  slug: string;
  name: string;
  title: string;
  qualification: string;
  specialization: string;
  specialties: string[];
  experience: string;
  experienceYears: number;
  languages: string[];
  image: string;
  featured: boolean;
  shortBio: string;
  biography: string;
  clinicalApproach: string;
  consultationDays: string[];
  timeSlots: string[];
  scheduleSummary: string;
  education: string[];
}

export const therapists: Therapist[] = [
  {
    slug: "elena-vance",
    name: "Elena Vance",
    title: "Lead Musculoskeletal Physiotherapist (Demo Profile)",
    qualification: "MSc Physiotherapy, BSc (Hons) Sport & Exercise Science",
    specialization: "Spine, Shoulder & Persistent Pain Care",
    specialties: [
      "Back Pain Consultation",
      "Neck Pain Consultation",
      "Posture Assessment",
      "Orthopaedic Physiotherapy",
    ],
    experience: "11 Years Clinical Experience",
    experienceYears: 11,
    languages: ["English", "French"],
    image: "/images/therapists/elena-vance.svg",
    featured: true,
    shortBio:
      "Elena focuses on calm, evidence-informed rehabilitation for persistent neck, back, and shoulder pain—helping office professionals and active adults move comfortably again.",
    biography:
      "Elena Vance is a fictional lead musculoskeletal physiotherapist created for the Crea Physio portfolio demonstration. Over eleven years in outpatient clinic settings, her practice has centred on demystifying spine and shoulder discomfort through clear education, graded exercise loading, and targeted manual therapy. She works closely with desk-based professionals, musicians, and recreational swimmers seeking sustainable movement habits.",
    clinicalApproach:
      "Believing that understanding your body lowers fear around movement, Elena pairs gentle hands-on relief with practical ergonomic adjustments and progressive strength work tailored to everyday routines.",
    consultationDays: ["Monday", "Tuesday", "Thursday", "Friday"],
    timeSlots: ["08:30 AM", "10:00 AM", "11:30 AM", "02:00 PM", "04:00 PM"],
    scheduleSummary: "Mon, Tue, Thu, Fri • 8:30 AM – 5:00 PM",
    education: [
      "MSc in Advanced Musculoskeletal Physiotherapy (Demo University)",
      "BSc (Hons) Sport & Exercise Science",
      "Certificate in Dry Needling & Persistent Pain Communication",
    ],
  },
  {
    slug: "marcus-chen",
    name: "Marcus Chen",
    title: "Senior Sports & Orthopaedic Physiotherapist (Demo Profile)",
    qualification: "DPT (Doctor of Physical Therapy), CSCS",
    specialization: "Sports Injury & Knee/Ankle Rehabilitation",
    specialties: [
      "Sports Injury Rehabilitation",
      "Orthopaedic Physiotherapy",
      "Mobility & Movement Therapy",
      "Post-Surgery Rehabilitation",
    ],
    experience: "8 Years Clinical Experience",
    experienceYears: 8,
    languages: ["English", "Mandarin"],
    image: "/images/therapists/marcus-chen.svg",
    featured: true,
    shortBio:
      "Marcus supports runners, court athletes, and weekend movers through structured tendon, ligament, and return-to-activity rehabilitation.",
    biography:
      "Marcus Chen is a fictional sports and orthopaedic physiotherapist in the Crea Physio team. With eight years working alongside community running clubs and outpatient orthopaedic clinics, Marcus bridges the gap between early injury calming and confident return to sport. His sessions combine force-plate symmetry testing, progressive tendon loading, and clear load-management pacing.",
    clinicalApproach:
      "Rather than prescribing blanket rest, Marcus helps patients find the right level of safe, restorative movement from week one while progressively rebuilding joint stability.",
    consultationDays: ["Monday", "Wednesday", "Thursday", "Saturday"],
    timeSlots: ["09:00 AM", "10:30 AM", "01:30 PM", "03:30 PM", "05:30 PM"],
    scheduleSummary: "Mon, Wed, Thu • 9:00 AM – 6:30 PM | Sat • 9:00 AM – 2:00 PM",
    education: [
      "Doctor of Physical Therapy (Demo Health Sciences Institute)",
      "Certified Strength & Conditioning Specialist",
      "Postgraduate Workshop in Lower-Limb Tendinopathy Management",
    ],
  },
  {
    slug: "priya-nair",
    name: "Priya Nair",
    title: "Neurological & Active Ageing Physiotherapist (Demo Profile)",
    qualification: "MSc Neurorehabilitation, BPT",
    specialization: "Neurological Recovery, Balance & Geriatric Care",
    specialties: [
      "Neurological Rehabilitation",
      "Geriatric Physiotherapy",
      "Mobility & Movement Therapy",
    ],
    experience: "9 Years Clinical Experience",
    experienceYears: 9,
    languages: ["English", "Hindi", "Malayalam"],
    image: "/images/therapists/priya-nair.svg",
    featured: true,
    shortBio:
      "Priya provides patient-paced gait retraining, balance confidence, and functional independence coaching for neurological and older-adult clients.",
    biography:
      "Priya Nair is a fictional neurological and geriatric rehabilitation specialist at Crea Physio. Her clinical background spans hospital step-down units and community mobility clinics, supporting adults navigating post-stroke movement adaptation, Parkinson's mobility strategies, and healthy ageing balance programmes. Priya creates an unhurried, encouraging space where caregivers and family members are welcome to participate.",
    clinicalApproach:
      "Every movement goal is anchored to real-life independence—whether stepping safely onto curbs, rising smoothly from chairs, or rebuilding steady walking rhythm.",
    consultationDays: ["Tuesday", "Wednesday", "Friday", "Saturday"],
    timeSlots: ["08:30 AM", "10:00 AM", "11:30 AM", "02:30 PM"],
    scheduleSummary: "Tue, Wed, Fri • 8:30 AM – 4:00 PM | Sat • 8:30 AM – 1:00 PM",
    education: [
      "MSc Neurological Physiotherapy (Demo Medical College)",
      "Bachelor of Physiotherapy (BPT)",
      "Certified Falls Prevention & Vestibular Balance Practitioner",
    ],
  },
  {
    slug: "liam-oconnor",
    name: "Liam O'Connor",
    title: "Spine & Ergonomic Posture Specialist (Demo Profile)",
    qualification: "MSc Manual Therapy, BSc Physiotherapy",
    specialization: "Cervical, Lumbar & Workplace Posture Care",
    specialties: [
      "Back Pain Consultation",
      "Neck Pain Consultation",
      "Posture Assessment",
    ],
    experience: "12 Years Clinical Experience",
    experienceYears: 12,
    languages: ["English"],
    image: "/images/therapists/liam-oconnor.svg",
    featured: false,
    shortBio:
      "Liam specialises in neck stiffness, desk-related thoracic tension, and recurring lower back flare-ups with practical movement resets.",
    biography:
      "Liam O'Connor is a fictional senior physiotherapist at Crea Physio with twelve years of experience treating spinal pain, cervicogenic headaches, and repetitive postural strain. He combines precise joint mobilisation with straightforward micro-break movement strategies suited for busy professionals and remote workers.",
    clinicalApproach:
      "Liam emphasises comfort-first mobilisation paired with sustainable strength around the hips, mid-back, and deep neck stabilisers—avoiding rigid posture rules in favour of movement variety.",
    consultationDays: ["Monday", "Tuesday", "Wednesday", "Friday"],
    timeSlots: ["07:30 AM", "09:30 AM", "01:00 PM", "03:00 PM", "05:00 PM"],
    scheduleSummary: "Mon–Wed, Fri • 7:30 AM – 6:00 PM",
    education: [
      "MSc Manipulative & Manual Physiotherapy (Demo University)",
      "BSc (Hons) Physiotherapy",
      "Ergonomic Workplace & Seating Assessor Certification",
    ],
  },
  {
    slug: "sofia-al-mansoor",
    name: "Sofia Al-Mansoor",
    title: "Post-Surgical & Orthopaedic Physiotherapist (Demo Profile)",
    qualification: "MSc Orthopaedic Rehabilitation, BSc Physiotherapy",
    specialization: "Post-Operative Joint & Tissue Rehabilitation",
    specialties: [
      "Post-Surgery Rehabilitation",
      "Orthopaedic Physiotherapy",
      "Sports Injury Rehabilitation",
    ],
    experience: "7 Years Clinical Experience",
    experienceYears: 7,
    languages: ["English", "Arabic"],
    image: "/images/therapists/sofia-al-mansoor.svg",
    featured: false,
    shortBio:
      "Sofia guides patients step by step after knee, hip, or shoulder surgery—coordinating closely with surgical timelines and gentle range milestones.",
    biography:
      "Sofia Al-Mansoor is a fictional orthopaedic and post-operative physiotherapist in the Crea Physio demonstration clinic. She helps patients navigate early swelling management, protective range-of-motion recovery, and progressive strength restoration following ACL reconstruction, rotator cuff repair, or joint arthroplasty.",
    clinicalApproach:
      "Clear milestone tracking reduces anxiety after surgery; Sofia ensures every patient understands what sensations are expected and how to pace daily progression safely.",
    consultationDays: ["Tuesday", "Thursday", "Friday", "Saturday"],
    timeSlots: ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"],
    scheduleSummary: "Tue, Thu, Fri • 9:00 AM – 5:30 PM | Sat • 9:00 AM – 2:30 PM",
    education: [
      "MSc Orthopaedic & Trauma Physiotherapy (Demo Institute)",
      "BSc Physiotherapy",
      "Clinical Pilates & Reformer Rehabilitation Certification",
    ],
  },
  {
    slug: "david-mensah",
    name: "David K. Mensah",
    title: "Functional Mobility & Active Ageing Physiotherapist (Demo Profile)",
    qualification: "BSc Physiotherapy, PgDip Geriatric Rehabilitation",
    specialization: "Mobility Therapy, Balance & Joint Longevity",
    specialties: [
      "Mobility & Movement Therapy",
      "Geriatric Physiotherapy",
      "Posture Assessment",
    ],
    experience: "10 Years Clinical Experience",
    experienceYears: 10,
    languages: ["English"],
    image: "/images/therapists/david-mensah.svg",
    featured: false,
    shortBio:
      "David works with adults across all life stages to improve joint fluidity, stair confidence, and functional strength for active living.",
    biography:
      "David K. Mensah is a fictional rehabilitation specialist at Crea Physio focused on functional longevity and movement quality. Whether helping older adults maintain independent walking or assisting adults returning to regular exercise after prolonged stiffness, David designs approachable, confidence-building sessions.",
    clinicalApproach:
      "Movement should feel supportive and achievable. David structures gentle, repeatable progressions that translate directly into easier walking, lifting, and leisure activities.",
    consultationDays: ["Monday", "Wednesday", "Thursday", "Saturday"],
    timeSlots: ["08:00 AM", "10:30 AM", "01:30 PM", "03:30 PM"],
    scheduleSummary: "Mon, Wed, Thu • 8:00 AM – 4:30 PM | Sat • 8:30 AM – 1:30 PM",
    education: [
      "Postgraduate Diploma in Geriatric & Active Ageing Care",
      "BSc (Hons) Physiotherapy",
      "Functional Movement Screening & Reformer Instructor",
    ],
  },
];

export function getTherapistBySlug(slug: string): Therapist | undefined {
  return therapists.find((t) => t.slug === slug);
}
