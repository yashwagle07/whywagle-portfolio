// ═══════════════════════════════════════════════════════════════
//  ALL THE TEXT ON THE HOMEPAGE LIVES IN THIS FILE.
//  Change the words between the quotes, save, and it goes live.
//
//  Rules of thumb:
//   • Text sits between quotes:  'like this'
//   • To use an apostrophe inside, wrap the text in double quotes
//     instead:  "I'm Yash"   (or write it as  'I\'m Yash')
//   • Every item in a list ends with a comma.
//   • *word* becomes italic.
//   • Make a whole title a link: add  href: 'https://...',  to the item
//     (works in reading, work, experimenting, writing, research).
//   • Link a few words inside a sentence:  [these words](https://...)
//     (works in intro, definition, about, languages, ideas, and notes).
// ═══════════════════════════════════════════════════════════════

export const site = {
  name: 'Yash Wagle',
  location: 'Lisbon',
  role: 'Product and Business Generalist',
  timezone: 'Europe/Lisbon',
  email: 'yashswagle@gmail.com',
  scholar: 'https://scholar.google.com/citations?user=LwuwuQUAAAAJ&hl=en',
  description: 'Yash Wagle is a product and business generalist in Lisbon, originally from Mumbai. Work, research, writing, and what he is reading and experimenting with right now.',
  links: [
    { label: 'Email', href: 'mailto:yashswagle@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yashswagle', ext: true },
    { label: 'Medium', href: 'https://medium.com/@yashswagle', ext: true },
  ],
};

// ── Intro (under the book cover) ──────────────────────────
export const intro = "I'm Yash, a jack of all trades. Think of me as an Indian army knife: the Swiss Army knife, with a bit of *jugaad* built in.";

export const definition = {
  word: 'jugaad',
  pronounced: '/joo-gaad/',
  language: 'Hindi',
  meaning: "The Indian knack for getting things done by whatever means are at hand: a clever, resourceful fix where the usual way doesn't exist.",
};

// ── About (bottom of the page). One line per paragraph. ───
export const about = [
  'Born and raised in Mumbai. A bona fide Indian at heart, forever with global aspirations. Deeply curious about the world and how it works.',
  'Mostly I find out by trying things. Experimenting drives me at work and well beyond it: in the kitchen, on the road, in how I spend my days. Try something, pay attention to what happens, build on what works.',
  'An avid sportsperson.',
];
export const languages = 'I speak English, Marathi and Hindi. My Portuguese and French are a work in progress.';

// ── Currently ─────────────────────────────────────────────
// What I'm trying out. Keep it to 2–3 lines.
export const experimenting = [
  { title: 'Agentic workflow orchestration', note: 'designing how I can delegate AI agentic swarms to streamline a client onboarding process, efficiently' },
  { title: 'Zero to one', note: 'an experiment on how many ideas I can take from 0 -> 1 (productivity maxxing)' },
];

// What I'm reading. Newest first.
export const reading: { title: string; by: string; href?: string }[] = [
  { title: 'Aligning Strategy and Sales', by: 'Frank V. Cespedes' },
  { title: 'The Politics of Design', by: 'Ruben Pater' },
  { title: 'The Count of Monte Cristo', by: 'Alexandre Dumas' },
  {
    title: 'A practical guide to production-grade agentic AI workflows',
    by: 'Bandara et al., arXiv',
    href: 'https://arxiv.org/abs/2512.08769',
  },
];

// Drop your CV at public/Yash_Wagle_CV.pdf and the link appears automatically.
export const cvFile = 'Yash_Wagle_CV.pdf';

// ── Ideas ─────────────────────────────────────────────────
// A running list. Add new ones at the top with the month.
export const ideas: { date: string; text: string }[] = [
  // { date: 'Jan 2027', text: 'Your idea here.' },
];

// ── Writing ───────────────────────────────────────────────
export const writing = [
  {
    title: 'Before you price anything, map the system it lives in',
    href: 'https://medium.com/@yashswagle/before-you-price-anything-map-the-system-it-lives-in-bda47764945e',
    date: '2026',
  },
  { title: 'On conciseness', href: 'https://medium.com/@yashswagle/on-conciseness-749ed092f5a4', date: '2023', note: 'strong language' },
];

export const research = [
  {
    title: 'AI for algorithmic trading of digital assets',
    venue: 'Frontiers in Artificial Intelligence, 2025',
    href: 'https://doi.org/10.3389/frai.2025.1702924',
  },
  {
    title: 'Legal frameworks for blockchain applications in Europe',
    venue: 'Frontiers in Blockchain, 2025',
    href: 'https://doi.org/10.3389/fbloc.2025.1655230',
  },
  {
    title: 'Blockchain-based skin marketplaces in Counter-Strike 2',
    venue: 'Working paper, SSRN, 2025',
    href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5389950',
  },
];

// ── Work ──────────────────────────────────────────────────
// An overview, not a CV. One line each, plus what it took.
export const work = [
  {
    title: 'A sales process from zero',
    note: 'built the lab’s first business development motion; from GTM to P&L ',
    skills: 'go-to-market · business development',
  },
  {
    title: 'A stalled product, shipped',
    href: 'https://www.worthmed.com/',
    note: 'cut a two-and-a-half-year-old roadmap down and delivered it in three months',
    skills: 'product management · scoping & delivery',
  },
  {
    title: 'Pricing for the NHS',
    note: ' value-based price for a medical device entering the UK, with a 3.7× ROI',
    skills: 'price modelling · health economics',
  },
  {
    title: 'Research',
    note: 'methods and papers on digital health, blockchain and digital asset markets',
    skills: 'research design · decision modelling',
  },
];
