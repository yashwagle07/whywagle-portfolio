// Everything on the homepage lives here. Edit, save, push: it goes live.

export const site = {
  name: 'Yash Wagle',
  location: 'Lisbon',
  timezone: 'Europe/Lisbon',
  email: 'yashswagle@gmail.com',
  updated: 'December 2026',
  description: 'Yash Wagle. Ideas, experiments, writing and what I am reading right now. Lisbon.',
  links: [
    { label: 'Email', href: 'mailto:yashswagle@gmail.com' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/yashswagle', ext: true },
    { label: 'Medium', href: 'https://medium.com/@yashswagle', ext: true },
  ],
};

// ── Currently ─────────────────────────────────────────────
// What I'm trying out. Keep it to 2–3 lines.
export const experimenting = [
  { title: 'Agent workflows', note: 'designing how AI agents hand work to each other, and mapping them like any other process' },
  { title: 'Zero to one', note: 'an experiment, with real data, on how many ideas I can take from first thought to finished thing', tag: 'write-up soon' },
];

// What I'm reading. Newest first.
export const reading = [
  { title: 'Aligning Strategy and Sales', by: 'Frank V. Cespedes' },
  { title: 'The Politics of Design', by: 'Ruben Pater' },
  { title: 'The Count of Monte Cristo', by: 'Alexandre Dumas' },
];

// ── Ideas ─────────────────────────────────────────────────
// A running list. Add new ones at the top with the month.
export const ideas = [
  { date: 'Dec 2026', text: 'Before you try to understand a thing, look at what surrounds it.' },
  { date: 'Dec 2026', text: 'The features are the mechanism. The change they cause is the value.' },
  { date: 'Dec 2026', text: 'Certainty without visible reasoning is just confidence.' },
  { date: 'Dec 2026', text: "Be right about what you know, and honest about what you don't. That's what compounds." },
  { date: 'Dec 2026', text: 'Whenever someone jumps, ask who they are performing for.' },
];

// ── Writing ───────────────────────────────────────────────
export const writing = [
  {
    title: 'Before you price anything, map the system it lives in',
    href: 'https://medium.com/@yashswagle/before-you-price-anything-map-the-system-it-lives-in-bda47764945e',
    date: '2026',
  },
  { title: 'On conciseness', href: 'https://medium.com/@yashswagle/on-conciseness-749ed092f5a4', date: '2023', note: 'strong language' },
  { title: 'The zero-to-one experiment', date: 'soon', wip: true },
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
    note: 'built a lab’s first way of finding and winning clients; half the opportunities closed',
    skills: 'go-to-market · business development',
  },
  {
    title: 'A stalled product, shipped',
    note: 'cut a two-and-a-half-year-old roadmap down and delivered it in three months',
    skills: 'product scoping · delivery',
  },
  {
    title: 'Pricing for the NHS',
    note: 'a value-based price for a medical device entering the UK, showing 3.7× return',
    skills: 'pricing · health economics',
  },
  {
    title: 'Research',
    note: 'methods and papers on digital health, blockchain and digital asset markets',
    skills: 'research design · decision modelling',
  },
];
