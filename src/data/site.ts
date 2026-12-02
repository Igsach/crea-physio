export const siteConfig = {
  brandName: "Crea Physio",
  tagline: "Move Better. Recover Stronger. Live More Actively.",
  description:
    "Crea Physio is a fictional modern physiotherapy and rehabilitation centre portfolio demonstration offering evidence-informed musculoskeletal, sports, spine, post-operative, neurological, and active-ageing care.",
  demoNotice:
    "Portfolio Demonstration Notice: Crea Physio is a fictional physiotherapy and rehabilitation centre. All therapist profiles, client testimonials, recovery stories, and sample pricing are for demonstration purposes only and do not constitute medical advice or guaranteed clinical outcomes.",
  contact: {
    addressLine1: "Suite 204, 48 Willowbrook Wellness Pavilion",
    addressLine2: "Harbourview Quarter, HV 4021",
    phone: "+1 (555) 234-8910",
    whatsappNumber: "15552348910",
    email: "hello@creaphysio-demo.example",
    hours: [
      { days: "Monday – Friday", time: "7:30 AM – 7:00 PM" },
      { days: "Saturday", time: "8:30 AM – 3:00 PM" },
      { days: "Sunday & Public Holidays", time: "Closed" },
    ],
  },
  navigation: [
    { label: "Services", href: "/services" },
    { label: "Programs", href: "/programs" },
    { label: "Therapists", href: "/therapists" },
    { label: "Packages & Pricing", href: "/packages" },
    { label: "Patient Journey", href: "/patient-journey" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  whyChooseUs: [
    {
      title: "1-on-1 Dedicated Assessment",
      description:
        "Every consultation reserves uninterrupted time with a qualified physiotherapist—focused on listening to your history, movement goals, and daily demands.",
      icon: "UserCheck",
    },
    {
      title: "Evidence-Informed Care",
      description:
        "We combine targeted manual therapy, progressive loading, neuromuscular retraining, and clear movement education tailored to how your body responds.",
      icon: "BookOpenCheck",
    },
    {
      title: "Calm, Spacious Studio",
      description:
        "Designed to feel reassuring rather than overwhelming—natural daylight, private treatment suites, and a dedicated movement lab without high-pressure gym culture.",
      icon: "Sparkles",
    },
    {
      title: "Measurable Milestones",
      description:
        "Range-of-motion tracking, strength symmetry checks, and practical home exercise guidance help you understand your progress at every stage.",
      icon: "Activity",
    },
  ],
  rehabApproach: [
    {
      step: "01",
      title: "Listen & Understand",
      description:
        "We begin by exploring how symptoms affect your work, sleep, sport, or daily independence—not just isolated scan findings.",
    },
    {
      step: "02",
      title: "Assess Movement Patterns",
      description:
        "Gentle joint mobility testing, strength baselines, and functional movement observation identify contributing load and posture factors.",
    },
    {
      step: "03",
      title: "Hands-On Relief & Activation",
      description:
        "Targeted manual techniques and guided activation exercises ease sensitivity and restore comfortable range of motion.",
    },
    {
      step: "04",
      title: "Progressive Resilience",
      description:
        "Gradual, structured loading builds lasting tissue capacity and movement confidence for the activities that matter to you.",
    },
  ],
  patientJourneySteps: [
    {
      phase: "Step 1",
      title: "Initial Booking & Intake",
      duration: "5 mins online",
      summary:
        "Select your concern, preferred therapist, and convenient time slot online or via WhatsApp enquiry. Share brief background notes before you arrive.",
      deliverables: [
        "Instant demonstration booking confirmation",
        "Clear pre-visit attire & arrival guidance",
        "Option to note recent imaging or referral letters",
      ],
    },
    {
      phase: "Step 2",
      title: "Comprehensive Movement Consultation",
      duration: "45–60 mins",
      summary:
        "A unhurried 1-on-1 session examining your symptom history, joint mechanics, strength balance, and functional movement comfort.",
      deliverables: [
        "Plain-language explanation of key findings",
        "Initial hands-on or movement comfort strategy",
        "Collaborative short- and medium-term goals",
      ],
    },
    {
      phase: "Step 3",
      title: "Personalised Rehabilitation Plan",
      duration: "Weeks 1–4+",
      summary:
        "Follow-up clinic sessions pair progressive exercise coaching with manual therapy as indicated, supported by concise home routines.",
      deliverables: [
        "Tailored home exercise guide (2–4 focused movements)",
        "Activity modification tips for work or sport",
        "Regular reassessment of comfort and mobility",
      ],
    },
    {
      phase: "Step 4",
      title: "Active Confidence & Maintenance",
      duration: "Ongoing independence",
      summary:
        "As daily function improves, sessions taper naturally toward self-management, relapse-prevention habits, or optional periodic check-ins.",
      deliverables: [
        "Long-term movement & load progression blueprint",
        "Clear flare-up management strategy",
        "Optional seasonal posture or performance review",
      ],
    },
  ],
};
