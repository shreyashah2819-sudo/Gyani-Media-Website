export const services: Array<{
  slug: string;
  title: string;
  tagline: string;
  accent: "primary" | "brand-blue" | "brand-orange";
  featured?: boolean;
  badge?: string;
  items: string[];
}> = [
  {
    slug: "gujarat-bulk-campaigns",
    title: "Gujarat's Bulk Campaigns",
    tagline: "Dominate every city across Gujarat at massive scale.",
    accent: "primary",
    featured: true,
    badge: "Flagship · Gujarat",
    items: [
      "250+ Gujarati Pages & City-Based Pages",
      "Verified Gujarat Influencers Network",
      "Creative Ideas for Ground Activities",
      "Hyper-Local Brand Promotions Across Gujarat",
    ],
  },
  {
    slug: "india-bulk-campaigns",
    title: "India's Bulk Campaigns",
    tagline: "Go viral nationwide with our 500M+ social media network.",
    accent: "brand-orange",
    featured: true,
    badge: "Flagship · Pan-India",
    items: [
      "25K+ Instagram Pages Network",
      "500+ Million Social Media Network",
      "News, Facts, Bollywood & Meme Pages",
      "Pan-India Mass Awareness & Launch Campaigns",
    ],
  },
  {
    slug: "marketing-reel-creation",
    title: "Marketing Reel Creation",
    tagline: "Complete product or brand reel creation with professional model & voiceover.",
    accent: "brand-blue",
    items: [
      "1 Professionally Edited Marketing Reel",
      "Professional Model & Brand Presentation",
      "Creative Script Writing + Professional Voiceover",
      "Professional Shoot with Premium Editing",
      "Shot on Latest iPhone + Fast Delivery",
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Performance-first growth engines.",
    accent: "brand-blue",
    items: [
      "Social Media Marketing",
      "Instagram Marketing",
      "Meta Ads",
      "Facebook Ads",
      "Google Ads",
      "Performance Marketing",
      "Lead Generation",
      "Brand Awareness Campaigns",
    ],
  },
  {
    slug: "content-creation",
    title: "Content Studio",
    tagline: "Reels, product films, and campaign-ready stories.",
    accent: "primary",
    items: [
      "Professional Reel Shoots",
      "Product Shoots",
      "Commercial Shoots",
      "Video Editing",
      "Script Writing",
      "Voice-over Services",
      "Content Strategy",
      "Social Media Posting",
    ],
  },
  {
    slug: "traditional-advertising",
    title: "Traditional Media",
    tagline: "Own the streets of Ahmedabad — and beyond.",
    accent: "brand-orange",
    items: [
      "Hoardings",
      "Rickshaw Advertising",
      "Posters",
      "Outdoor Advertising",
      "Local Brand Promotions",
      "Print Campaigns",
    ],
  },
];

export const stats = [
  { value: "750K+", label: "IG Community", color: "text-primary" },
  { value: "500+", label: "Campaigns Done", color: "text-brand-blue" },
  { value: "200+", label: "Brands Served", color: "text-brand-orange" },
  { value: "4+ Yrs", label: "Since 2022", color: "text-white" },
];

export const testimonials: Array<{ quote: string; name: string; role: string }> = [];

export const portfolio: Array<{
  title: string;
  tag: string;
  category: string;
  image: string;
}> = [];

export const clients: string[] = [];

export const process = [
  {
    step: "01",
    title: "Discovery",
    body: "We dig into your brand, market, and audience. No fluff, no cookie-cutter decks.",
  },
  {
    step: "02",
    title: "Strategy",
    body: "A single roadmap across paid, content, and OOH — engineered for measurable outcomes.",
  },
  {
    step: "03",
    title: "Production",
    body: "In-house studio, editors, media buyers, and outdoor partners execute in parallel.",
  },
  {
    step: "04",
    title: "Scale",
    body: "We double down on what works, kill what doesn't, and report every rupee spent.",
  },
];