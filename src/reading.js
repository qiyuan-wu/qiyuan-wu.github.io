// Topics of interest, shown on /reading as one card: each area is a heading
// with its topics in a comma-separated line underneath, in the order here.
// A topic is a plain string, or an object when it has resources: then the
// topic becomes a link to /reading/<slug>, a page listing them.
//   { name, title?, books?: [{ title, by }], papers?: [paper],
//     further?: [{ heading, papers: [paper] }] }
// `title` heads the resource page (defaults to the name). Papers are defined
// in PAPERS below and referenced by key.
export const TOPICS = [
  {
    area: 'Physics & Applied Mathematics',
    items: [
      { name: 'Classical mechanics', books: [{ title: 'Classical Mechanics', by: 'John R. Taylor' }] },
      'astrodynamics (spacecraft orbits and maneuvers)',
      'relativity',
      { name: 'dynamical systems', books: [{ title: 'Nonlinear Dynamics and Chaos', by: 'Steven H. Strogatz' }] },
      'optimal control',
      {
        name: 'causality',
        further: [
          { heading: 'Theoretical foundation', papers: ['runge2023'] },
          { heading: 'Fluid mechanics applications', papers: ['wang2026'] },
          { heading: 'Information-theoretic causality', papers: ['martinezsanchez2024'] },
        ],
      },
      { name: 'electrodynamics', books: [{ title: 'Introduction to Electrodynamics', by: 'David J. Griffiths' }] },
      { name: 'quantum mechanics', books: [{ title: 'Introduction to Quantum Mechanics', by: 'David J. Griffiths' }] },
      'statistical mechanics',
    ],
  },
  {
    area: 'Mathematics & Statistics',
    items: [
      { name: 'Real analysis', books: [{ title: 'Understanding Analysis', by: 'Stephen Abbott' }] },
      'numerical linear algebra',
      'partial differential equations (PDEs)',
      'statistical inference',
    ],
  },
  {
    area: 'Fluid Dynamics',
    items: [
      {
        name: 'Fluid mechanics',
        books: [
          { title: 'Fluid Mechanics (6th ed.)', by: 'Pijush K. Kundu, Ira M. Cohen, and David R. Dowling' },
          { title: 'Basic Fluid Mechanics (5th ed.)', by: 'David C. Wilcox' },
          { title: 'Incompressible Flow (4th ed.)', by: 'Ronald L. Panton' },
        ],
      },
      'turbulence',
      'transition',
      {
        name: 'compressible flow',
        books: [{ title: 'Modern Compressible Flow: With Historical Perspective', by: 'John D. Anderson Jr.' }],
      },
      'biological fluid dynamics',
      'multiphase flows',
      {
        name: 'modal decomposition',
        title: 'Modal decomposition and reduced-order modeling',
        papers: ['taira2017'],
        further: [
          {
            heading: 'Further reading on spectral proper orthogonal decomposition',
            papers: ['towne2018', 'schmidt2020'],
          },
        ],
      },
      {
        name: 'machine learning',
        title: 'Machine learning in fluid dynamics',
        papers: ['brunton2020', 'taira2025'],
      },
      'wave-driven propulsion',
    ],
  },
  {
    area: 'Chemistry & Thermodynamics',
    items: [
      'Physical chemistry',
      { name: 'thermodynamics', books: [{ title: 'Engineering and Chemical Thermodynamics', by: 'Milo D. Koretsky' }] },
      'nucleation',
      'phase transitions',
    ],
  },
  {
    area: 'Biology & Natural History',
    items: ['Evolution', 'paleontology', 'phylogenetics', 'biodiversity'],
  },
  {
    area: 'History & Politics',
    items: [
      'American Civil War',
      'Yugoslav Wars',
      'modern Chinese history',
      'political systems',
    ],
  },
  {
    area: 'Fiction & Literature',
    items: ['Station Eleven', 'Animal Farm'],
  },
]


