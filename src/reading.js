// Things I want to learn about, read, or have read — shown on /reading.
// Every entry can take an optional `status`: 'want' (on the pile),
// 'reading' (in progress) or 'done'. Entries without one show no badge.
// Topics are grouped by area; a topic can list `sub`topics and the `book`
// I'm learning it from. `link`, `by`, `year` and `note` are optional too.
export const TOPICS = [
  {
    area: 'Physics and applied mathematics',
    items: [
      { title: 'Classical mechanics', sub: ['Lagrangian mechanics', 'Hamiltonian mechanics'] },
      { title: 'Special and general relativity' },
      { title: 'Dynamical systems and chaos' },
      { title: 'Optimal control' },
      { title: 'Causality' },
      { title: 'Electrodynamics', book: 'Griffiths, Introduction to Electrodynamics' },
      { title: 'Quantum mechanics', book: 'Griffiths, Introduction to Quantum Mechanics' },
      { title: 'Statistical mechanics' },
    ],
  },
  {
    area: 'Fluid dynamics',
    items: [
      { title: 'Turbulence' },
      { title: 'Transition to turbulence' },
      { title: 'Compressible flow', book: 'Anderson, Modern Compressible Flow' },
      { title: 'Biological fluid dynamics' },
      { title: 'Multiphase flows and interfacial phenomena' },
    ],
  },
  {
    area: 'Chemistry and thermodynamics',
    items: [
      { title: 'General chemistry' },
      { title: 'Physical chemistry' },
      { title: 'Classical thermodynamics' },
      { title: 'Nucleation and crystal growth' },
      { title: 'Phase transitions' },
    ],
  },
  {
    area: 'Biology and natural history',
    items: [
      { title: 'Evolutionary biology' },
      { title: 'Paleontology' },
      { title: 'Phylogenetics' },
      { title: 'Biodiversity' },
    ],
  },
  {
    area: 'History and politics',
    items: [
      { title: 'American Civil War' },
      { title: 'Yugoslav Wars' },
      { title: 'Modern Chinese history (1900–present)' },
      { title: 'Political ideologies and comparative political systems' },
    ],
  },
]

export const PAPERS = [
  // { title: '', by: '', year: 2025, link: 'https://doi.org/…', status: 'want', note: '' },
]

// Textbooks also appear next to their topic above.
export const BOOKS = [
  { title: 'Introduction to Electrodynamics', by: 'David J. Griffiths' },
  { title: 'Introduction to Quantum Mechanics', by: 'David J. Griffiths' },
  { title: 'Modern Compressible Flow', by: 'John D. Anderson' },
  { title: 'Station Eleven', by: 'Emily St. John Mandel', note: 'Fiction' },
  { title: 'Animal Farm', by: 'George Orwell', note: 'Fiction' },
]
