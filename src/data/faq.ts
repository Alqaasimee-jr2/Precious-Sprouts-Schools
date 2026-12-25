export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Admissions" | "Academics" | "Boarding" | "Fees & Logistics";
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "school-levels",
    category: "Admissions",
    question: "What school levels and age groups does Precious Sprouts Schools accept?",
    answer:
      "We run a seamless educational pathway from early childhood to university readiness: Crèche & Nursery (Ages 1–4), Primary School (Ages 5–10), Junior Secondary School / JSS 1–3 (Ages 11–13), and Senior Secondary School / SSS 1–3 (Ages 14–16).",
  },
  {
    id: "how-to-apply",
    category: "Admissions",
    question: "How does the admission process work?",
    answer:
      "Our enrolment follows five clear steps: (1) Submit an online enquiry on our Admissions page, (2) Visit our Ikotun campus for a guided morning tour, (3) Complete the official application form online or at the school office, (4) Attend a brief, friendly placement assessment, and (5) Receive your admission letter and onboarding pack.",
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
      "As a LEAMSP-accredited school, our integrated timetable blends the full Nigerian curriculum (including STEM labs, ICT/coding, Mathematics, Sciences, Arts, and Commerce for BECE, NECO, and JAMB readiness) with daily Quran recitation, Tajweed, Hifz circles, Arabic language, Hadith, Tafseer, and character-building Tarbiyah.",
  },
  {
    id: "inclusive-dyslexia-support",
    category: "Academics",
    question: "Do you support children with dyslexia or different learning paces?",
    answer:
      "Yes. We welcome diverse learners and provide thoughtful, inclusive, dyslexia-aware guidance led by PGDE-trained educators and our school counsellor. Parents can share any learning-support or medical notes confidentially in our admissions form so we can tailor a warm transition plan from day one.",
  },
  {
    id: "boarding-facilities",
    category: "Boarding",
    question: "Is boarding available, and how are boarders cared for?",
    answer:
      "Yes. Safe, structured boarding is available for Junior Secondary (JSS) and Senior Secondary (SSS) students. Boarders enjoy 24/7 security and supervision by dedicated house parents and matrons, three nutritious halal meals daily plus snacks, supervised evening prep study halls, five daily congregational prayers and Quran circles, on-site first aid, pastoral counselling, and weekly parent communication updates.",
  },
  {
    id: "safeguarding",
    category: "Boarding",
    question: "What child safeguarding and campus security measures are in place?",
    answer:
      "Child safety is a sacred trust at Precious Sprouts Schools. We operate controlled gated access with visitor sign-in and verified parent/guardian pick-up, vetted educators and staff trained in child welfare, 24/7 supervised secondary hostels, on-site first-aid readiness, and direct escalation access to Head of School Madam Gbadamosi-Falade.",
  },
  {
    id: "tuition-and-discounts",
    category: "Fees & Logistics",
    question: "How are tuition fees structured, and do you offer sibling discounts?",
    answer:
      "We are committed to strong academic foundations at accessible fees for Ikotun and Lagos families. Tuition covers core Western and Islamic academics plus standard extracurriculars, boarding fees are billed separately (inclusive of all daily halal meals), flexible termly or annual payment plans are accepted, and families receive sibling discounts of up to 10% starting from the third child.",
  },
  {
    id: "school-hours",
    category: "Fees & Logistics",
    question: "What are the regular school hours for day students?",
    answer:
      "Regular school hours are Monday to Friday, 7:30 AM to 3:30 PM, beginning with morning assembly and du'a. Parents visiting for enquiries or morning campus tours are warmly welcomed within school hours or by appointment via WhatsApp (0806 008 9905).",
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
];
