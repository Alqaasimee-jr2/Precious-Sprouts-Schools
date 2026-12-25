export type StaffDepartment =
  | "Leadership"
  | "Administration"
  | "Technology"
  | "Islamic Studies"
  | "Admissions"
  | "Early Years"
  | "Primary"
  | "Secondary"
  | "Pastoral Care";

export interface StaffMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  department: StaffDepartment;
  tier: "leadership" | "faculty";
  bio: string;
  levelScope: string;
  accent: "navy" | "gold" | "sky" | "green";
}

export interface CareerPerk {
  id: string;
  title: string;
  description: string;
  icon: "book-open" | "heart" | "award" | "users";
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  employmentType: "Full-Time" | "Full-Time / Boarding Support";
  location: string;
  summary: string;
  requirements: string[];
}

export const HEAD_OF_SCHOOL_MESSAGE = {
  greeting: "Assalamu Alaikum Warahmatullahi Wabarakatuh.",
  quoteShort:
    "Assalamu Alaikum Warahmatullahi Wabarakatuh. My goal is to ensure that every child who passes through our gates receives the best of both worlds: a top-tier modern education and a solid foundation in the Quran and Sunnah.",
  quoteFull:
    "Assalamu Alaikum Warahmatullahi Wabarakatuh. It is my pleasure to welcome you to Precious Sprouts Schools. As the Head of School, my goal is to ensure that every child who passes through our gates receives the best of both worlds: a top-tier modern education and a solid foundation in the Quran and Sunnah.",
  author: "Madam Gbadamosi-Falade",
  title: "Head of School / Proprietress",
} as const;

export const LEADERSHIP_TEAM: StaffMember[] = [
  {
    id: "madam-gbadamosi-falade",
    name: "Madam Gbadamosi-Falade",
    initials: "GF",
    role: "Head of School / Proprietress",
    department: "Leadership",
    tier: "leadership",
    bio: "Over 15 years of visionary dedication to nurturing academic excellence, child wellbeing, and strong Islamic character development across all levels.",
    levelScope: "Whole School",
    accent: "navy",
  },
  {
    id: "mr-bello",
    name: "Mr. Bello",
    initials: "MB",
    role: "School Principal",
    department: "Administration",
    tier: "leadership",
    bio: "Oversees daily academic operations, curriculum standards, and student discipline across the primary and secondary schools.",
    levelScope: "Primary & Secondary",
    accent: "gold",
  },
  {
    id: "mr-abdul-lateef",
    name: "Mr. Abdul Lateef",
    initials: "AL",
    role: "ICT Head",
    department: "Technology",
    tier: "leadership",
    bio: "Leads digital innovation, coding programmes, educational technology, and STEM lab integration for 21st-century learning.",
    levelScope: "Whole School ICT",
    accent: "sky",
  },
  {
    id: "ustaz-habib",
    name: "Ustaz Habib",
    initials: "UH",
    role: "Islamic Studies Coordinator",
    department: "Islamic Studies",
    tier: "leadership",
    bio: "Drives our Hifz, Tajweed, and Islamic Tarbiyah curriculum, ensuring deep spiritual growth and Quranic fluency in every student.",
    levelScope: "Whole School Islamic Ethos",
    accent: "navy",
  },
  {
    id: "mr-daud",
    name: "Mr. Daud",
    initials: "MD",
    role: "Head of Admissions",
    department: "Admissions",
    tier: "leadership",
    bio: "Guides prospective parents through campus tours, placement evaluations, boarding orientation, and enrolment into the Precious Sprouts family.",
    levelScope: "Admissions & Family Liaison",
    accent: "gold",
  },
];

