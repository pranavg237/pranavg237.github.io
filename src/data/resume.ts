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
    'I started Quant Labs LLC. I run Protestly and EarlyDMV while I study finance and data science at UIUC.',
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
    label: 'saved on property taxes for 30 homeowners',
    tone: 'protestly',
  },
  {
    value: '2 weeks',
    label: 'off the wait for a DPS appointment, on average',
    tone: 'earlydmv',
  },
  { value: '$9K', label: 'made by Quant Labs in its first 3 months' },
  { value: '4.00', label: 'my GPA at UIUC right now' },
];

/* -------------------------------------------------------------------------- */

export const experience: readonly Job[] = [
  {
    org: 'Quant Labs LLC',
    tones: ['protestly', 'earlydmv'],
    short: 'I built both products and run them myself. $9K in the first 3 months.',
    role: 'Founder & CEO',
    dates: 'Jun 2026 – Present',
    location: 'Carrollton, TX',
    summary:
      'My company. It has two products, and I do all of it myself: the code, the servers, payments, legal and marketing. It made $9K in the first 3 months.',
    bullets: [
      'Wrote the Terms of Service, Privacy Policy and Refund Policy for both products myself.',
      'Find the customers, send the bills and handle support for both.',
      'Host both sites on my own Linux hardware behind a Cloudflare Tunnel, so hosting costs $0.',
    ],
    subRoles: [
      {
        name: 'EarlyDMV',
        tone: 'earlydmv',
        href: 'https://earlydmv.com',
        summary:
          'A paid service that gets people an earlier Texas DPS driver license appointment. I started it and wrote all of the code.',
        bullets: [
          'Got 10 customers in the first 2 months an appointment 2 weeks sooner on average.',
          'Built it alone in Django and HTMX, with Stripe checkout, Apple Pay and automatic emails.',
          'Set up automatic deploys with GitHub Actions on my own runners. Fixed problems on the live site, like nginx blocking Stripe webhooks with 405 errors and Apple Pay not verifying the domain.',
          'Rebuilt and renamed it from my first version, SlotFinder, which was split across three repositories.',
          'Made an animated demo and promoted it on TikTok, Instagram, Facebook and printed flyers.',
        ],
      },
      {
        name: 'Protestly',
        tone: 'protestly',
        href: 'https://theqntlabs.com',
        summary:
          'Property tax protests for homeowners in Denton County. There is nothing to pay upfront. I take 25% of what I save them, and if I save them nothing they pay nothing.',
        bullets: [
          'Represented 30 homeowners in Appraisal Review Board video hearings. They saved $32K on their tax bills and I earned $8K in fees.',
          'All 30 committed to a second year after the first full season.',
          'Built 4 Claude skills that pull the appraisal data, put together the 6-page evidence packet, file the protest online, check counter-offers and prep me for hearings.',
          'Designed a client portal with a 3-step sign-up, a status dashboard, an admin panel and automatic invoices. The savings math accounts for the homestead cap.',
          'Filed protests using comparable sales, equity and market trends under Texas Tax Code 41.41, 41.43 and 23.01.',
          'Working on my Texas real estate license and TDLR property tax consultant license, and expanding to Collin, Tarrant and Dallas counties.',
        ],
      },
    ],
  },
  {
    org: 'Snow City Cafe',
    short: 'Took orders, made food and handled the register at a busy cafe.',
    role: 'Cafe Associate',
    dates: 'Feb 2026 – Aug 2026',
    location: 'Carrollton, TX',
    bullets: [
      'Took orders, made food and handled the register at a busy cafe.',
      'Kept orders fast and correct during the rush, with a different crew each shift.',
    ],
  },
  {
    org: 'Intellichoice Tutoring',
    short: 'Recruited 15+ student tutors to teach 200 elementary students.',
    role: 'Co-President',
    dates: 'Aug 2025 – May 2026',
    location: 'Carrollton, TX',
    bullets: [
      'Recruited 15+ student tutors through social media and other clubs. Together we taught 200 elementary students.',
      'Ran 3-hour sessions every Saturday at a local elementary school, covering Pre-Algebra through Calculus and Physics.',
      'Took care of scheduling and logistics for the program, which brings math and science help to underserved students.',
    ],
  },
  {
    org: 'Self-Employed',
    short: 'Tutored 5 AP Calculus students. All 5 got a 4 or higher.',
    role: 'Private Tutor',
    dates: 'Dec 2024 – May 2026',
    location: 'Remote',
    bullets: [
      'Tutored 5 AP Calculus AB and BC students around the country, 2 hours a week over two school years.',
      'All 5 got a 4 or higher on the AP exam and kept their class averages above 85%.',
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
    short: 'Both of my business sites run on my own hardware for $0.',
    role: 'Self-Hosted Web Infrastructure',
    dates: 'Jun 2026 – Present',
    bullets: [
      'Run both business sites on my own Linux hardware behind a Cloudflare Tunnel, so hosting costs $0.',
      'Set up nginx, TLS and GitHub Actions runners for deploys.',
    ],
  },
  {
    org: 'Python, Alpaca Markets API',
    tones: ['backtester'],
    short: 'A backtester I wrote from scratch, metrics included.',
    role: 'MA Crossover Backtesting Engine',
    dates: 'Mar 2026 – Present',
    bullets: [
      'Built a moving average crossover backtester in Python that handles the signals, position sizes, trading costs and the full equity curve.',
      'Wrote the Sharpe ratio, max drawdown and win rate myself instead of using a backtesting library.',
      'Ran it on a $100K paper portfolio through Alpaca. That is simulated money, not real money.',
      'Used walk-forward optimization to pick the averages, so the test never gets to see the future.',
      'Adding a Fama-French factor model next, while I work through Joshi’s quant interview guide.',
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
      'Go to weekly sessions on derivatives pricing, market microstructure and trading strategy.',
      'Work on Python research and trading projects with other members outside of class.',
    ],
  },
  {
    org: 'Illini Venture Capital Association, University of Illinois',
    short: '8-week venture capital bootcamp. My team got 2nd out of 10 in its Shark Tank competition.',
    role: 'Analyst',
    dates: 'Sep 2026 – Present',
    location: 'Champaign, IL',
    bullets: [
      'Got in through a competitive application.',
      'The bootcamp is 8 weeks on how venture investing works, along with live projects for venture firms.',
      'My team got 2nd out of 10 in the bootcamp’s Shark Tank competition. We pitched Fragment AI’s pre-Series A raise to judges playing partners at top venture firms.',
      'I built the financial model and valuation, designed the pitch deck with AI tools, and answered 4 of the 12 minutes of investor questions.',
    ],
  },
  {
    org: 'SIG-ICPC (Illinois Programming League), University of Illinois',
    short: 'Getting ready for the ICPC regional and working on the club’s online judge.',
    role: 'Member, Project Team',
    dates: 'Aug 2026 – Present',
    location: 'Champaign, IL',
    bullets: [
      'Getting ready for the ICPC regional with the competitive programming group at Illinois.',
      'On the project team for the online judge. I am working on its rate limiting.',
    ],
  },
  {
    org: 'Gies Ambassadors, Gies College of Business',
    short: 'I give campus tours and speak on panels for prospective students.',
    role: 'Ambassador',
    dates: 'Aug 2026 – Present',
    location: 'Champaign, IL',
    bullets: [
      'Give campus tours and speak on student panels for prospective and admitted students and their families.',
      'Help with recruiting through videos, photo shoots and admitted student events.',
    ],
  },
  {
    org: 'Hebron High School Band',
    short: 'Led a squad in a band of 200+ people. We won UIL State in 2024.',
    role: 'Squad Leader',
    dates: 'Aug 2022 – May 2026',
    location: 'Carrollton, TX',
    bullets: [
      'Led a squad in a band of 200+ people and was the link between the directors and the members.',
      'Earned Superior ratings in a row at UIL Solo and Ensemble.',
      'As a band we got 3rd at BOA Grand Nationals (2023), 1st at UIL State (2024) and 1st at a BOA Super Regional (2025).',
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
      'After that: Linear Algebra for Data Science (MATH 227) and Accounting (ACCY 201).',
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
  'Doing math problems for fun',
];

/** Shown on /resume next to the PDF link. Update when public/resume.pdf changes. */
export const resumeUpdated = '2026-12-13';
