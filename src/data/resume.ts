/**
 * Single source of truth for all resume-style content on the site.
 *
 * Reconciled from Resume_Pranav_Gillella-FINAL.docx, Resume_Pranav_Gillella.docx,
 * and Resume_Pranav_Gillella_MASTER.pdf per the rules in PROMPT.md, then
 * brought up to the revised master of 12 Oct 2026 (second revision).
 * The reasoning for every conflict is in reference/content-conflicts.md.
 *
 * Nothing in this file is invented. If a fact is not in one of those
 * documents or in Pranav's own answers, it is not here.
 */

export interface Link {
  readonly label: string;
  readonly href: string;
}

/** Which project's colour a thing carries. */
export type Tone = 'protestly' | 'earlydmv' | 'backtester' | 'infra';

export interface SubRole {
  readonly tone?: Tone;
  readonly name: string;
  readonly href?: string;
  readonly summary: string;
  readonly bullets: readonly string[];
}

export interface Job {
  /** One colour, or several split across the bar. None for everything else. */
  readonly tones?: readonly Tone[];
  readonly org: string;
  readonly role: string;
  readonly dates: string;
  /** Omitted for projects, which have a stack in `org` and no place of work. */
  readonly location?: string;
  /** The record in one line, for the timeline on /experience. */
  readonly short: string;
  readonly summary?: string;
  readonly bullets: readonly string[];
  readonly subRoles?: readonly SubRole[];
}

/** A number set large, and the few words that make it mean something. */
export interface Stat {
  readonly tone?: Tone;
  readonly value: string;
  readonly label: string;
}

export interface Education {
  readonly school: string;
  readonly credential: string;
  readonly dates: string;
  readonly location: string;
  /** Out of 4.00. */
  readonly gpa: string;
  readonly gpaLabel: string;
  readonly bullets: readonly string[];
}

export interface Award {
  readonly name: string;
  readonly issuer?: string;
  readonly date: string;
}

/** Items the résumé rates at the same self-assessed level. */
export interface SkillTier {
  readonly level: 'advanced' | 'intermediate' | 'beginner';
  readonly items: readonly string[];
}

export interface SkillGroup {
  readonly name: string;
  readonly tiers: readonly SkillTier[];
}

/* -------------------------------------------------------------------------- */

export const profile = {
  name: 'Pranav Gillella',
  /**
   * The masthead's second line. Short enough to sit beside the name at
   * display size, and the same claim BaseHead already makes in JSON-LD.
   */
  title: 'Founder, Quant Labs LLC',
  /**
   * Business first, at Pranav's request (13 Dec 2026). "Studying", not "majoring in": both résumés
   * of 12 Oct 2026 list Finance and Data Science as intended, not declared.
   */
  oneLiner:
    'Founder of Quant Labs LLC. Running Protestly and EarlyDMV while studying finance + data science at UIUC.',
  location: 'Carrollton, TX',
  email: 'prg6@illinois.edu',
  altEmail: 'pranav.gillella1@gmail.com',
  github: 'https://github.com/pranavg237',
  handshake: 'https://app.joinhandshake.com/profiles/rat3uj',
} as const;

