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

