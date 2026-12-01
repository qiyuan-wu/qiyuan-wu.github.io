// Topics of interest, shown on /reading as one card: each area is a heading
// with its topics in a comma-separated line underneath, in the order here.
// A topic is a plain string, or { name, book: { title, by } } when there's a
// textbook I'm learning it from — the book is shown right after the topic.
export const TOPICS = [
  {
    area: 'Physics & Applied Mathematics',
    items: [
      { name: 'Classical mechanics', book: { title: 'Classical Mechanics', by: 'John R. Taylor' } },
      'relativity',
      { name: 'dynamical systems', book: { title: 'Nonlinear Dynamics and Chaos', by: 'Steven H. Strogatz' } },
      'optimal control',
      'causality',
      { name: 'electrodynamics', book: { title: 'Introduction to Electrodynamics', by: 'David J. Griffiths' } },
      { name: 'quantum mechanics', book: { title: 'Introduction to Quantum Mechanics', by: 'David J. Griffiths' } },
      'statistical mechanics',
    ],
  },
  {
    area: 'Fluid Dynamics',
    items: [
      'Turbulence',
      'transition',
      {
        name: 'compressible flow',
        book: { title: 'Modern Compressible Flow: With Historical Perspective', by: 'John D. Anderson Jr.' },
      },
      'biological fluid dynamics',
      'multiphase flows',
      'modal decomposition',
      'machine learning',
      'wave-driven propulsion',
    ],
  },
  {
    area: 'Chemistry & Thermodynamics',
    items: [
      'Physical chemistry',
      { name: 'thermodynamics', book: { title: 'Engineering and Chemical Thermodynamics', by: 'Milo D. Koretsky' } },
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


// Papers, grouped by what they're about, shown as a second card under the
// topics. Each is rendered as "authors (year). title. journal, details." with
// a DOI link.
export const PAPERS = [
  {
    group: 'Modal decomposition and reduced-order modeling',
    items: [
      {
        authors:
          'Taira, K., Brunton, S. L., Dawson, S. T. M., Rowley, C. W., Colonius, T., McKeon, B. J., Schmidt, O. T., Gordeyev, S., Theofilis, V., & Ukeiley, L. S.',
        year: 2017,
        title: 'Modal Analysis of Fluid Flows: An Overview',
        journal: 'AIAA Journal',
        details: '55(12), 4013–4041',
        doi: '10.2514/1.J056060',
      },
    ],
  },
  {
    group: 'Machine learning in fluid dynamics',
    items: [
      {
        authors: 'Brunton, S. L., Noack, B. R., & Koumoutsakos, P.',
        year: 2020,
        title: 'Machine Learning for Fluid Mechanics',
        journal: 'Annual Review of Fluid Mechanics',
        details: '52, 477–508',
        doi: '10.1146/annurev-fluid-010719-060214',
      },
      {
        authors: 'Taira, K., Rigas, G., & Fukami, K.',
        year: 2025,
        title: 'Machine learning in fluid dynamics: A critical assessment',
        journal: 'Physical Review Fluids',
        details: '10(9), 090701',
        doi: '10.1103/8t52-mtb9',
      },
    ],
  },
  {
    group: 'Further reading on spectral proper orthogonal decomposition',
    items: [
      {
        authors: 'Towne, A., Schmidt, O. T., & Colonius, T.',
        year: 2018,
        title:
          'Spectral proper orthogonal decomposition and its relationship to dynamic mode decomposition and resolvent analysis',
        journal: 'Journal of Fluid Mechanics',
        details: '847, 821–867',
        doi: '10.1017/jfm.2018.283',
      },
      {
        authors: 'Schmidt, O. T., & Colonius, T.',
        year: 2020,
        title: 'Guide to Spectral Proper Orthogonal Decomposition',
        journal: 'AIAA Journal',
        details: '58(3), 1023–1033',
        doi: '10.2514/1.J058809',
      },
    ],
  },
]
