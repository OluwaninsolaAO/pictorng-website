// Add a project by appending an object here. Cards, filters, detail pages,
// the sitemap and the home page all read from this list.
// Developer tools are individual entries with kind 'Developer tools', one per tool.

export type ProjectStatus = 'live' | 'beta' | 'soon';

export type Project = {
  slug: string;
  name: string;
  /** Short line shown on cards and under the page title. */
  tagline: string;
  /** Paragraph(s) on the detail page. */
  summary: string[];
  /** Grouping used by the filter chips on /projects. */
  kind: string;
  /** Key into the icon map in components/project-card.tsx. */
  icon: 'users' | 'terminal' | 'gauge' | 'box' | 'radio' | 'heart-pulse';
  /** Favicon/logo under /public. Falls back to the icon. */
  logo?: string;
  status: ProjectStatus;
  /** External site. Leave out when the project has no public site yet. */
  href?: string;
  features: string[];
  tags: string[];
  /** Shown on the home page. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'horbit',
    name: 'Horbit',
    tagline: 'Community platform for members, events, communication and blogging.',
    summary: [
      'Horbit gives organisations one workspace to run their community: member registration, event listings and ticketing, communication and a blog.',
      'It ships with a public API and developer documentation, so organisations can power their own website with Horbit content, contact forms and registrations.',
    ],
    kind: 'Platform',
    icon: 'users',
    logo: '/projects/horbit.png',
    status: 'live',
    href: 'https://horbit.ng',
    features: [
      'Member registration with verification and membership payments',
      'Events with ticket tiers, custom questions and payments',
      'Blog with categories, authors, comments and reactions',
      'Contact requests inbox and team communication',
      'Public API and developer documentation',
    ],
    tags: ['Community', 'Events', 'Memberships', 'API'],
    featured: true,
  },
  {
    slug: 'mqtt-scope',
    name: 'MQTT Scope',
    tagline: 'A message inspector for MQTT networks.',
    summary: [
      'MQTT Scope lets you subscribe to a set of topics, watch messages arrive in real time, and open any one of them to read the payload and the packet flags the broker delivered.',
      'It is part of our developer tools line: small, focused tools for the debugging work that connected-device and integration projects keep needing.',
    ],
    kind: 'Developer tools',
    icon: 'radio',
    logo: '/projects/mqtt-scope.png',
    status: 'live',
    href: 'https://mqtt-scope.monolith.ng',
    features: [
      'Subscribe to one or many topics at once',
      'Live message stream as packets arrive',
      'Inspect the payload of any message',
      'See the packet flags the broker delivered',
    ],
    tags: ['MQTT', 'IoT', 'Debugging'],
    featured: true,
  },
  {
    slug: 'inventory-hq',
    name: 'InventoryHQ',
    tagline: 'Stock and sales software for shops, installed with one command.',
    summary: [
      'InventoryHQ runs stock, point of sale, customers and reports on one computer in a shop, and keeps working when the internet does not.',
      'It installs on Windows, macOS or Linux with a single command that checks the download, sets the machine up and opens the shop. The internet is used for nightly backups and updates, not for selling.',
    ],
    kind: 'Product',
    icon: 'box',
    logo: '/projects/inventory-hq.svg',
    status: 'live',
    href: 'https://ihq.monolith.ng',
    features: [
      'Live stock with low-stock warnings',
      'Fast point of sale with printed or PDF receipts',
      'Sales, margin and stock reports by day and product',
      'Customer groups with their own discounts',
      'Encrypted nightly cloud backup',
      'Self-updating, with automatic rollback',
    ],
    tags: ['Inventory', 'Point of sale', 'Offline-first'],
    featured: true,
  },
  {
    slug: 'trellis-ehr',
    name: 'Trellis EHR',
    tagline: 'Electronic health records with structured support for clinical workflows and patient data.',
    summary: [
      'Trellis EHR gives clinics one place to keep patient records and run the clinical work around them, from registration through consultation to follow-up.',
      'Clinical workflows and patient data are structured rather than free-form, so the information captured at the point of care stays consistent, searchable and ready to report on.',
      'Trellis EHR is deployed on premise: it runs on the clinic\'s own servers, so patient data stays within the facility and under its control.',
    ],
    kind: 'Product',
    icon: 'heart-pulse',
    logo: '/projects/trellis-ehr.svg',
    status: 'live',
    features: [
      'On-premise deployment on the clinic\'s own infrastructure',
      'Structured patient records',
      'Clinical workflows from registration to follow-up',
      'Consistent, searchable clinical data',
      'Built for reporting on what happens at the point of care',
    ],
    tags: ['Healthcare', 'EHR', 'On premise'],
  },
];

export const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live',
  beta: 'Beta',
  soon: 'Coming soon',
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectKinds = Array.from(new Set(projects.map((p) => p.kind)));
