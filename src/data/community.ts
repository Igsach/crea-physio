export interface Testimonial {
  id: string;
  patientName: string;
  serviceTag: string;
  therapistName: string;
  quote: string;
  context: string;
  demoLabel: string;
}

export interface RecoveryStory {
  id: string;
  title: string;
  personaName: string;
  ageRange: string;
  serviceSlug: string;
  serviceName: string;
  therapistSlug: string;
  therapistName: string;
  initialChallenge: string;
  rehabFocus: string;
  timelineLabel: string;
  progressMilestones: string[];
  outcomeSummary: string;
  demoNote: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  authorName: string;
  authorRole: string;
  excerpt: string;
  image: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
}

export interface FaqItem {
  id: string;
  category: "Appointments & Booking" | "Clinical Care" | "Packages & Demo Pricing" | "Preparing for Your Visit";
  question: string;
  answer: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    patientName: "Hannah R.",
    serviceTag: "Back Pain Consultation",
    therapistName: "Elena Vance",
    quote:
      "I walked in nervous about bending forward after weeks of lower-back stiffness. Elena explained everything in calm, plain language and gave me three manageable movements that fit into my workday.",
    context: "Fictional Demo Feedback • Desk-Based Architect",
    demoLabel: "Sample Portfolio Testimonial",
  },
  {
    id: "t2",
    patientName: "Daniel K.",
    serviceTag: "Sports Injury Rehabilitation",
    therapistName: "Marcus Chen",
    quote:
      "What stood out most was not being told to simply stop running forever. Marcus mapped out gradual tendon loading and symmetry checks so I felt confident pacing my mileage again.",
    context: "Fictional Demo Feedback • Recreational Half-Marathoner",
    demoLabel: "Sample Portfolio Testimonial",
  },
  {
    id: "t3",
    patientName: "Margaret T.",
    serviceTag: "Geriatric Physiotherapy",
    therapistName: "Priya Nair",
    quote:
      "The clinic feels peaceful and unhurried—never intimidating. Practising step-ups and parallel-bar balance with Priya helped me feel much steadier on stairs and morning walks.",
    context: "Fictional Demo Feedback • Retired Teacher, 72",
    demoLabel: "Sample Portfolio Testimonial",
  },
  {
    id: "t4",
    patientName: "Arjun P.",
    serviceTag: "Post-Surgery Rehabilitation",
    therapistName: "Sofia Al-Mansoor",
    quote:
      "Following knee surgery, having clear weekly milestones made recovery far less overwhelming. Sofia communicated every stage clearly and kept exercises realistic.",
    context: "Fictional Demo Feedback • Post-Op Knee Rehabilitation",
    demoLabel: "Sample Portfolio Testimonial",
  },
  {
    id: "t5",
    patientName: "Claire W.",
    serviceTag: "Neck Pain Consultation",
    therapistName: "Liam O'Connor",
    quote:
      "Adjusting my laptop height and learning quick thoracic mobility resets took the edge off afternoon neck tension without adding an hour of chores to my evening.",
    context: "Fictional Demo Feedback • Software Product Manager",
    demoLabel: "Sample Portfolio Testimonial",
  },
  {
    id: "t6",
    patientName: "Samuel O.",
    serviceTag: "Mobility & Movement Therapy",
    therapistName: "David K. Mensah",
    quote:
      "After two years of mostly sitting, my hips and shoulders felt locked up. David's reformer and controlled mobility sessions helped everyday movement feel lighter again.",
    context: "Fictional Demo Feedback • Active Living Client",
    demoLabel: "Sample Portfolio Testimonial",
  },
];

