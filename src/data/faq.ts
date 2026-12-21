export interface FaqItem {
  id: string;
  category: "Admissions" | "Academics" | "Boarding" | "Fees & Logistics";
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "levels-and-ages",
    category: "Academics",
    question: "What school levels and age groups does Precious Sprouts Schools accept?",
    answer:
      "We run a seamless educational pathway from early childhood to university readiness: Crèche & Nursery (Ages 1–4), Primary School (Ages 5–10), Junior Secondary School / JSS 1–3 (Ages 11–13), and Senior Secondary School / SSS 1–3 (Ages 14–16).",
  },
  {
    id: "how-to-apply",
    category: "Admissions",
    question: "How does the admission process work?",
    answer:
      "Our enrollment follows five clear steps: (1) Submit an online inquiry on our Admissions page, (2) Visit our Ikotun campus for a guided tour, (3) Complete the official application form online or at the school office, (4) Attend a brief, friendly placement assessment, and (5) Receive your admission letter and onboarding pack.",
  },
  {
    id: "required-documents",
    category: "Admissions",
    question: "What documents are required for admission?",
    answer:
      "Please bring or prepare a copy of the child's Birth Certificate, recent passport photographs, previous school report cards (for transfer students), a valid Parent/Guardian ID, and medical/immunisation records.",
  },
  {
    id: "islamic-western-balance",
    category: "Academics",
    question: "How do you balance modern Western academics with Islamic education?",
    answer:
      "Our integrated timetable blends the full Nigerian curriculum (including STEM labs, ICT/coding, Mathematics, Sciences, Arts, and Commerce for BECE, WAEC, NECO, and JAMB) with daily Quran recitation, Tajweed, Hifz circles, Arabic language, Hadith, Tafseer, and character-building Tarbiyah.",
  },
  {
    id: "boarding-facilities",
    category: "Boarding",
    question: "Is boarding available, and how are boarders cared for?",
    answer:
      "Yes. Safe, structured boarding is available for Junior Secondary (JSS) and Senior Secondary (SSS) students. Boarders enjoy 24/7 security and supervision, three nutritious halal meals daily plus snacks, supervised evening prep study halls, five daily congregational prayers and Quran circles, pastoral counselling, and weekly parent communication updates.",
  },
  {
    id: "tuition-and-discounts",
    category: "Fees & Logistics",
    question: "How are tuition fees structured, and do you offer sibling discounts?",
    answer:
      "We offer high-value Islamic and academic education at competitive, accessible rates for Lagos families. Tuition covers core academics and standard extracurriculars, boarding fees are billed separately (inclusive of all meals), termly or annual payment plans are available, and families receive sibling discounts of up to 10% starting from the third child. Request the current fee schedule directly from our admissions office.",
  },
  {
    id: "school-hours",
    category: "Fees & Logistics",
    question: "What are the regular school hours for day students?",
    answer:
      "Regular school hours are Monday to Friday, 7:30 AM to 3:30 PM, beginning with morning assembly and du'a. Parents visiting for enquiries or campus tours are warmly welcomed within school hours or by appointment via WhatsApp.",
  },
  {
    id: "location-access",
    category: "Fees & Logistics",
    question: "Where is Precious Sprouts Schools located in Lagos?",
    answer:
      "Our campus is located at 53, Oduduwa Street, Governor Road, Ikotun, Lagos State, Nigeria. The nearest major landmark is Governor Road, Ikotun, easily accessible via Lagos BRT routes and private vehicles.",
  },
  {
    id: "uniform-standards",
    category: "Admissions",
    question: "What is the school uniform and Islamic modesty policy?",
    answer:
      "All students wear neat, modest school uniforms. Primary boys wear light sky-blue shirts with blue-plaid collar trim and blue-and-white plaid shorts; Primary girls wear white hijabs with blue-and-white plaid dresses. Secondary boys wear royal-blue (JSS) or sky-blue (SSS) shirts with grey trousers; Secondary girls wear matching royal-blue or sky-blue hijabs with full-length grey skirts. Full details are on our Uniform Policy Guide.",
  },
  {
    id: "online-assessment",
    category: "Admissions",
    question: "What is the online registration evaluation link for?",
    answer:
      "New families should begin with our on-site Admissions Inquiry form so Mr. Daud (Head of Admissions) can schedule your tour and respond within 24 hours. Families who have already spoken with admissions can also complete our online pre-evaluation form directly from the Admissions page.",
  },
];
