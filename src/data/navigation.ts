export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export const PRIMARY_NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Student Life", href: "/student-life" },
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/news" },
  { label: "Calendar", href: "/calendar" },
  { label: "Contact", href: "/contact" },
];

export const SECONDARY_NAV_LINKS: NavItem[] = [
  {
    label: "Faculty & Staff",
    href: "/faculty",
    description: "Meet our Head of School, Principal, and dedicated educators",
  },
  {
    label: "Admissions",
    href: "/admissions",
    description: "Steps to enrol, boarding overview, and online enquiry form",
  },
  {
    label: "Careers",
    href: "/careers",
    description: "Join the Precious Sprouts teaching and pastoral family",
  },
];

export const NAV_CTA: NavItem = {
  label: "Apply Now",
  href: "/admissions",
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Explore",
    links: [
      { label: "About Our School", href: "/about" },
      { label: "Academic Wings", href: "/academics" },
      { label: "Student Life & Boarding", href: "/student-life" },
      { label: "Faculty & Staff", href: "/faculty" },
      { label: "Photo Gallery", href: "/gallery" },
      { label: "News & Events", href: "/news" },
    ],
  },
  {
    title: "Parents & Admissions",
    links: [
      { label: "Apply for Admission", href: "/admissions" },
      { label: "2026/2027 Calendar", href: "/calendar" },
      { label: "School Prospectus", href: "/resources/prospectus" },
      { label: "Uniform Policy Guide", href: "/resources/uniform-policy" },
      { label: "Printable Application Form", href: "/resources/application-form" },
      { label: "Careers at Precious Sprouts", href: "/careers" },
    ],
  },
  {
    title: "Policies & Info",
    links: [
      { label: "Contact & Campus Map", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms-of-use" },
      { label: "Sitemap", href: "/sitemap" },
    ],
  },
];

export const LEGAL_FOOTER_LINKS: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Sitemap", href: "/sitemap" },
];

export interface ParentQuickLink {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  icon: "calendar" | "shirt" | "wallet" | "megaphone" | "file-text" | "message-circle";
}

export const PARENT_QUICK_LINKS: ParentQuickLink[] = [
  {
    id: "calendar",
    title: "Term Dates & Calendar",
    subtitle: "View 2026/2027 schedule",
    href: "/calendar",
    icon: "calendar",
  },
  {
    id: "uniform",
    title: "School Uniform Guide",
    subtitle: "Read & print uniform policy",
    href: "/resources/uniform-policy",
    icon: "shirt",
  },
  {
    id: "fees",
    title: "Tuition & Fee Overview",
    subtitle: "Sibling discounts & plans",
    href: "/admissions#tuition-overview",
    icon: "wallet",
  },
  {
    id: "news",
    title: "News & Announcements",
    subtitle: "Latest school happenings",
    href: "/news",
    icon: "megaphone",
  },
  {
    id: "prospectus",
    title: "School Prospectus",
    subtitle: "Download or print guide",
    href: "/resources/prospectus",
    icon: "file-text",
  },
  {
    id: "whatsapp",
    title: "WhatsApp Support",
    subtitle: "Chat with admissions desk",
    href: "https://wa.me/2348060089905",
    external: true,
    icon: "message-circle",
  },
];

export interface SitemapGroup {
  category: string;
  links: NavItem[];
}

export const SITEMAP_GROUPS: SitemapGroup[] = [
  {
    category: "Core Pages",
    links: [
      { label: "Home", href: "/", description: "Overview, heritage, academic journey, safeguarding, and parent voices" },
      { label: "About Us", href: "/about", description: "School story, LEAMSP accreditation, vision, mission, core values, and safeguarding" },
      { label: "Academics", href: "/academics", description: "Crèche to SSS wings, inclusive support, pathway finder, and boarding" },
      { label: "Student Life", href: "/student-life", description: "11 clubs, 4 school houses (Abu Bakr, Umar, Uthman & Ali), boarding schedule, and traditions" },
      { label: "Faculty & Staff", href: "/faculty", description: "Leadership team and teaching staff directory" },
      { label: "Photo Gallery", href: "/gallery", description: "Filterable visual tour of campus life, trips, and sports" },
    ],
  },
  {
    category: "Admissions & Updates",
    links: [
      { label: "Admissions Portal", href: "/admissions", description: "5-step enrolment guide, requirements, and online application" },
      { label: "News & Stories", href: "/news", description: "School achievements, excursions, and current announcements" },
      { label: "Academic Calendar", href: "/calendar", description: "2026/2027 term dates, Islamic observances, and .ics export" },
      { label: "Careers", href: "/careers", description: "Open educator roles and application form" },
      { label: "Contact Us", href: "/contact", description: "Ikotun campus address, hours, enquiry form, and map" },
    ],
  },
  {
    category: "Parent Resources & Legal",
    links: [
      { label: "School Prospectus", href: "/resources/prospectus", description: "Printable school overview for prospective families" },
      { label: "Uniform Policy Guide", href: "/resources/uniform-policy", description: "Official primary, secondary, sports, and Friday dress code" },
      { label: "Printable Application Form", href: "/resources/application-form", description: "Offline paper form ready to print and submit" },
      { label: "Privacy Policy", href: "/privacy-policy", description: "How we protect parent and student enquiry data" },
      { label: "Terms of Use", href: "/terms-of-use", description: "Website usage terms and school communication policy" },
    ],
  },
];