export const TEACHING_STAFF: StaffMember[] = [
  {
    id: "mr-adekola",
    name: "Mr. Adekola",
    initials: "MA",
    role: "Mathematics & STEM",
    department: "Secondary",
    tier: "faculty",
    bio: "Dedicated educator specialising in logical reasoning, quantitative problem-solving, and scientific inquiry for external exam mastery.",
    levelScope: "Secondary",
    accent: "navy",
  },
  {
    id: "mrs-shittu",
    name: "Mrs. Shittu",
    initials: "MS",
    role: "English & Literacy",
    department: "Primary",
    tier: "faculty",
    bio: "Passionate about building strong oral and written communication skills, comprehension fluency, and a lifelong love for reading.",
    levelScope: "Primary & Secondary",
    accent: "gold",
  },
  {
    id: "mr-shittu",
    name: "Mr. Shittu",
    initials: "SH",
    role: "Science & Technology",
    department: "Secondary",
    tier: "faculty",
    bio: "Leads hands-on laboratory experimentation, project-based learning, and digital literacy for 21st-century young scientists.",
    levelScope: "Secondary",
    accent: "sky",
  },
  {
    id: "umm-naasir",
    name: "Umm Naasir",
    initials: "UN",
    role: "Early Years Lead",
    department: "Early Years",
    tier: "faculty",
    bio: "Nurtures our youngest learners in Crèche and Nursery with warmth, patience, and Montessori-bridged early childhood methods.",
    levelScope: "Crèche & Nursery",
    accent: "sky",
  },
  {
    id: "umm-rayhaan",
    name: "Umm Rayhaan",
    initials: "UR",
    role: "Primary Education",
    department: "Primary",
    tier: "faculty",
    bio: "Drives academic excellence, classroom engagement, and foundational Islamic character development across the primary years.",
    levelScope: "Primary School",
    accent: "navy",
  },
  {
    id: "ustaz-mustapha",
    name: "Ustaz Mustapha",
    initials: "UM",
    role: "Arabic & Quran",
    department: "Islamic Studies",
    tier: "faculty",
    bio: "Dedicated to Tajweed precision, Quran memorisation coaching, and cultivating fluency in the beauty of the Arabic language.",
    levelScope: "Islamic Studies",
    accent: "gold",
  },
  {
    id: "ustaz-shamsudeen",
    name: "Ustaz Shamsudeen",
    initials: "US",
    role: "Islamic Studies & Tarbiyah",
    department: "Islamic Studies",
    tier: "faculty",
    bio: "Mentors students on the path of faith, Islamic etiquette (Akhlaq), Fiqh fundamentals, and personal spiritual growth.",
    levelScope: "Islamic Studies",
    accent: "navy",
  },
  {
    id: "umm-aneesah",
    name: "Umm Aneesah",
    initials: "UA",
    role: "Phonics & Creative Arts",
    department: "Early Years",
    tier: "faculty",
    bio: "Encourages early reading confidence, creative expression, and linguistic foundations through structured phonics, arts, and play.",
    levelScope: "Early Years",
    accent: "sky",
  },
  {
    id: "mrs-kolawole",
    name: "Mrs. Kolawole",
    initials: "MK",
    role: "School Counsellor",
    department: "Pastoral Care",
    tier: "faculty",
    bio: "Provides compassionate pastoral guidance, emotional support, study counselling, and career orientation across all school levels.",
    levelScope: "All Levels",
    accent: "gold",
  },
];

export const ALL_STAFF: StaffMember[] = [...LEADERSHIP_TEAM, ...TEACHING_STAFF];

export const FACULTY_FILTER_DEPARTMENTS: Array<"All" | StaffDepartment> = [
  "All",
  "Leadership",
  "Early Years",
  "Primary",
  "Secondary",
  "Islamic Studies",
  "Technology",
  "Pastoral Care",
];

export const STAFF_GROUP_BANNER = {
  image: "/images/campus/teacher-group.webp",
  alt: "The dedicated teaching and leadership team of Precious Sprouts Schools at Recognize, Encourage, Reward (RER) and Graduation",
  title: "Our Dedicated Educators",
  subtitle:
    "A united team of vetted, PGDE-trained, values-driven mentors committed to inclusive academic excellence and moral uprightness in every sprout.",
} as const;

