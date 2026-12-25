/**
 * The one file to edit when customizing this portfolio.
 *
 * Everything here is identity: who the site is about and where to find them.
 * Page content (roles, projects, skills, education) lives in `src/data/`.
 */

export const portfolio = {
  /** Shown in the hero, page titles and social cards. */
  name: "Madhav Semwal",
  /** One line under the name. Keep it short - it is also the meta description. */
  tagline: "Software engineer building scalable backend systems, APIs, and developer tools.",
  /** Longer form, used for Open Graph and the social hover cards. */
  description:
    "Backend-focused Software Engineer building scalable systems, secure authentication services, and developer tools across Go, Node.js, TypeScript, and C++.",
  location: "Pune, India",
  /** IANA zone for the live clock in the banner. */
  timeZone: "Asia/Kolkata",
  /** UTC offset label shown on the social hover cards. */
  utcOffset: "UTC +05:30",

  /** Canonical origin. NEXT_PUBLIC_SITE_URL overrides this at build time. */
  url: "https://madhav.madhavsemwal9.workers.dev",

  /**
   * Usernames only, never full URLs - the code builds the links and fetches
   * live GitHub data from this handle. Leave a value empty to hide that profile.
   */
  handles: {
    github: "madhav9757",
    linkedin: "madhav9757",
    x: "madhav9757",
  },

  /** This site's own source, linked in the footer. Set to "" to hide the link. */
  repo: "https://github.com/madhav9757/Madhav",

  email: "madhavsemwal9@gmail.com",
  /** Path under /public. Swap the file and this string together. */
  resume: "/Madhav_Semwal_Resume.pdf",
  /** Optional "Book an intro call" button. Set to "" to hide it. */
  bookingLink: "",

  /**
   * Search Console verification. Paste the `content` value from Google's
   * "HTML tag" method here - just the token, not the whole <meta> tag. Left
   * empty, no verification tag is emitted.
   */
  googleSiteVerification: "",

  /**
   * Profile blurbs for the hover cards. GitHub's is replaced by the live bio
   * when the API answers; the other two are always read from here because
   * X and LinkedIn block unauthenticated requests.
   */
  bios: {
    github: "Building apps, fixing bugs, causing new bugs. Repeat.",
    x: "Software Engineer | Backend & API Development | Go, Node.js, TypeScript",
    linkedin: "SDE Intern @ Sequoia Automation and Controls | Backend & API Engineering | B.E. Computer Engineering @ SPPU",
  },

  /**
   * X and LinkedIn give no public follower count, so there is nothing to fetch.
   * Put real numbers here to show them, or leave null to show no stat row.
   */
  followers: {
    x: null as string | null,
    linkedin: null as string | null,
  },
} as const;

export type PortfolioConfig = typeof portfolio;
