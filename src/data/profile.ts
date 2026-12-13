// Everything about Laura herself lives here, so the story can change without touching page code.

export const profile = {
  name: 'Laura Ochoa',
  greeting: 'hola, hello, hallo, ciao',
  headline: 'I build products with data, and collect ideas and books along the way.',
  intro:
    "Independent data consultant in Zurich. I've led product and data teams at Swisscom, notime and Digitec Galaxus, and I still love building things myself.",
  // My private address, for everything that isn't business.
  email: 'iki.ochoa@gmail.com',
  home: 'Zurich, Switzerland',
  places: ['Mexico', 'Germany', 'the United States', 'Switzerland'],
  // Places we lived in our camper during the sabbatical, for months at a time.
  camperPlaces: ['Colombia', 'Italy'],
  loves: ['Italy'],
  languages: ['Spanish', 'English', 'German', 'Italian (learning)'],
  links: {
    linkedin: 'https://www.linkedin.com/in/laura-ochoa-6322809/',
    github: 'https://github.com/ikiochoa',
  },
};

export type Chapter = {
  number: string;
  title: string;
  period: string;
  summary: string;
  roles?: { title: string; org: string; period?: string; note?: string }[];
  // TODO(Laura): what you enjoyed most and what you took away from each chapter.
  loved?: string;
  learned?: string;
  link?: { href: string; label: string };
};

// My career as a story. The last chapter is still being written.
export const chapters: Chapter[] = [
  {
    number: 'One',
    title: 'From Mexico to Zurich',
    period: 'until 2012',
    summary:
      'I grew up in Guadalajara, Mexico, and at 19 moved to Mexico City to study for my bachelor\'s. I have also lived in Germany and the United States. I came to Zurich for ETH, fell in love with the nature and the mountains, and stayed: 16 years and a Swiss passport later, it is home.',
    roles: [
      {
        title: 'MSc Management, Technology and Economics',
        org: 'ETH Zurich',
        period: '2010 – 2012',
        note: 'ETH Medal for my thesis, "What influences environmental patenting". It argued that the climate crisis can only be solved with technology transfer.',
      },
      {
        title: "Bachelor's degree, Telematic Engineering",
        org: 'Instituto Tecnológico Autónomo de México (ITAM)',
        period: '2004 – 2009',
        note: 'Grade 9.25/10. Honorific mention for my thesis, "Mass collaboration applied to a coordinating platform of joint trips for the ITAM".',
      },
    ],
  },
  {
    number: 'Two',
    title: 'Learning the craft at Swisscom',
    period: '2013 – 2018',
    summary:
      'A trainee programme took me from Bern to San Francisco, then into building products of my own.',
    roles: [
      {
        title: 'Product Manager, Sonar',
        org: 'Swisscom, AI & Machine Learning Group',
        period: '2016 – 2018',
        note: 'A B2B product that uses natural language processing to understand customer feedback.',
      },
      {
        title: 'Technology Manager, Interact',
        org: 'Swisscom, Mobility Solution Center',
        period: '2014 – 2016',
        note: 'A platform for location-based services (beacons and actions).',
      },
      {
        title: 'Trainee',
        org: 'Swisscom (Bern and San Francisco)',
        period: '2013 – 2014',
        note: 'Revenue assurance, scouting technology partners in the Bay Area, and data visualisation for Big Data Discovery.',
      },
      {
        title: 'Volunteer editor',
        org: 'Punto Latino',
        period: '2015 – 2019',
        note: 'Writing for a platform promoting Latin American and Spanish culture in Switzerland.',
      },
    ],
  },
  {
    number: 'Three',
    title: 'Building a product at notime',
    period: '2018 – 2021',
    summary: 'From data science to leading product.',
    roles: [
      { title: 'Chief Product Officer', org: 'notime', period: '2020 – 2021' },
      {
        title: 'Senior Technical Product Owner',
        org: 'notime',
        period: '2018 – 2020',
        note: 'My team owned the dynamic tour generation software, both logic and UI.',
      },
      { title: 'Data Scientist, Digital and New Business', org: 'link.one', period: '2018' },
    ],
  },
  {
    number: 'Four',
    title: 'Leading data at Digitec Galaxus',
    period: '2022 – 2025',
    summary:
      'Together with our Product Owner, I co-led a cross-functional team of up to eight data analysts, data scientists and machine learning engineers. We served the whole Order Management Area with data and models, from finance and fraud detection to order management.',
    roles: [
      {
        title: 'Team Lead Data Analytics',
        org: 'Digitec Galaxus',
        period: '2022 – 2025',
        note: 'I built an ambitious, innovative and psychologically safe team, hired across analytics, data science and engineering, and pushed for stable, scalable systems with less technical debt. I also stayed hands-on with BigQuery, Dataform, Tableau and Kafka.',
      },
    ],
  },
  {
    number: 'Five',
    title: 'Our family sabbatical',
    period: '2025 – 2026',
    summary:
      'A year and a half on the road as a family: Europe by camper van, the mountains of Colombia, Mexico and the American southwest. We stepped out of our comfort zone, learned new skills and got to know each other and ourselves much better.',
    link: { href: 'story/sabbatical/', label: 'Read the whole story, with the route and the numbers' },
  },
  {
    number: 'Six',
    title: 'Working on my own',
    period: 'since November 2026',
    summary:
      'I now work as an independent consultant from the Zurich area, helping companies with data, analytics and data teams.',
    link: { href: 'services/', label: 'See what I offer' },
  },
];