/** Footer and home-page links, in order. */
export const links: readonly Link[] = [
  { label: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', href: profile.github },
  { label: 'Handshake', href: profile.handshake },
  { label: 'Résumé (PDF)', href: '/resume.pdf' },
];

/** Home page figures. Each one also appears, with its context, in a record below. */
export const headline: readonly Stat[] = [
  {
    value: '$32K',
    label: 'cut from property tax bills for 30 homeowners',
    tone: 'protestly',
  },
  {
    value: '2 weeks',
    label: 'cut from the wait for a DPS appointment, on average',
    tone: 'earlydmv',
  },
  { value: '$9K', label: 'Quant Labs revenue in its first 3 months' },
  { value: '4.00', label: 'current GPA at UIUC' },
];

/* -------------------------------------------------------------------------- */

export const experience: readonly Job[] = [
  {
    org: 'Quant Labs LLC',
    tones: ['protestly', 'earlydmv'],
    short: 'Two products, built and run alone. $9K in the first 3 months.',
    role: 'Founder & CEO',
    dates: 'Jun 2026 – Present',
    location: 'Carrollton, TX',
    summary:
      'A two-product software company I run alone, across product, infrastructure, payments, legal and go-to-market. $9K in revenue over the first 3 months.',
    bullets: [
      'Drafted the Terms of Service, Privacy Policy and Refund Policy for both products, without outside counsel.',
      'Handle all customer acquisition, billing and support across both product lines.',
      'Self-host both sites on personal Linux hardware behind a Cloudflare Tunnel, at $0 hosting cost.',
    ],
    subRoles: [
      {
        name: 'EarlyDMV',
        tone: 'earlydmv',
        href: 'https://earlydmv.com',
        summary:
          'A paid service that finds and secures earlier Texas DPS driver license appointments. I founded it and am its full-stack developer.',
        bullets: [
          'Cut appointment waits by 2 weeks on average across 10 customers in the first 2 months.',
          'Built the full stack solo in Django and HTMX, with Stripe checkout, Apple Pay and transactional email.',
          'Set up CI/CD on self-hosted GitHub Actions runners, and fixed live failures — nginx 405s blocking Stripe webhooks, Apple Pay domain verification.',
          'Rearchitected and rebranded it from an earlier SlotFinder build split across three repositories.',
          'Shipped an animated demo on GitHub Pages and ran go-to-market through TikTok, Instagram, Facebook and print flyers.',
        ],
      },
      {
        name: 'Protestly',
        tone: 'protestly',
        href: 'https://theqntlabs.com',
        summary:
          'Automated property tax protests for Denton County homeowners, on a no-win, no-fee 25% contingency with zero upfront cost. I founded it and am its property tax consultant.',
        bullets: [
          'Represented 30 homeowners in Appraisal Review Board video hearings, cutting their tax bills by $32K and generating $8K in fees.',
          'Retained all 30 clients for a second protest cycle — a 100% commitment rate after the first full season.',
          'Engineered 4 Claude AI agent skills: DCAD data pulls, 6-page evidence packets, eFile submission, counter-offer evaluation and hearing prep.',
          'Designed a client portal — 3-step intake, status dashboard, admin panel — over a DCAD ingest pipeline with cap-aware savings math and automated invoicing.',
          'Filed protests on comparable sales, equity and market trend evidence under Texas Tax Code 41.41, 41.43 and 23.01.',
          'Pursuing a Texas real estate license and a TDLR property tax consultant license, while expanding into the Collin, Tarrant and Dallas appraisal districts.',
        ],
      },
    ],
  },
  {
    org: 'Snow City Cafe',
    short: 'Customer service, food prep and cash handling in a high-volume cafe.',
    role: 'Cafe Associate',
    dates: 'Feb 2026 – Aug 2026',
    location: 'Carrollton, TX',
    bullets: [
      'Customer service, food prep and cash handling in a high-volume cafe.',
      'Held order accuracy and service speed through peak hours on a rotating shift team.',
    ],
  },
  {
    org: 'Intellichoice Tutoring',
    short: 'Recruited 15+ peer tutors to serve 200 elementary students.',
    role: 'Co-President',
    dates: 'Aug 2025 – May 2026',
    location: 'Carrollton, TX',
    bullets: [
      'Recruited 15+ peer tutors through social media and club partnerships to serve 200 elementary students.',
      'Ran 3-hour Saturday sessions at a local elementary school, Pre-Algebra through Calculus and Physics.',
      'Handled scheduling and logistics for a community math and science program serving underserved students.',
    ],
  },
  {
    org: 'Self-Employed',
    short: 'Tutored 5 AP Calculus students. All 5 scored a 4 or higher.',
    role: 'Private Tutor',
    dates: 'Dec 2024 – May 2026',
    location: 'Remote',
    bullets: [
      'Tutored 5 AP Calculus AB and BC students nationwide, 2 hours weekly across two academic years.',
      'All 5 scored a 4 or higher on the AP exam, with course averages above 85%.',
    ],
  },
];

/* -------------------------------------------------------------------------- */

/**
 * Self-directed work, kept out of `experience` on purpose: none of it is
 * employment, and the résumé PDF draws the same line. `org` carries the stack
 * rather than an employer, and there is no location.
 */
export const projects: readonly Job[] = [
  {
    org: 'Linux, nginx, Cloudflare Tunnel',
    tones: ['infra'],
    short: 'Both business sites on my own hardware, at $0 hosting cost.',
    role: 'Self-Hosted Web Infrastructure',
    dates: 'Jun 2026 – Present',
    bullets: [
      'Operate both production business sites off local Linux hardware behind a Cloudflare Tunnel, at $0 hosting cost.',
      'Configured nginx reverse proxying, TLS termination, launchd service supervision and GitHub Actions self-hosted runners for deploys.',
    ],
  },
  {
    org: 'Python, Alpaca Markets API',
    tones: ['backtester'],
    short: 'A backtester with the metrics written from scratch.',
    role: 'MA Crossover Backtesting Engine',
    dates: 'Mar 2026 – Present',
    bullets: [
      'Built a moving average crossover backtesting engine in Python: signal generation, position sizing, transaction costs and equity curve simulation.',
      'Wrote the metrics from scratch — Sharpe, maximum drawdown, win rate — instead of using a backtesting library.',
      'Ran it on a $100K paper portfolio through the Alpaca Markets API. Paper trading, not live capital.',
      'Applied walk-forward optimization across short and long SMA windows to remove look-ahead bias.',
      'Extending it to a Fama-French factor model, alongside Joshi’s quant finance interview guide.',
    ],
  },
];

/* -------------------------------------------------------------------------- */

export const leadership: readonly Job[] = [
  {
    org: 'Financial Engineering Club, University of Illinois',
    short: 'Weekly sessions on derivatives pricing and trading strategy.',
    role: 'Member',
    dates: 'Aug 2026 – Present',
    location: 'Champaign, IL',
    bullets: [
      'Attend weekly sessions on derivatives pricing, market microstructure and quantitative trading strategy.',
      'Work with peers on Python-based research and trading projects outside of coursework.',
    ],
  },
  {
    org: 'Illini Venture Capital Association, University of Illinois',
    short: '8-week venture capital bootcamp. Placed 2nd of 10 teams in its Shark Tank pitch competition.',
    role: 'Analyst',
    dates: 'Sep 2026 – Present',
    location: 'Champaign, IL',
    bullets: [
      'Selected through a competitive application to join the student venture capital organization at the University of Illinois.',
      'Complete an 8-week venture capital bootcamp on the investment process, alongside live projects with partner venture firms.',
      'Placed 2nd of 10 teams in the bootcamp’s Shark Tank competition, pitching Fragment AI’s pre-Series A raise to judges role-playing partners at top venture firms.',
      'Built the financial model and valuation, designed the full pitch deck with AI tools, and fielded 4 of the 12 minutes of investor Q&A.',
    ],
  },
  {
    org: 'SIG-ICPC (Illinois Programming League), University of Illinois',
    short: 'Preparing for the ICPC regional, and working on the online judge.',
    role: 'Member, Project Team',
    dates: 'Aug 2026 – Present',
    location: 'Champaign, IL',
    bullets: [
      'Preparing for the ICPC regional competition as an active member of the University of Illinois competitive programming group.',
      'On the online judge project team, working on rate limiting for the judge.',
    ],
  },
  {
    org: 'Gies Ambassadors, Gies College of Business',
    short: 'Campus tours and student panels for prospective students.',
    role: 'Ambassador',
    dates: 'Aug 2026 – Present',
    location: 'Champaign, IL',
    bullets: [
      'Promote Gies to prospective and admitted students and families through campus tours and student panels.',
      'Support recruitment and branding through video features, photo shoots and admitted student events.',
    ],
  },
  {
    org: 'Hebron High School Band',
    short: 'Led a squad in a 200+ member ensemble. 1st at UIL State in 2024.',
    role: 'Squad Leader',
    dates: 'Aug 2022 – May 2026',
    location: 'Carrollton, TX',
    bullets: [
      'Led a squad in a 200+ member ensemble, as liaison between the directors and members.',
      'Earned consecutive Superior ratings at UIL Solo and Ensemble competition.',
      'With the ensemble: 3rd at BOA Grand Nationals (2023), 1st at UIL State (2024), 1st at BOA Super Regionals (2025).',
    ],
  },
];

/* -------------------------------------------------------------------------- */

export const education: readonly Education[] = [
  {
    school: 'University of Illinois Urbana-Champaign',
    credential: 'B.S., Finance + Data Science (intended), Gies College of Business',
    dates: 'Aug 2026 – May 2030',
    location: 'Champaign, IL',
    gpa: '4.00',
    gpaLabel: 'current GPA',
    bullets: [
      'Fall 2026: Microeconomics, Public Speaking, CS 124, Business 101, and Freshman Academy (FIN 199).',
      'Spring 2027: Corporate Finance (FIN 221), Data Science Discovery (STAT 107), Finance Academy, Introduction to Operations and Supply Chain Management, and Writing and Research.',
      'Planned coursework: Linear Algebra for Data Science (MATH 227) and Accounting (ACCY 201).',
    ],
  },
  {
    school: 'Hebron High School',
    credential: 'High School Diploma',
    dates: 'Aug 2022 – May 2026',
    location: 'Carrollton, TX',
    gpa: '3.95',
    gpaLabel: 'GPA',
    bullets: [
      'National Merit Commended Scholar. AP Scholar with Distinction, with 5s in Calculus AB, Calculus BC and Computer Science A.',
    ],
  },
];

/* -------------------------------------------------------------------------- */

export const awards: readonly Award[] = [
  { name: '2nd Place of 10 Teams, IVCA Shark Tank Pitch Competition', date: 'Dec 2026' },
  {
    name: 'TMEA All-State Band',
    issuer: 'Texas Music Educators Association',
    date: 'Feb 2026',
  },
  { name: 'All-Area Clarinet', issuer: 'TMEA Region', date: '2024 – 2026' },
  { name: 'National Merit Commended Scholar', date: 'Sep 2025' },
  {
    name: 'AP Scholar with Distinction',
    issuer: '5s in Calculus AB, Calculus BC and Computer Science A',
    date: 'Jul 2025',
  },
  { name: 'National Finalist, InvestWrite', date: 'May 2023' },
  { name: 'Grand Champion, Stock Market Game', date: 'May 2023' },
];

/* -------------------------------------------------------------------------- */

/** Levels are Pranav's own, verbatim from the 10 Sep 2026 master. */
export const skills: readonly SkillGroup[] = [
  {
    name: 'Languages',
    tiers: [
      { level: 'advanced', items: ['Python', 'numpy', 'pandas', 'matplotlib'] },
      { level: 'intermediate', items: ['Java'] },
    ],
  },
  {
    name: 'Frameworks',
    tiers: [
      {
        level: 'beginner',
        items: ['Django', 'HTMX', 'React', 'Next.js', 'Playwright'],
      },
    ],
  },
  {
    name: 'Infrastructure',
    tiers: [
      {
        level: 'beginner',
        items: [
          'Linux (self-hosted)',
          'nginx',
          'Cloudflare Tunnel',
          'launchd',
          'GitHub Actions (self-hosted runners)',
          'Git/GitHub',
        ],
      },
    ],
  },
  {
    name: 'Tools & APIs',
    tiers: [
      { level: 'intermediate', items: ['Stripe (incl. Apple Pay)'] },
      {
        level: 'beginner',
        items: ['Alpaca Markets API', 'Claude API', 'Claude Code', 'Chrome MCP'],
      },
    ],
  },
  {
    name: 'Finance & Quant',
    tiers: [
      {
        level: 'intermediate',
        items: ['Texas property tax law (Tax Code 41.41, 41.43, 23.01)'],
      },
      {
        level: 'beginner',
        items: [
          'Equity valuation',
          'Options pricing',
          'Strategy backtesting',
          'Factor models (Fama-French)',
        ],
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */

/** Short list for /about. Pranav edits this one. */
export const outsideOfWork: readonly string[] = [
  'Clarinet, All-State Band 2026',
  'Drum corps and marching arts',
  'Gym and natural bodybuilding',
  'Timberwolves and Vikings',
  'Apple hardware',
  'Running local AI models',
  'Math problems for their own sake',
];

/** Shown on /resume next to the PDF link. Update when public/resume.pdf changes. */
export const resumeUpdated = '2026-12-13';