export const recoveryStories: RecoveryStory[] = [
  {
    id: "story-1",
    title: "Returning to Morning Runs After Persistent Achilles Tendon Irritation",
    personaName: "Jordan M. (Fictional Demo Case)",
    ageRange: "Age 34",
    serviceSlug: "sports-injury-rehabilitation",
    serviceName: "Sports Injury Rehabilitation",
    therapistSlug: "marcus-chen",
    therapistName: "Marcus Chen",
    initialChallenge:
      "Jordan experienced morning heel stiffness and discomfort during 5 km runs for three months, leading to repeated stop-start rest cycles without lasting improvement.",
    rehabFocus:
      "Graduated calf-soleus isometric and slow heavy resistance loading, cadence adjustment, and force-plate symmetry tracking.",
    timelineLabel: "Illustrative 10-Week Pathway",
    progressMilestones: [
      "Weeks 1–2: Reduced provocative downhill volume while introducing comfortable isometric calf holds.",
      "Weeks 3–6: Progressed seated and standing heel-raise strength using controlled tempo loading.",
      "Weeks 7–10: Reintroduced flat walk-jog intervals after achieving >90% single-leg calf endurance symmetry.",
    ],
    outcomeSummary:
      "At week 10, Jordan reported noticeably lower morning stiffness and resumed structured 5 km training comfortably with ongoing strength maintenance.",
    demoNote: "Fictional illustrative case study; individual tendon recovery timelines vary.",
  },
  {
    id: "story-2",
    title: "Rebuilding Confidence After Total Knee Replacement Surgery",
    personaName: "Evelyn S. (Fictional Demo Case)",
    ageRange: "Age 67",
    serviceSlug: "post-surgery-rehabilitation",
    serviceName: "Post-Surgery Rehabilitation",
    therapistSlug: "sofia-al-mansoor",
    therapistName: "Sofia Al-Mansoor",
    initialChallenge:
      "Three weeks post total knee arthroplasty, Evelyn felt guarded bending her knee past 85 degrees and felt hesitant walking outdoors without support.",
    rehabFocus:
      "Surgeon-protocol-aligned range recovery, swelling management, clinical reformer leg presses, and step-up gait coordination.",
    timelineLabel: "Illustrative 12-Week Pathway",
    progressMilestones: [
      "Weeks 1–4: Gentle active-assisted knee flexion/extension and quads activation on the reformer.",
      "Weeks 5–8: Transitioned from two crutches to unassisted indoor gait and symmetrical stair stepping.",
      "Weeks 9–12: Progressed functional sit-to-stand endurance and 25-minute park walks.",
    ],
    outcomeSummary:
      "Evelyn achieved comfortable functional knee bend for daily seating and stairs and transitioned to an independent community walking routine.",
    demoNote: "Fictional illustrative case study; surgical outcomes depend on procedure and medical factors.",
  },
  {
    id: "story-3",
    title: "Easing Workday Neck Tension & Thoracic Stiffness Without Rigid Rules",
    personaName: "Nadia B. (Fictional Demo Case)",
    ageRange: "Age 41",
    serviceSlug: "neck-pain-consultation",
    serviceName: "Neck Pain Consultation",
    therapistSlug: "liam-oconnor",
    therapistName: "Liam O'Connor",
    initialChallenge:
      "Nadia experienced late-afternoon neck aching and shoulder tightness during intensive remote workdays, accompanied by occasional movement-linked headaches.",
    rehabFocus:
      "Gentle cervical-thoracic mobilisation, workstation monitor/armrest calibration, and 3-minute movement snacks between video calls.",
    timelineLabel: "Illustrative 5-Week Pathway",
    progressMilestones: [
      "Week 1: Identified sustained forward-screen reach and stiff mid-back rotation during workstation review.",
      "Weeks 2–3: Combined thoracic extension drills with deep neck flexor endurance exercises.",
      "Weeks 4–5: Established self-directed posture breaks and comfortable upper-back resistance band routine.",
    ],
    outcomeSummary:
      "Nadia reported fewer afternoon tension episodes and felt equipped with simple self-management tools during busy project weeks.",
    demoNote: "Fictional illustrative case study for portfolio demonstration purposes.",
  },
  {
    id: "story-4",
    title: "Steadier Walking Rhythm & Home Balance Confidence",
    personaName: "Arthur L. (Fictional Demo Case)",
    ageRange: "Age 76",
    serviceSlug: "geriatric-physiotherapy",
    serviceName: "Geriatric Physiotherapy",
    therapistSlug: "priya-nair",
    therapistName: "Priya Nair",
    initialChallenge:
      "Following a mild ankle sprain and winter inactivity, Arthur felt unsteady turning in narrow hallways and avoided uneven garden paths.",
    rehabFocus:
      "Supported parallel-bar stepping drills, hip abductor strengthening, visual-focus balance tasks, and outdoor pacing.",
    timelineLabel: "Illustrative 8-Week Pathway",
    progressMilestones: [
      "Weeks 1–3: Baseline balance check, footwear review, and supported heel-toe weight shifts.",
      "Weeks 4–6: Foam-surface stability practice and controlled step-over coordination drills.",
      "Weeks 7–8: Confident outdoor pacing with family and a 15-minute morning balance habit.",
    ],
    outcomeSummary:
      "Arthur improved dual-task walking steadiness and returned to regular neighbourhood walks with renewed confidence.",
    demoNote: "Fictional illustrative case study; active-ageing progress varies individually.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "why-motion-is-often-better-than-complete-rest-for-back-stiffness",
    title: "Why Gentle Movement Often Helps More Than Prolonged Bed Rest for Back Stiffness",
    category: "Spine & Posture",
    readTime: "5 min read",
    publishedDate: "November 2026",
    authorName: "Elena Vance",
    authorRole: "Lead Musculoskeletal Physiotherapist",
    excerpt:
      "When lower back discomfort flares up, resting completely feels intuitive—yet modern physiotherapy research highlights how paced, gentle movement supports recovery.",
    image: "/images/scenes/service-spine.svg",
    sections: [
      {
        heading: "Understanding the Protective Guarding Response",
        paragraphs: [
          "Acute back stiffness is often the body's protective alarm system turning up sensitivity around muscles and joints. While a brief period of relative unloading can feel soothing during the first day or two, staying immobile for several days frequently increases stiffness and lowers tissue tolerance.",
          "Gentle, within-comfort motion—such as short walks, supported pelvic tilts, or changing positions every 30 to 45 minutes—encourages circulation, nourishes spinal discs, and reassures the nervous system that everyday movement remains safe.",
        ],
      },
      {
        heading: "Finding Your 'Comfortably Challenging' Zone",
        paragraphs: [
          "Returning to movement does not mean pushing through sharp or escalating pain. Instead, physiotherapists look for motions that feel mildly stiff at first and ease as you warm up, without lingering flare-ups the next morning.",
          "If discomfort radiates down the leg, causes numbness, or disrupts sleep consistently, an individual physiotherapy assessment helps rule out red flags and tailor safe progressions.",
        ],
      },
    ],
    keyTakeaways: [
      "Brief relative rest is okay initially, but prolonged bed rest often prolongs stiffness.",
      "Frequent low-load posture changes usually beat holding one 'perfect' rigid posture.",
      "Seek clinical screening promptly if you notice leg weakness, numbness, or systemic symptoms.",
    ],
  },
  {
    slug: "smart-tendon-loading-for-runners-and-active-adults",
    title: "Smart Tendon Loading: How Runners Can Pace Recovery Without Starting From Zero",
    category: "Sports Rehabilitation",
    readTime: "6 min read",
    publishedDate: "November 2026",
    authorName: "Marcus Chen",
    authorRole: "Senior Sports Physiotherapist",
    excerpt:
      "Tendons dislike sudden spikes in load—and they also dislike complete shutdown. Learn how graded strength work keeps tendons resilient.",
    image: "/images/scenes/service-sports.svg",
    sections: [
      {
        heading: "Why Complete Rest Rarely Fixes Tendon Irritation",
        paragraphs: [
          "Whether dealing with Achilles, patellar, or gluteal tendon discomfort, taking three weeks completely off often settles pain temporarily—only for symptoms to return on your very first run back. That happens because complete rest reduces the tendon's capacity to absorb spring-like forces.",
          "Physiotherapy instead aims to reduce high-speed 'spring' irritation temporarily while maintaining or building strength through slow, controlled resistance exercises.",
        ],
      },
      {
        heading: "Using the 24-Hour Morning Stiffness Rule",
        paragraphs: [
          "One practical monitoring tool is checking stiffness the morning after training or rehab exercises. Mild awareness during loading that settles quickly and does not worsen next-morning stiffness generally signals an appropriate load.",
        ],
      },
    ],
    keyTakeaways: [
      "Tendons adapt to gradual, consistent mechanical loading rather than complete rest.",
      "Slow heavy strength work prepares tissues before reintroducing speed or hills.",
      "Track next-morning stiffness to guide sensible training adjustments.",
    ],
  },
  {
    slug: "posture-variety-over-rigid-sitting",
    title: "Beyond 'Sit Up Straight': Why Posture Variety Matters Most at Your Desk",
    category: "Ergonomics & Workplace",
    readTime: "4 min read",
    publishedDate: "October 2026",
    authorName: "Liam O'Connor",
    authorRole: "Spine & Posture Specialist",
    excerpt:
      "There is no single magical sitting angle that prevents neck and upper-back tension. Here is how micro-movement habits transform workday comfort.",
    image: "/images/scenes/about-clinic.svg",
    sections: [
      {
        heading: "The Myth of One Perfect Posture",
        paragraphs: [
          "Many people arrive at consultations apologising for 'bad posture', yet even sitting bolt upright for four uninterrupted hours fatigues postural muscles. Tissues thrive on circulation and regular shifts in joint angle.",
          "Your best posture is your next posture—switching between supported reclining, upright typing, brief standing intervals, and two-minute thoracic stretches.",
        ],
      },
      {
        heading: "Three Quick Desk Resets",
        paragraphs: [
          "Try pairing natural workday triggers—like finishing a video call or refilling water—with five slow shoulder-blade rolls, seated thoracic twists, or standing calf stretches.",
        ],
      },
    ],
    keyTakeaways: [
      "Movement frequency matters more than holding one rigid 'ideal' posture.",
      "Bring screens to eye height and keep forearms supported to lower shoulder load.",
      "Short 60-second movement snacks every hour help prevent afternoon stiffness.",
    ],
  },
  {
    slug: "preparing-for-joint-replacement-rehab",
    title: "What to Expect in the First 6 Weeks After Knee or Hip Replacement Surgery",
    category: "Post-Surgery Care",
    readTime: "6 min read",
    publishedDate: "October 2026",
    authorName: "Sofia Al-Mansoor",
    authorRole: "Post-Surgical Physiotherapist",
    excerpt:
      "Clear milestones, gentle swelling management, and realistic pacing can make the early weeks after orthopaedic surgery feel calm and structured.",
    image: "/images/scenes/equipment-facility.svg",
    sections: [
      {
        heading: "Balancing Healing Tissues With Early Mobility",
        paragraphs: [
          "Early post-operative physiotherapy balances two priorities: respecting surgical healing and swelling while gently restoring joint range—particularly knee straightening and safe weight-bearing confidence.",
          "Progress is rarely linear day to day; mild post-exercise warmth or fatigue is common and helps guide how we space sessions.",
        ],
      },
      {
        heading: "Preparing Your Home Before Surgery",
        paragraphs: [
          "Simple steps such as clearing loose rugs, checking chair heights, and practising pre-op leg strength ('pre-hab') can make returning home noticeably smoother.",
        ],
      },
    ],
    keyTakeaways: [
      "Always follow your orthopaedic surgeon's specific weight-bearing and range precautions.",
      "Consistency with small daily range exercises matters more than intense single sessions.",
      "Swelling elevation and pacing sleep/activity support smoother early mobility.",
    ],
  },
  {
    slug: "balance-strength-for-confident-ageing",
    title: "Building Balance Confidence at Any Age: Strength Habits That Support Independence",
    category: "Active Ageing",
    readTime: "5 min read",
    publishedDate: "September 2026",
    authorName: "Priya Nair",
    authorRole: "Neurological & Geriatric Physiotherapist",
    excerpt:
      "Balance is a trainable skill—just like muscle strength. Explore safe, everyday ways older adults can nurture steadiness on stairs and uneven paths.",
    image: "/images/scenes/service-recovery.svg",
    sections: [
      {
        heading: "Why Balance Requires Both Leg Strength and Sensory Practice",
        paragraphs: [
          "Steadiness relies on ankle and hip strength working together with vision, inner-ear feedback, and foot sensation. When we gently challenge balance beside a safe support—like a kitchen counter or clinic parallel bars—those protective reactions stay sharp.",
        ],
      },
      {
        heading: "Practical Everyday Habits",
        paragraphs: [
          "Controlled sit-to-stand repetitions from a sturdy dining chair, slow heel-toe walking beside a bench, and supportive closed-heel footwear form a strong foundation for daily confidence.",
        ],
      },
    ],
    keyTakeaways: [
      "Balance improves with targeted, safely supported practice at any age.",
      "Hip and calf strength play a major role in recovering from small stumbles.",
      "Check footwear grip and home lighting alongside exercise training.",
    ],
  },
  {
    slug: "how-to-prepare-for-your-first-physiotherapy-session",
    title: "First Physiotherapy Appointment? Here Is Everything That Happens Step by Step",
    category: "Patient Guide",
    readTime: "4 min read",
    publishedDate: "September 2026",
    authorName: "David K. Mensah",
    authorRole: "Functional Mobility Physiotherapist",
    excerpt:
      "Unsure what to wear or what questions you will be asked? Walk through a typical 1-on-1 assessment at Crea Physio so you arrive feeling completely at ease.",
    image: "/images/scenes/hero-rehab.svg",
    sections: [
      {
        heading: "Conversation First, Movement Second",
        paragraphs: [
          "Your first visit starts with an unhurried conversation—understanding when discomfort started, what aggravates or eases it, and what activities you want to get back to enjoying.",
          "Next, your therapist guides simple, comfortable movement checks to observe range of motion, joint stability, and muscular strength.",
        ],
      },
      {
        heading: "Leaving With a Clear Plan",
        paragraphs: [
          "Before your session finishes, you will receive an honest explanation of findings, initial hands-on or exercise relief where appropriate, and 2–4 straightforward home movements.",
        ],
      },
    ],
    keyTakeaways: [
      "Wear loose, flexible clothing and comfortable footwear.",
      "Bring prior scan reports or surgical letters if you have them—no worries if not.",
      "Ask any questions you have; clarity is an essential part of good care.",
    ],
  },
];

