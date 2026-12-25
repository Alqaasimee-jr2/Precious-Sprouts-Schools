export type NewsCategory =
  | "Events"
  | "Excursion"
  | "Islamic Calendar"
  | "Achievement"
  | "Admissions";

export interface NewsArticle {
  slug: string;
  title: string;
  date: string;      // ISO YYYY-MM-DD
  dateLabel: string; // e.g. "November 2026"
  category: NewsCategory;
  readTime: string;
  author: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  galleryImages?: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  highlights: string[];
  body: string[];
}

export interface SchoolNotice {
  id: string;
  title: string;
  body: string;
  tag: string;
  icon: "calendar" | "clipboard" | "shirt" | "wallet";
  href: string;
  ctaLabel: string;
}

export const NEWS_CATEGORIES: Array<"All" | NewsCategory> = [
  "All",
  "Events",
  "Excursion",
  "Islamic Calendar",
  "Achievement",
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "annual-inter-house-sports-fest-recap",
    title: "Annual Inter-House Sports Fest & Athletics Showcase",
    date: "2026-11-28",
    dateLabel: "November 2026",
    category: "Events",
    readTime: "3 min read",
    author: "Sports & Co-Curricular Committee",
    excerpt:
      "A thrilling showcase of speed, discipline, and noble sportsmanship! Abu Bakr, Umar, Uthman, and Ali Houses lit up the arena with march-pasts, relays, athletics, and Taekwondo displays.",
    coverImage: "/images/campus/taekwondo-action.webp",
    coverAlt: "Precious Sprouts students performing an energetic Taekwondo showcase during Inter-House Sports Fest",
    galleryImages: [
      {
        src: "/images/campus/taekwondo-group.webp",
        alt: "Precious Sprouts Taekwondo Club lined up in uniform on the school courtyard",
        caption: "Taekwondo Club standing tall in crisp white doboks",
      },
      {
        src: "/images/campus/blue-house.webp",
        alt: "Umar House (Blue) students marching during Sports Fest",
        caption: "Umar House (Blue) demonstrating sharp march-past coordination",
      },
      {
        src: "/images/campus/red-house.webp",
        alt: "Abu Bakr House (Red) team celebrating together at Sports Fest",
        caption: "Abu Bakr House (Red) energy and resilience on the track",
      },
      {
        src: "/images/campus/yellow-house-2.webp",
        alt: "Uthman House (Yellow) participants cheering during inter-house sports",
        caption: "Uthman House (Yellow) spirit, unity, and joyful teamwork",
      },
    ],
    highlights: [
      "Dynamic Taekwondo Club martial arts showcase on centre field",
      "Spirited march-past parades by Abu Bakr, Umar, Uthman, and Ali Houses",
      "Track sprints, relay races, and competitive inter-house athletics",
      "Parent races, awards, and joyful Ikotun community fellowship",
    ],
    body: [
      "Colour, cheering, and noble sportsmanship filled the field at our Annual Inter-House Sports Fest. True to the Islamic ethos of nurturing both a sound mind and a strong, healthy body, Abu Bakr (Red), Umar (Blue), Uthman (Yellow), and Ali (Green) Houses competed with remarkable energy and mutual respect.",
      "From toddlers' novelty races in Early Years to fierce relay handoffs and a show-stopping Taekwondo Club martial arts demonstration, every student found a moment to shine and encourage teammates.",
      "We look forward to welcoming families once again for our upcoming Second Term Sports Fest on January 30, 2027!",
    ],
  },
  {
    slug: "recognize-encourage-reward-rer-graduation",
    title: "Annual Recognize, Encourage, Reward (RER) & Graduation",
    date: "2026-07-18",
    dateLabel: "July 2026",
    category: "Events",
    readTime: "4 min read",
    author: "Editorial & Events Desk",
    excerpt:
      "Our flagship annual Recognize, Encourage, Reward (RER) celebration brought parents, educators, and learners together for eloquent presentations, Quran mastery, awards, and graduation honours.",
    coverImage: "/images/campus/rer-performance.webp",
    coverAlt: "Students performing on stage during the Annual Recognize, Encourage, Reward (RER) celebration",
    galleryImages: [
      {
        src: "/images/campus/rer-talk.webp",
        alt: "Two Precious Sprouts students speaking with microphones on stage during Recognize, Encourage, Reward (RER)",
        caption: "Student presenters hosting live discussions and talks",
      },
      {
        src: "/images/campus/senior-school-presentation.webp",
        alt: "Students performing a themed stage drama during Recognize, Encourage, Reward (RER)",
        caption: "Creative stage drama showcasing confidence and moral values",
      },
      {
        src: "/images/campus/rer-2025.webp",
        alt: "Parents and students gathered in the auditorium for Recognize, Encourage, Reward (RER)",
        caption: "Families and learners gathered together in the RER auditorium",
      },
      {
        src: "/images/campus/teacher-group.webp",
        alt: "Precious Sprouts Schools teachers celebrating together at Recognize, Encourage, Reward (RER) and Graduation",
        caption: "Our dedicated faculty celebrating another milestone graduation",
      },
    ],
    highlights: [
      "Annual celebration honouring hard work through Recognize, Encourage, Reward (RER)",
      "Live student talks, stage drama, debates, and eloquent recitations",
      "Quran recitation and Tajweed awards coordinated by Ustaz Habib",
      "Warm community turnout celebrating graduating Nursery, Primary, JSS 3 & SSS 3 sprouts",
    ],
    body: [
      "Annual Recognize, Encourage, Reward (RER) remains one of the proudest traditions on the Precious Sprouts Schools calendar. Held before a joyful auditorium of parents, guardians, and honoured guests, the celebration honours student effort, spiritual growth, and academic achievement across every class.",
      "Students across Crèche, Nursery, Primary, and Secondary took to the stage for live dialogue sessions, Quranic reflections, creative stage drama, and prize-giving moments that embody our mission: uniting 21st-century confidence with timeless Islamic character.",
      "In her keynote address, Head of School Madam Gbadamosi-Falade praised both students and educators for their tireless preparation, reminding every graduate that true excellence is measured not only by certificates, but by character (Akhlaq) and service (Khidmah) to humanity.",
    ],
  },
  {
    slug: "academic-excellence-and-inclusive-learning",
    title: "Raising Confident, Well-Rounded Scholars Through Inclusive Teaching",
    date: "2026-11-18",
    dateLabel: "November 2026",
    category: "Achievement",
    readTime: "3 min read",
    author: "Mr. Bello · School Principal",
    excerpt:
      "How LEAMSP-accredited academic standards, PGDE-led inclusive and dyslexia-aware support, and structured boarding prep help every Precious Sprouts learner thrive — including 9 A's BECE distinctions.",
    coverImage: "/images/campus/olumo-rock-trip-4294.webp",
    coverAlt: "Precious Sprouts Secondary and Primary scholars beaming proudly in official school uniforms",
    highlights: [
      "PGDE-trained educators offering inclusive, dyslexia-aware classroom support",
      "Standout Junior Secondary boarders recording 9 A's in BECE",
      "LEAMSP-accredited Islamic & 21st-century curriculum from Crèche to SSS",
      "Powered by continuous assessment, evening prep halls, and close home–school partnership",
    ],
    body: [
      "Alhamdulillah, Precious Sprouts Schools continues to demonstrate that families never have to choose between authentic Islamic upbringing and strong modern academics. Across Crèche, Nursery, Primary, Junior Secondary, and Senior Secondary, our learners consistently build deep mastery in Mathematics, English Language, Sciences, ICT, Humanities, and Islamic Studies.",
      "What sets our classrooms apart is our commitment to seeing every child individually. Guided by PGDE-trained educators and School Counsellor Mrs. Kolawole, our inclusive, dyslexia-aware teaching approach adapts pacing, phonics scaffolding, and diagnostic feedback so diverse learners flourish with quiet confidence.",
      "Our secondary boarders further benefit from distraction-free evening prep study halls, daily Fajr-to-Isha structure, and weekly parent feedback — reflected in standout BECE achievements including 9 A's. We remain grateful to our parents and the LEAMSP community for partnering with us in raising principled future leaders.",
    ],
  },
  {
    slug: "olumo-rock-abeokuta-excursion",
    title: "Touching History at Olumo Rock, Abeokuta",
    date: "2026-05-14",
    dateLabel: "May 2026",
    category: "Excursion",
    readTime: "3 min read",
    author: "Social Studies & Heritage Department",
    excerpt:
      "Our students embarked on an unforgettable educational journey to historic Olumo Rock in Ogun State, exploring Nigerian heritage, geology, and Egba history first-hand.",
    coverImage: "/images/campus/olumo-rock-trip-4283.webp",
    coverAlt: "Precious Sprouts students on their educational excursion to Olumo Rock, Abeokuta",
    galleryImages: [
      {
        src: "/images/campus/olumo-rock-trip-4285.webp",
        alt: "Precious Sprouts boys in Primary and Secondary uniforms at Olumo Rock",
        caption: "Primary and Secondary boys resting together during the Abeokuta tour",
      },
      {
        src: "/images/campus/olumo-rock-trip-4294.webp",
        alt: "Precious Sprouts girls in white, royal blue, and sky blue hijabs at Olumo Rock",
        caption: "Our female students proudly representing Precious Sprouts in full uniform",
      },
      {
        src: "/images/campus/olumo-rock-trip-4168.webp",
        alt: "Students gathered at the foot of Olumo Rock",
        caption: "Guided historical briefing before climbing the natural rock caves",
      },
    ],
    highlights: [
      "First-hand exploration of Egba history, rock formations, and caves",
      "Connecting classroom Social Studies and Geography to living Nigerian heritage",
      "Supervised team bonding across Primary and Secondary wings",
      "Student field journals and post-excursion classroom presentations",
    ],
    body: [
      "Learning comes alive when students step beyond classroom walls and touch history with their own hands. On our educational excursion to Olumo Rock in Abeokuta, Primary and Secondary learners experienced the dramatic granite caves, historic shelters, and panoramic city views that shaped Egba history.",
      "Accompanied by attentive educators and tour guides, students asked thoughtful questions connecting their History, Civic Education, and Basic Science lessons to real rock formations, indigenous architecture, and stories of resilience.",
      "Back in Ikotun, students translated their observations into lively class presentations and Junior Journalists reflections — exemplifying our belief in proud African heritage paired with curious 21st-century scholarship.",
    ],
  },
  {
    slug: "ramadan-tarbiyah-programme",
    title: "Ramadan Tarbiyah, Quran Circles & Da'wah Day Reflections",
    date: "2026-03-26",
    dateLabel: "March 2026",
    category: "Islamic Calendar",
    readTime: "3 min read",
    author: "Ustaz Habib · Islamic Studies Coordinator",
    excerpt:
      "Throughout the blessed month, our school community runs structured Quran reading groups, Tarawih reflections, charitable drives, I'tikaf guidance, and Da'wah Day.",
    coverImage: "/images/campus/mosque-and-kids-praying.webp",
    coverAlt: "Students gathered inside the Precious Sprouts school mosque for congregational prayers",
    highlights: [
      "Daily Quran Hifz and Tajweed circles across all classes",
      "Structured Islamic etiquette (Adab) and charity outreach lessons",
      "Dedicated Mid-Term, I'tikaf & Eid break aligned with the last ten nights",
      "Concluding Da'wah Day celebrating spiritual growth and gratitude",
    ],
    body: [
      "Ramadan at Precious Sprouts Schools is a cherished season of spiritual renewal and joyful brotherhood. Long before the crescent is sighted, our Welcoming Ramadan orientation prepares every age group — from story circles for our youngest Nursery learners to deeper Tafseer and Fiqh reflections for JSS and SSS students.",
      "Inside our campus mosque, students gather daily for congregational prayers, guided Quran recitation, and lessons on empathy, patience, and charity. Our boarding community experiences the extra serenity of pre-dawn Suhoor, collective Iftar, and peaceful evening reminders.",
      "By aligning our Second Term mid-term holiday with I'tikaf and Eid al-Fitr, families enjoy meaningful worship together before returning refreshed for examinations and our signature end-of-term Da'wah Day.",
    ],
  },
  {
    slug: "lagos-blue-line-rail-excursion",
    title: "Lagos Rail / Blue Line Excursion: Adventures on Rail",
    date: "2026-02-19",
    dateLabel: "February 2026",
    category: "Excursion",
    readTime: "3 min read",
    author: "Geography & Primary Education Desk",
    excerpt:
      "Experiencing modern Lagos rail transit in motion! Students enjoyed an inspiring, closely supervised Blue Line metro journey observing urban planning, engineering, and city landscapes.",
    coverImage: "/images/campus/train-trip-2554.webp",
    coverAlt: "Precious Sprouts students seated excitedly inside the train during the Lagos Rail / Blue Line excursion",
    galleryImages: [
      {
        src: "/images/campus/train-trip-20240524.webp",
        alt: "Primary boys in sky-blue and plaid uniforms enjoying views inside the Lagos Blue Line metro train",
        caption: "Taking in Lagos skyline geography along the Blue Line rail corridor",
      },
      {
        src: "/images/campus/train-trip-20240523.webp",
        alt: "Students smiling during the Lagos Rail / Blue Line station excursion",
        caption: "Joyful discovery moments during our modern rail excursion",
      },
    ],
    highlights: [
      "Hands-on exposure to modern Lagos Rail / Blue Line transit and passenger safety",
      "Real-time observations of Lagos urban infrastructure, bridges, and skyline geography",
      "Practising public courtesy, punctuality, and Islamic travel du'as",
    ],
    body: [
      "From reciting the travel du'a together before boarding to watching Lagos's skylines, waterways, and bridges glide past wide cabin windows, our Lagos Rail / Blue Line excursion gave students a front-row seat to modern engineering and urban geography in motion.",
      "Educators turned every leg of the journey into interactive discovery — discussing how modern metro rail systems connect communities, ease traffic congestion, and support sustainable growth across Lagos State.",
      "For many younger pupils, it was their very first train ride, sparking bright conversations about becoming civil engineers, urban planners, and transport innovators in the future, in shaa Allah.",
    ],
  },
];

