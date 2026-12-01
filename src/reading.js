// Topics of interest, shown on /reading as one card: each area is a heading
// with its topics in a comma-separated line underneath, in the order here.
export const TOPICS = [
  {
    area: 'Physics & Applied Mathematics',
    items: [
      'Classical mechanics',
      'relativity',
      'dynamical systems',
      'optimal control',
      'causality',
      'electrodynamics',
      'quantum mechanics',
      'statistical mechanics',
    ],
  },
  {
    area: 'Fluid Dynamics',
    items: [
      'Turbulence',
      'transition',
      'compressible flow',
      'biological fluid dynamics',
      'multiphase flows',
      'modal decomposition',
      'machine learning',
      'wave-driven propulsion',
    ],
  },
  {
    area: 'Chemistry & Thermodynamics',
    items: ['Physical chemistry', 'thermodynamics', 'nucleation', 'phase transitions'],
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

// The textbooks behind some of those topics, shown as a second card.
export const TEXTBOOKS = [
  { title: 'Classical Mechanics', by: 'John R. Taylor' },
  { title: 'Introduction to Quantum Mechanics', by: 'David J. Griffiths' },
  { title: 'Introduction to Electrodynamics', by: 'David J. Griffiths' },
  { title: 'Modern Compressible Flow: With Historical Perspective', by: 'John D. Anderson Jr.' },
  { title: 'Engineering and Chemical Thermodynamics', by: 'Milo D. Koretsky' },
  { title: 'Nonlinear Dynamics and Chaos', by: 'Steven H. Strogatz' },
]