export const faqs: FaqItem[] = [
  {
    id: "faq-1",
    category: "Appointments & Booking",
    question: "Do I need a doctor's referral before booking a physiotherapy consultation?",
    answer:
      "No referral is needed for general musculoskeletal, sports, posture, or mobility consultations in this clinic model. However, if you are recovering from recent surgery or claiming through specific insurance pathways, bringing your surgical summary or GP letter is very helpful.",
  },
  {
    id: "faq-2",
    category: "Appointments & Booking",
    question: "How long does an initial session take compared to follow-up visits?",
    answer:
      "Initial consultations typically run 50 to 60 minutes so there is unhurried time for your movement history, physical assessment, clear explanation, and initial therapy. Standard follow-up sessions are 45 minutes (or 60 minutes for complex neurological care).",
  },
  {
    id: "faq-3",
    category: "Clinical Care",
    question: "Does Crea Physio guarantee full recovery within a fixed number of sessions?",
    answer:
      "No ethical healthcare clinic can guarantee identical outcomes or fixed timelines for every individual. Tissue healing, symptom duration, medical history, and home-routine consistency all influence progress. We focus on transparent milestone reviews and honest clinical guidance.",
  },
  {
    id: "faq-4",
    category: "Clinical Care",
    question: "Is physiotherapy painful?",
    answer:
      "Sessions are guided within your comfort levels. While assessing sensitive joints or exercising fatigued muscles can feel mildly challenging, we avoid aggressive force and communicate continuously so you always remain in control.",
  },
  {
    id: "faq-5",
    category: "Packages & Demo Pricing",
    question: "Are the session packages and prices shown on this website real clinical fees?",
    answer:
      "No—all prices, packages, therapist profiles, and booking confirmations on Crea Physio are fictional demonstration examples created for this healthcare website portfolio project.",
  },
  {
    id: "faq-6",
    category: "Packages & Demo Pricing",
    question: "Can I start with a Single Session before choosing a multi-session package?",
    answer:
      "Yes! Many patients begin with a Single Session assessment first, then decide with their physiotherapist whether a 4-, 8-, or 12-session demonstration package aligns with their goals.",
  },
  {
    id: "faq-7",
    category: "Preparing for Your Visit",
    question: "What should I wear to my physiotherapy or movement assessment?",
    answer:
      "Please wear comfortable, breathable clothing that lets you move freely—such as shorts or stretchy trousers for knee/hip/back visits, and a loose t-shirt or vest for shoulder/neck evaluations—along with supportive flat shoes.",
  },
  {
    id: "faq-8",
    category: "Preparing for Your Visit",
    question: "Are family members or caregivers welcome to join sessions?",
    answer:
      "Absolutely. Partners, family members, or support companions are very welcome in our private suites and Movement Lab, particularly during post-operative, geriatric, or neurological consultations.",
  },
];