// Every paper once, by key; topics above reference them.
export const PAPERS = {
  taira2017: {
    authors:
      'Taira, K., Brunton, S. L., Dawson, S. T. M., Rowley, C. W., Colonius, T., McKeon, B. J., Schmidt, O. T., Gordeyev, S., Theofilis, V., & Ukeiley, L. S.',
    year: 2017,
    title: 'Modal Analysis of Fluid Flows: An Overview',
    journal: 'AIAA Journal',
    details: '55(12), 4013–4041',
    doi: '10.2514/1.J056060',
  },
  brunton2020: {
    authors: 'Brunton, S. L., Noack, B. R., & Koumoutsakos, P.',
    year: 2020,
    title: 'Machine Learning for Fluid Mechanics',
    journal: 'Annual Review of Fluid Mechanics',
    details: '52, 477–508',
    doi: '10.1146/annurev-fluid-010719-060214',
  },
  taira2025: {
    authors: 'Taira, K., Rigas, G., & Fukami, K.',
    year: 2025,
    title: 'Machine learning in fluid dynamics: A critical assessment',
    journal: 'Physical Review Fluids',
    details: '10(9), 090701',
    doi: '10.1103/8t52-mtb9',
  },
  towne2018: {
    authors: 'Towne, A., Schmidt, O. T., & Colonius, T.',
    year: 2018,
    title:
      'Spectral proper orthogonal decomposition and its relationship to dynamic mode decomposition and resolvent analysis',
    journal: 'Journal of Fluid Mechanics',
    details: '847, 821–867',
    doi: '10.1017/jfm.2018.283',
  },
  schmidt2020: {
    authors: 'Schmidt, O. T., & Colonius, T.',
    year: 2020,
    title: 'Guide to Spectral Proper Orthogonal Decomposition',
    journal: 'AIAA Journal',
    details: '58(3), 1023–1033',
    doi: '10.2514/1.J058809',
  },
  runge2023: {
    authors: 'Runge, J., Gerhardus, A., Varando, G., Eyring, V., & Camps-Valls, G.',
    year: 2023,
    title: 'Causal inference for time series',
    journal: 'Nature Reviews Earth & Environment',
    details: '4(7), 487–505',
    doi: '10.1038/s43017-023-00431-y',
  },
  wang2026: {
    authors: 'Wang, Y., Zhao, Y., Kou, J., Li, W., & Zhang, W.',
    year: 2026,
    title: 'Causal inference in fluid mechanics: Introduction, progress, and outlook',
    journal: 'Physics of Fluids',
    details: '38(7), 071301',
    doi: '10.1063/5.0333270',
  },
  martinezsanchez2024: {
    authors: 'Martínez-Sánchez, Á., Arranz, G., & Lozano-Durán, A.',
    year: 2024,
    title: 'Decomposing causality into its synergistic, unique, and redundant components',
    journal: 'Nature Communications',
    details: '15, 9296',
    doi: '10.1038/s41467-024-53373-4',
  },
}

export const slugOf = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export function findTopic(slug) {
  for (const { items } of TOPICS) {
    for (const item of items) {
      if (typeof item !== 'string' && slugOf(item.name) === slug) return item
    }
  }
  return null
}

// The key a book or paper's progress is stored under (see useReadingProgress).
export const bookKey = (book) => `book:${slugOf(book.title)}`

// Every book and paper with the topic it sits under, for the progress summary.
export function allResources() {
  const out = []
  for (const { items } of TOPICS) {
    for (const topic of items) {
      if (typeof topic === 'string') continue
      for (const book of topic.books ?? []) out.push({ key: bookKey(book), book, topic })
      const ids = [...(topic.papers ?? []), ...(topic.further ?? []).flatMap((f) => f.papers)]
      for (const id of ids) out.push({ key: id, paper: PAPERS[id], topic })
    }
  }
  return out
}
