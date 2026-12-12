import { FEATURED_PROJECTS, IDENTITY, SITE_META } from './content';

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
}

export const ROUTE_SEO: Record<string, RouteSeo> = {
  '/': {
    path: '/',
    title: 'Jayesh Sanjay Jadhav | Java Full Stack & AI/ML Developer, Nashik',
    description:
      'Portfolio of Jayesh Sanjay Jadhav, Java Full Stack and AI/ML developer in Nashik building Spring Boot, React, TypeScript, and Python systems.',
  },
  '/work': {
    path: '/work',
    title: 'Work & Case Studies | Jayesh Sanjay Jadhav',
    description:
      'Engineering case studies by Jayesh Sanjay Jadhav covering Spring Boot fraud detection, x402 AI agent payments, smart pilgrim maps, and ocean prototypes.',
  },
  '/work/kumbh-setu': {
    path: '/work/kumbh-setu',
    title: 'Kumbh Setu Case Study | Jayesh Sanjay Jadhav',
    description:
      'Kumbh Setu case study by Jayesh Sanjay Jadhav: three-role React and Leaflet pilgrim platform with OSRM crowd-avoiding routes and SOS alerts.',
  },
  '/work/payguard': {
    path: '/work/payguard',
    title: 'PayGuard Case Study | Jayesh Sanjay Jadhav',
    description:
      'PayGuard case study by Jayesh Sanjay Jadhav: real-time Spring Boot and React payment fraud scoring engine with Razorpay webhooks and Docker.',
  },
  '/work/autonomix': {
    path: '/work/autonomix',
    title: 'Autonomix Case Study | Jayesh Sanjay Jadhav',
    description:
      'Autonomix case study by Jayesh Sanjay Jadhav: pay-per-call AI agent marketplace using HTTP 402 micropayments on Base Sepolia and Google Gemini.',
  },
  '/work/ocean-embed': {
    path: '/work/ocean-embed',
    title: 'OCEAN-EMBED Case Study | Jayesh Sanjay Jadhav',
    description:
      'OCEAN-EMBED prototype by Jayesh Sanjay Jadhav: 3D ocean temperature visualization and ARGO float validation built for Smart India Hackathon 2026.',
  },
  '/work/lifeloop': {
    path: '/work/lifeloop',
    title: 'LifeLoop Case Study | Jayesh Sanjay Jadhav',
    description:
      'LifeLoop case study by Jayesh Sanjay Jadhav: multi-branch blood supply chain optimization with MILP routing and WebSocket telemetry at PVGCOE.',
  },
  '/achievements': {
    path: '/achievements',
    title: 'Achievements | Jayesh Sanjay Jadhav',
    description:
      'Hackathon and bootcamp milestones of Jayesh Sanjay Jadhav, including AI4SDG global Top 60, PVGCOE national finalist, and AICTE IDE Bootcamp.',
  },
  '/certificates': {
    path: '/certificates',
    title: 'Certificates | Jayesh Sanjay Jadhav',
    description:
      'Verified certifications and hackathon credentials of Jayesh Sanjay Jadhav, including Oracle AI Foundations Associate and AWS Forage simulation.',
  },
  '/about': {
    path: '/about',
    title: 'About | Jayesh Sanjay Jadhav',
    description:
      'About Jayesh Sanjay Jadhav, third-year Computer Engineering student in Nashik (CGPA 8.23) targeting SDE internships and full-stack roles in 2027.',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact | Jayesh Sanjay Jadhav',
    description:
      'Connect with Jayesh Sanjay Jadhav on GitHub and LinkedIn or download his resume for Java Full Stack and AI/ML software engineering roles in 2027.',
  },
};

export const NOT_FOUND_SEO: RouteSeo = {
  path: '/404',
  title: 'Page Not Found | Jayesh Sanjay Jadhav',
  description:
    'The requested page on the Jayesh Sanjay Jadhav developer portfolio could not be found. Browse projects, achievements, certificates, and contact links.',
};

export function getSeoForPath(pathname: string): RouteSeo {
  const normalized = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  return ROUTE_SEO[normalized] ?? NOT_FOUND_SEO;
}

export function buildHomeJsonLd(): Record<string, unknown> {
  const personId = `${SITE_META.baseUrl}/#person`;

  const featuredWorks = FEATURED_PROJECTS.map((project) => ({
    '@type': project.githubUrl ? 'SoftwareSourceCode' : 'CreativeWork',
    name: `${project.title} — ${project.subtitle}`,
    description: project.shortDescription,
    author: { '@id': personId },
    url: `${SITE_META.baseUrl}/work/${project.slug}`,
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    programmingLanguage: project.stack,
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_META.baseUrl}/#profilepage`,
        url: `${SITE_META.baseUrl}/`,
        name: 'Jayesh Sanjay Jadhav | Java Full Stack & AI/ML Developer, Nashik',
        mainEntity: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: IDENTITY.fullName,
        alternateName: IDENTITY.displayName,
        jobTitle: 'Java Full Stack & AI/ML Developer',
        email: IDENTITY.email ? `mailto:${IDENTITY.email}` : undefined,
        url: `${SITE_META.baseUrl}/`,
        image: `${SITE_META.baseUrl}${IDENTITY.photo.src}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Nashik',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: "KVN Naik SPS' Loknete Gopinathji Munde Institute of Engineering Education & Research",
        },
        knowsAbout: ['Java', 'Spring Boot', 'React', 'AI/ML'],
        sameAs: [IDENTITY.githubUrl, IDENTITY.linkedinUrl],
      },
      ...featuredWorks,
    ],
  };
}