export const CAREER_PERKS: CareerPerk[] = [
  {
    id: "faith-culture",
    title: "Faith-Aligned Culture",
    description:
      "Work in a respectful Islamic environment that honours daily prayers, integrity, and purposeful mentorship.",
    icon: "heart",
  },
  {
    id: "professional-growth",
    title: "Continuous Development",
    description:
      "Regular pedagogical workshops, inclusive & dyslexia-aware teaching training, phonics, and STEM leadership pathways.",
    icon: "book-open",
  },
  {
    id: "modern-tools",
    title: "Engaged Classrooms",
    description:
      "Supportive class sizes, ICT lab integration, and collaborative lesson planning with experienced heads of department.",
    icon: "award",
  },
  {
    id: "family-spirit",
    title: "Warm Educator Community",
    description:
      "Join a close-knit team where teachers are valued, supported, and celebrated alongside student milestones.",
    icon: "users",
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: "stem-mathematics-teacher",
    title: "Secondary Mathematics & Physics Educator",
    department: "Secondary School (JSS & SSS)",
    employmentType: "Full-Time",
    location: "Ikotun, Lagos (On-site)",
    summary:
      "Prepare JSS and SSS students for BECE, NECO, and JAMB with clear conceptual instruction and practical STEM labs.",
    requirements: [
      "B.Sc. / B.Ed. / PGDE in Mathematics, Physics, or related discipline (TRCN is an advantage)",
      "Minimum 2 years teaching experience with strong secondary examination track record",
      "Alignment with Islamic values, child safeguarding, and positive classroom mentorship",
    ],
  },
  {
    id: "early-years-montessori",
    title: "Early Years & Phonics Educator",
    department: "Crèche & Nursery",
    employmentType: "Full-Time",
    location: "Ikotun, Lagos (On-site)",
    summary:
      "Deliver joyful Montessori-inspired literacy, Jolly Phonics, numeracy, and Islamic storytelling for ages 1–4.",
    requirements: [
      "NCE or B.Ed. in Early Childhood Education or Montessori certification",
      "Warm, patient rapport with young children and attentive parent communication",
      "Strong spoken English and structured phonics fluency",
    ],
  },
  {
    id: "quran-arabic-ustaz",
    title: "Quran (Hifz / Tajweed) & Arabic Instructor",
    department: "Islamic Studies",
    employmentType: "Full-Time",
    location: "Ikotun, Lagos (On-site)",
    summary:
      "Lead daily Quran recitation, Tajweed mastery, Hifz tracking, and conversational Arabic classes across Primary and Secondary.",
    requirements: [
      "Strong command of Tajweed rules and verified Quran memorisation proficiency",
      "Formal training in Arabic & Islamic Studies with child-friendly pedagogy",
      "Ability to inspire love for the Quran and Islamic etiquette (Akhlaq)",
    ],
  },
  {
    id: "ict-coding-instructor",
    title: "ICT & Coding Lab Instructor",
    department: "Technology & Innovation",
    employmentType: "Full-Time",
    location: "Ikotun, Lagos (On-site)",
    summary:
      "Facilitate practical computer studies, Scratch/Python coding club, and digital literacy projects from Primary to SSS.",
    requirements: [
      "Degree or HND in Computer Science, Software Engineering, or EdTech",
      "Hands-on ability to teach Scratch, Python fundamentals, and productivity tools",
      "Passionate about project-based STEM challenges and student competitions",
    ],
  },
  {
    id: "english-literature-teacher",
    title: "English Language & Literature Teacher",
    department: "Primary & Secondary",
    employmentType: "Full-Time",
    location: "Ikotun, Lagos (On-site)",
    summary:
      "Cultivate articulate speakers, confident writers, and debate/journalism club members across upper primary and secondary.",
    requirements: [
      "B.A. / B.Ed. in English Language or Literature-in-English",
      "Experience coaching students for debates, essays, and national exams",
      "Impeccable diction, grammar, and inspiring instructional presence",
    ],
  },
  {
    id: "boarding-house-patron",
    title: "Boarding House Patron / Matron",
    department: "Pastoral Care & Boarding",
    employmentType: "Full-Time / Boarding Support",
    location: "Ikotun, Lagos (Residential)",
    summary:
      "Supervise secondary boarders' wellbeing, evening prep study halls, daily prayers, and weekly parent feedback.",
    requirements: [
      "Proven experience in student welfare, hostel supervision, or pastoral care",
      "Deep commitment to Islamic Tarbiyah, child safety, and structured routines",
      "Calm leadership and compassionate communication with teenagers and parents",
    ],
  },
];