export const CURRENT_NOTICES: SchoolNotice[] = [
  {
    id: "admissions-2026-2027",
    title: "Admissions Open — 2026/2027 Session",
    body: "Enrolment is open for Second Term (Jan 2027) and the upcoming 2027/2028 session across Crèche, Nursery, Primary, JSS & SSS. Limited boarding spaces remain.",
    tag: "Admissions",
    icon: "calendar",
    href: "/admissions",
    ctaLabel: "Apply Online",
  },
  {
    id: "term-2-resumption",
    title: "Second Term Resumption — Jan 11, 2027",
    body: "School Resource & Account offices open Monday, Jan 4, 2027. Whole-school resumption is Monday, Jan 11, followed by the Resumption Evaluation Test / Mini RER (Recognize, Encourage, Reward) on Jan 12.",
    tag: "Calendar",
    icon: "clipboard",
    href: "/calendar",
    ctaLabel: "View Full Calendar",
  },
  {
    id: "uniform-policy",
    title: "Uniform & Modesty Policy Guide",
    body: "All students should resume in complete, neat uniforms compliant with our Islamic modesty guidelines. View or print the updated guide for Primary, Secondary, and Sports attire.",
    tag: "Parent Guide",
    icon: "shirt",
    href: "/resources/uniform-policy",
    ctaLabel: "Read Uniform Guide",
  },
  {
    id: "tuition-plans",
    title: "Strong Foundations at Accessible Fees",
    body: "Flexible termly and annual payment options are available, alongside sibling discounts of up to 10% starting from the third child. Contact our Ikotun office for your fee schedule.",
    tag: "Bursary",
    icon: "wallet",
    href: "/contact?topic=fees",
    ctaLabel: "Contact Bursary",
  },
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, limit: number = 3): NewsArticle[] {
  const current = getArticleBySlug(slug);
  const others = NEWS_ARTICLES.filter((article) => article.slug !== slug);
  if (!current) {
    return others.slice(0, limit);
  }
  const sameCategory = others.filter((a) => a.category === current.category);
  const remaining = others.filter((a) => a.category !== current.category);
  return [...sameCategory, ...remaining].slice(0, limit);
}
