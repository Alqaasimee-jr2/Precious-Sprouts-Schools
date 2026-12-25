export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
}

export interface UniformGroup {
  id: string;
  level: string;
  ageRange: string;
  boys: string[];
  girls: string[];
  footwearAndNotes: string[];
}

export interface ResourcePackItem {
  slug: "prospectus" | "uniform-policy" | "application-form";
  title: string;
  subtitle: string;
  href: string;
  badge: string;
  description: string;
}

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: 1,
    title: "Submit Enquiry",
    description:
      "Complete the online enquiry form below so Mr. Daud (Head of Admissions) can follow up within 24 hours.",
  },
  {
    step: 2,
    title: "Campus Tour",
    description:
      "Visit our Ikotun campus to tour our classrooms, labs, mosque, and boarding facilities and meet our leadership.",
  },
  {
    step: 3,
    title: "Official Application",
    description:
      "Complete the application form online, print a copy from our website, or collect a physical copy at the school office.",
  },
  {
    step: 4,
    title: "Friendly Assessment",
    description:
      "A brief, encouraging placement assessment to understand your child's current literacy, numeracy, and Quranic level.",
  },
  {
    step: 5,
    title: "Welcome Aboard!",
    description:
      "Receive your official admission letter, uniform guide, and onboarding pack to begin sprouting graciously.",
  },
];

export const ADMISSION_REQUIREMENTS: string[] = [
  "Copy of Child's Birth Certificate",
  "Two Recent Passport Photographs",
  "Previous School Report Cards (for transfers)",
  "Valid Parent / Guardian Identification",
  "Medical & Immunisation Records",
];

export const TUITION_HIGHLIGHTS: string[] = [
  "Strong foundations at accessible fees — designed for Ikotun and Lagos families without compromising educational or Islamic quality.",
  "Tuition covers core Western & Islamic academics, ICT lab sessions, inclusive learning support, and standard extracurriculars.",
  "Sibling discounts available — up to 10% tuition reduction starting from the third enrolled child.",
  "Flexible termly or annual payment plans accepted through the school bursary.",
  "Secondary boarding fees are billed separately and cover accommodation, 24/7 supervised care, and all daily halal meals.",
];

export const RESOURCE_PACK: ResourcePackItem[] = [
  {
    slug: "prospectus",
    title: "School Prospectus (2026/2027)",
    subtitle: "Complete Family Information Pack",
    href: "/resources/prospectus",
    badge: "Printable PDF View",
    description:
      "Our full overview of vision, LEAMSP accreditation, Crèche–SSS curriculum, inclusive support, safeguarding, boarding life, and admissions steps.",
  },
  {
    slug: "uniform-policy",
    title: "Official School Uniform Policy",
    subtitle: "Modesty, Daily, Sports & Friday Dress Code",
    href: "/resources/uniform-policy",
    badge: "Parent Guide",
    description:
      "Exact uniform specifications for Primary, Junior Secondary, Senior Secondary, 4-House Inter-House Sports, and Friday Jumu'ah.",
  },
  {
    slug: "application-form",
    title: "Printable Admission Application Form",
    subtitle: "Offline Paper Form",
    href: "/resources/application-form",
    badge: "Print & Submit",
    description:
      "Prefer submitting a physical copy in person? Print this clean structured form and bring it to our Ikotun campus.",
  },
];