// What I bring to work. Grouped by theme, drawn from the roles above.
export const skills = [
  {
    area: 'Product',
    items: ['Product management, from product owner to CPO', 'Turning new technology into B2B products', 'Agile teams'],
  },
  {
    area: 'Data',
    items: [
      'Data analytics and data science',
      'Natural language processing products',
      'Interactive data visualisation',
      'BigQuery, Dataform, Tableau and Kafka',
    ],
  },
  {
    area: 'Leadership',
    items: [
      'Leading product and data teams',
      'Building ambitious, psychologically safe teams',
      'Hiring across analytics, data science and engineering',
      'Scouting technology and partners',
    ],
  },
];

// Where I'm at my best.
export const strengths = [
  'I thrive at the intersection of technology, innovation, people and complexity.',
  "I like to tackle challenges, and I'm a generalist rather than a specialist.",
  'I love looking at data to understand the world.',
];

// What I'm curious about, in and beyond work.
export const excitedAbout = [
  {
    title: 'People',
    text: "I'm deeply interested in people, communication and human behaviour.",
  },
  {
    title: 'Technology',
    text: "I'm passionate about technology and an optimist about it. Back in my master's thesis, I argued that the climate crisis can only be solved with technology transfer.",
  },
  {
    title: 'Body, mind and emotion',
    text: 'I want to understand how our feelings and thoughts affect our bodies, and how the three connect.',
  },
];

// TODO(Laura): what you would dream of doing next.
export const dreamNext = 'Being written.';

// What I believe about the times we live in.
export const beliefs = [
  'We are living in extremely exciting times, and we might look back on them in awe.',
  'Critical thinking, communication and empathy will become extremely important for everyone.',
];

export const hobbies = [
  {
    name: 'Reading',
    note: 'Books feed my thinking. All of them live on my bookshelf.',
    link: { href: 'philosophy/bookshelf/', label: 'See my bookshelf' },
  },
  {
    name: 'Cycling',
    note: "I'm a keen cyclist. We exchanged bikes instead of rings when we got engaged, and spent our honeymoon cycling around Japan for three weeks.",
  },
  {
    name: 'Building things',
    note: 'Small apps that scratch my own itch: Italiano in giro for learning Italian, the Council of Wisdom for thinking decisions through, Nourish and Nickle for smarter grocery shopping, and this website.',
  },
  { name: 'Italy', note: 'A country I love.' },
];

// Thinkers whose work shaped how I see the world.
// TODO(Laura): a line on what each one taught you, and anyone else to add.
export const thinkers = [
  { name: 'Gabor Maté', note: '' },
  { name: 'Friedemann Schulz von Thun', note: '' },
];

// My consulting business, as registered with the SVA.
export const business = {
  // Laura's rule: always written in full as "Human Tech Compass, by Laura Ochoa", never as initials.
  name: 'Human Tech Compass, by Laura Ochoa',
  legalForm: 'Sole proprietorship (Einzelunternehmen)',
  owner: 'Laura Ochoa',
  location: 'Zürich, Switzerland',
  address: 'Freilagerstrasse 99, 8047 Zürich, Switzerland',
  // Work address, on the Human Tech Compass domain (mail hosted at Infomaniak).
  email: 'ochoa@humantechcompass.com',
  since: 'November 2026',
  intro:
    'I help companies get more out of their data: from a first look at the numbers to a data team that runs on its own. I bring 15 years of product, data and leadership work, most recently co-leading data for Order Management at Digitec Galaxus.',
  languages: 'English, German and Spanish',
};

// What I offer as a consultant. Each service draws on a chapter of my story.
// TODO(Laura): check the wording, and add or remove services.
export const services = [
  {
    title: 'Data and analytics',
    color: 'pink',
    summary: 'Turn the data you already have into answers you can act on.',
    items: [
      'Analyses of a specific business question, start to finish',
      'Dashboards and reporting that people actually use (Tableau and similar)',
      'Data models and pipelines in BigQuery and Dataform',
    ],
    from: 'Digitec Galaxus, Swisscom',
  },
  {
    title: 'Data team leadership',
    color: 'teal',
    summary: 'Build or reshape a data team that is ambitious, stable and psychologically safe.',
    items: [
      'Interim leadership of a data or analytics team',
      'Team setup, roles and hiring across analytics, data science and engineering',
      'Ways of working, priorities and less technical debt',
    ],
    from: 'Digitec Galaxus, notime',
  },
  {
    title: 'Order management, finance and fraud data',
    color: 'purple',
    summary: 'Data and models for the processes behind every online order.',
    items: [
      'Order management and fulfilment metrics',
      'Finance data: revenue, payments and reconciliation',
      'Fraud detection, from rules to machine learning models',
    ],
    from: 'Digitec Galaxus',
  },
  {
    title: 'Data products',
    color: 'marigold',
    summary: 'Shape a product around data or AI, from idea to something people use.',
    items: [
      'Product discovery and roadmaps for data and machine learning products',
      'Bridging business, data and engineering teams',
      'Prototypes to test an idea quickly',
    ],
    from: 'notime, Swisscom',
  },
];
