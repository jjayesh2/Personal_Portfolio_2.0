export const MAX_PHOTOS_PER_POST = 8;

export interface LinkedInPost {
  id: string;
  title: string;
  date: string;
  event: string;
  /** Up to 8 WebP filenames inside public/assets/posts/ (the first is the cover). */
  images: string[];
  /** Original LinkedIn post URL. Leave null if not yet confirmed. */
  postUrl: string | null;
  /** Exact user-provided caption text. Never invent or rephrase captions. */
  caption: string;
  /** Matching achievement id in src/data/content.ts */
  linkedEvent: string;
  todoNote?: string;
}

/**
 * LinkedIn Post Cards for the Achievements sliding strip.
 * Each card supports up to 8 photos (images: [slot1, slot2, ..., slot8]) inside public/assets/posts/.
 * TODO: Add up to 8 WebP screenshots per post in public/assets/posts/, paste exact captions, and fill [CONFIRM post URLs].
 */
export const LINKEDIN_POSTS: LinkedInPost[] = [
  {
    id: 'post-ai4sdg-2026',
    title: 'AI4SDG Global Hackathon Grand Finale',
    date: '12 Sept 2026',
    event: 'AI4SDG "INNOVATE 4 IMPACT" Global Hackathon 2026',
    // Up to 8 WebP files in public/assets/posts/ (e.g. 'ai4sdg-1.webp', ..., 'ai4sdg-8.webp')
    images: [
      'AI4SDG-1.jpg',
    ],
    // TODO: [CONFIRM LinkedIn post URL for AI4SDG]
    postUrl: 'https://lnkd.in/p/gA9WY9Vs',
    // TODO: Paste exact LinkedIn caption when available
    caption: '',
    linkedEvent: 'ai4sdg-2026',
    todoNote: 'TODO: Add up to 8 WebP photos in public/assets/posts/',
  },
  {
    id: 'post-pvgcoe-2026',
    title: 'Hack-A-Night 2026 — PVGCOE Nashik (LifeLoop)',
    date: '9–10 Oct 2026',
    event: 'Hack-A-Night 2026 — PVGCOE Nashik National Hackathon',
    images: [
      'hack-a-night-2-booth.webp',
      'hack-a-night-1-team.webp',
      'hack-a-night-3-mentoring.webp',
      'hack-a-night-4-badges.webp',
      'hack-a-night-5-bonfire.webp',
      'hack-a-night-6-lifeloop.webp',
      'hack-a-night-7-cert.webp',
    ],
    postUrl: 'https://lnkd.in/p/ggbJBPn9',
    caption: '',
    linkedEvent: 'PVGCOE-2026',
  },
  {
    id: 'post-dyp-kurukshetra-2026',
    title: 'Kurukshetra National Hackathon — DYP Pune',
    date: '2026',
    event: 'Kurukshetra — National Level Hackathon (D. Y. Patil, Pune)',
    // Up to 8 WebP files in public/assets/posts/ (e.g. 'dyp-1.webp', ..., 'dyp-8.webp')
    images: [
      'KURUKSHETRA-1.jpg',
      'KURUKSHETRA-2.jpg',
      'KURUKSHETRA-3.jpg',
      'KURUKSHETRA-7.jpg',
      'KURUKSHETRA-4.jpg',
      'KURUKSHETRA-5.jpg',
      'KURUKSHETRA-6.jpg',
    ],
    // TODO: [CONFIRM LinkedIn post URL for DYP Kurukshetra]
    postUrl: 'https://lnkd.in/p/gAwXW-Ys',
    // TODO: Paste exact LinkedIn caption when available
    caption: '',
    linkedEvent: 'dyp-kurukshetra-2026',
    todoNote: 'TODO: Add up to 8 WebP photos in public/assets/posts/',
  },
  {
    id: 'post-met-2026',
    title: 'MET Bhujbal Knowledge City 24-Hour Hackathon',
    date: '17–18 Sept 2026',
    event: 'MET Bhujbal Knowledge City, Nashik',
    // Up to 8 WebP files in public/assets/posts/ (e.g. 'met-1.webp', ..., 'met-8.webp')
    images: [
      'MET-1.webp',
      'MET-2.webp',
      'MET-3.webp',
      'MET-4.webp',
      'MET-5.webp',
      'MET-6.webp',
      'MET-7.webp',
    ],
    postUrl: 'https://lnkd.in/p/gXXx2V46',
    // TODO: Paste exact LinkedIn caption when available
    caption: '',
    linkedEvent: 'met-2026',
    todoNote: 'TODO: Add up to 8 WebP photos in public/assets/posts/',
  },
  {
    id: 'post-ide-bootcamp-2026',
    title: 'IDE Bootcamp Edition 3 — Team Crimex AI',
    date: '10 Apr 2026',
    event: 'IDE Bootcamp (Edition 3)',
    images: [
      'ide-bootcamp-5-campus.jpg',
      'ide-bootcamp-1-valedictory.webp',
      'ide-bootcamp-2-certificate.webp',
      'ide-bootcamp-3-memento.webp',
      'ide-bootcamp-4-campus.webp',
    ],
    postUrl: 'https://lnkd.in/p/gAK-8izM',
    caption:
      "🎓 Day 5 at IDE Bootcamp — Edition 3, Phase 1 | April 10, 2026\n\nAnd just like that — five days that changed everything. 🙌 Day 5 was the grand finale of the 3rd Edition of the Innovation, Design & Entrepreneurship (IDE) Bootcamp — and what a day it was. From mastering our pitch to walking away with certifications and memories that will last a lifetime, today was the perfect culmination of an extraordinary journey. 🚀\n\n🏆 Valedictory Session — Certifications & Mementos\nThe bootcamp concluded with a beautiful Valedictory Session — a moment of pride, reflection, and gratitude.\n🎓 We received our official Certifications from All India Council for Technical Education (AICTE), MoE Innovation Cell, Wadhwani Foundation, and SBI Foundation\n🏅 We were honoured with Mementos in recognition of our participation and effort\n🤝 We built connections with fellow innovators, mentors, and industry experts that will last well beyond these five days\n\n🙏 A Note of Gratitude\nThis bootcamp has been one of the most defining experiences of our journey as student entrepreneurs. We are deeply grateful to:\n🙌 All India Council for Technical Education (AICTE) & MoE Innovation Cell (MoE-MIC) — for creating this national platform for student innovation\n🌟 Wadhwani Foundation — for world-class mentorship, sessions, and expert guidance\n🏦 SBI Foundation — for supporting and enabling this initiative\n🏛️ MVPS's KBT College of Engineering, Nashik — our host institute, for the warmth and excellent organisation\n🏫 KVN Naik SPS' Loknete Gopinathji Munde Institute of Engineering Education & Research, Nashik",
    linkedEvent: 'ide-bootcamp-2026',
    // todoNote: 'TODO: Add up to 8 WebP photos in public/assets/posts/',
  },
];