export const UNIFORM_POLICY = {
  intro:
    "At Precious Sprouts Schools, our dress code reflects neatness, school pride, and Islamic modesty (Haya). All uniforms are designed for comfort during active learning in Lagos weather while maintaining dignified standards across every wing.",
  groups: [
    {
      id: "early-years-primary",
      level: "Crèche, Nursery & Primary School",
      ageRange: "Ages 1–10",
      boys: [
        "Light sky-blue short-sleeved collared shirt with blue-and-white plaid collar trim and official Precious Sprouts ('PS') chest crest.",
        "Matching blue-and-white checkered/plaid tailored shorts (neat knee-length fit).",
        "Clean white socks with plain black leather school shoes.",
      ],
      girls: [
        "Crisp white modest school hijab (full shoulder coverage).",
        "Blue-and-white checkered/plaid modest full-length pinafore/dress worn over light sky-blue blouse.",
        "Clean white socks with plain black low-heel school shoes.",
      ],
      footwearAndNotes: [
        "Hair must be kept clean, neat, and modestly covered (for girls) or neatly trimmed (for boys).",
        "All uniform pieces should carry the official school badge available from the school Resource Office.",
      ],
    },
    {
      id: "junior-secondary",
      level: "Junior Secondary School (JSS 1–3)",
      ageRange: "Ages 11–13",
      boys: [
        "Royal-blue tailored school shirt with official Precious Sprouts crest on the chest pocket.",
        "Well-pressed ash-grey full-length trousers with plain black belt.",
        "Clean socks with polished black leather shoes.",
      ],
      girls: [
        "Modest royal-blue hijab carrying the official school crest.",
        "Full-length ash-grey skirt/gown with matching royal-blue long-sleeved modest top.",
        "Clean socks with plain black flat school shoes.",
      ],
      footwearAndNotes: [
        "Boarders require at least three sets of day uniforms plus approved modest evening thobes/abayas for mosque prayers and prep.",
      ],
    },
    {
      id: "senior-secondary",
      level: "Senior Secondary School (SSS 1–3)",
      ageRange: "Ages 14–16",
      boys: [
        "Sky-blue tailored collared shirt with official Precious Sprouts crest.",
        "Well-pressed ash-grey full-length trousers with plain black belt.",
        "Clean socks with polished black leather shoes.",
      ],
      girls: [
        "Modest sky-blue hijab carrying the official school crest.",
        "Full-length ash-grey modest skirt/gown paired with sky-blue long-sleeved uniform top.",
        "Clean socks with plain black flat school shoes.",
      ],
      footwearAndNotes: [
        "Prefects wear official school prefect badges pinned neatly above the crest.",
      ],
    },
  ] as UniformGroup[],
  specialDays: [
    {
      day: "Sports & Inter-House Days",
      detail:
        "Assigned House sportswear for Abu Bakr (Red), Umar (Blue), Uthman (Yellow), or Ali (Green) House with modest long undersleeves/trousers and clean athletic sneakers.",
    },
    {
      day: "Friday Jumu'ah & Islamic Days",
      detail:
        "Approved modest Islamic Friday attire / clean uniform standards as communicated termly by the school office, suitable for Jumu'ah prayers.",
    },
    {
      day: "Taekwondo & Vocational Clubs",
      detail:
        "Taekwondo Club members wear crisp white doboks during practice and Sports Fest displays; Catering club members wear clean aprons and hair covers.",
    },
  ],
  groomingStandards: [
    "Nails must be kept short, clean, and free of nail polish.",
    "Expensive jewellery, smartwatches, and flashy accessories are not permitted in school.",
    "Students' personal items (bags, sweaters, lunchboxes, and hijabs) should be clearly labelled with the child's name and class.",
  ],
} as const;

export const PROSPECTUS_SECTIONS = {
  tagline: "2026/2027 Official Family Prospectus",
  highlights: [
    "LEAMSP Accredited Member with 15+ years of trusted leadership in Ikotun, Lagos",
    "Seamless pathway: Crèche & Nursery → Primary → JSS → SSS at accessible fees",
    "Inclusive, dyslexia-aware learning support led by PGDE-trained educators",
    "Safe, 24/7 supervised secondary boarding with halal meals & daily prayers",
    "5-Pillar Safeguarding Promise: controlled gate, vetted staff & direct Head access",
    "4 School Houses (Abu Bakr, Umar, Uthman & Ali) plus 20+ clubs & Annual RER honours",
  ],
  boardingChecklist: [
    "3+ sets of school uniform & modest evening Islamic attire (thobe/abaya/hijab)",
    "Personal prayer mat, Mushaf (Quran), and basic toiletries",
    "Bed sheets, blanket, mosquito net, and labelled laundry bag",
    "House sportswear, sneakers, and black leather school shoes",
    "Approved study stationery and school-listed textbooks",
  ],
} as const;

export const PRINTABLE_APPLICATION_SECTIONS = [
  {
    sectionTitle: "Section A — Prospective Student Information",
    fields: [
      "Student's Surname & Other Names",
      "Date of Birth & Gender",
      "Nationality & State of Origin",
      "Level Applying For (Crèche / Nursery / Primary / JSS / SSS)",
      "Enrolment Type (Day Student / JSS Boarding / SSS Boarding)",
      "Preferred Entry Term & Session (2026/2027 or 2027/2028)",
      "Previous School Attended & Last Class Completed",
      "Known Medical Conditions / Allergies (if any)",
    ],
  },
  {
    sectionTitle: "Section B — Parent / Guardian Details",
    fields: [
      "Father / Guardian Full Name & Occupation",
      "Mother / Guardian Full Name & Occupation",
      "Primary Phone / WhatsApp Number & Alternate Phone",
      "Email Address",
      "Residential Address in Lagos",
      "Emergency Contact Name & Relationship",
    ],
  },
  {
    sectionTitle: "Section C — Document Checklist & Parent Declaration",
    fields: [
      "Copy of Birth Certificate attached",
      "Two (2) recent passport photographs attached",
      "Previous school report cards attached (for transfers)",
      "Medical / immunisation record & Parent ID copy attached",
      "Parent / Guardian Signature & Date",
    ],
  },
] as const;
