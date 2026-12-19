// Add a project by appending an object here. Cards, filters, detail pages,
// the sitemap and the home page all read from this list.
// Developer tools are individual entries with kind 'Developer tools', one per tool.

export type ProjectStatus = 'live' | 'beta' | 'soon';

export type ProjectPackage = {
  name: string;
  audience: string;
  /** Lead line for what the package adds, e.g. "Everything in Specialist, plus:". */
  intro: string;
  includes: string[];
  cloud: { price: string; onboarding: string };
  onPremise: { licence: string; implementation: string; maintenance: string };
};

/** Optional extra sections on the detail page (deployment options, packages, add-ons). */
export type ProjectDetail = {
  deployments?: { name: string; text: string }[];
  packages?: ProjectPackage[];
  packageNotes?: string[];
  addons?: { name: string }[];
  addonNote?: string;
  implementation?: string[];
  implementationNote?: string;
};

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
  detail?: ProjectDetail;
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
    tagline: 'Hospital management and electronic health records, from registration to billing.',
    summary: [
      'Trellis EHR gives hospitals one platform for patient information, clinical workflows and day-to-day operations: registration, consultation, diagnosis, prescriptions, laboratory investigations, pharmacy, admissions and billing.',
      'It is designed for specialist and multi-specialty facilities, with structured clinical documentation, consistent patient records, operational visibility and better-informed decisions.',
      'Hospitals choose how it is deployed: a managed cloud subscription, or a perpetual licence installed on the hospital\'s own infrastructure, so the facility operates within its own managed environment.',
    ],
    kind: 'Product',
    icon: 'heart-pulse',
    logo: '/projects/trellis-ehr.svg',
    status: 'live',
    features: [
      'Cloud subscription or on-premise perpetual licence',
      'Patient registration and electronic patient records',
      'Consultation, diagnosis and prescriptions',
      'Laboratory, pharmacy and inventory',
      'Admissions, wards and billing',
      'Staff accounts, roles and permissions',
    ],
    tags: ['Healthcare', 'EHR', 'Cloud', 'On premise'],
    detail: {
      deployments: [
        {
          name: 'Cloud deployment',
          text: 'A managed subscription hosted in a cloud environment. The fee includes hosting, routine backups, standard software updates and technical support within the agreed scope.',
        },
        {
          name: 'On-premise deployment',
          text: 'A perpetual software licence installed on the hospital\'s own infrastructure. Annual maintenance covers agreed support, bug fixes, security patches and supported releases.',
        },
      ],
      packages: [
        {
          name: 'Specialist',
          audience: 'Specialist clinics, diagnostic centres and smaller specialist hospitals.',
          intro: 'Includes:',
          includes: [
            'Patient registration and electronic patient records',
            'Appointment and consultation management',
            'Clinical notes, diagnoses and prescriptions',
            'Laboratory and diagnostic workflows',
            'Pharmacy and inventory management',
            'Billing, payments and financial reporting',
            'HMO and insurance workflows',
            'Basic admissions management',
            'Staff accounts, roles and permissions',
            'Up to 40 staff accounts and one facility',
          ],
          cloud: { price: '₦150,000/month', onboarding: '₦250,000' },
          onPremise: { licence: '₦4,500,000', implementation: '₦1,500,000', maintenance: '₦810,000' },
        },
        {
          name: 'Multi-Specialty',
          audience:
            'Hospitals managing multiple departments, inpatient services and more extensive clinical operations.',
          intro: 'Everything in Specialist, plus:',
          includes: [
            'Multiple specialty departments',
            'Configurable clinical workflows',
            'Advanced outpatient and inpatient management',
            'Ward, bed and nursing management',
            'Operating theatre and surgery workflows',
            'Advanced laboratory and radiology workflows',
            'Blood bank and transfusion management',
            'Advanced pharmacy and procurement',
            'Supplier management',
            'HR, payroll and financial management',
            'Up to 120 staff accounts and two facilities',
          ],
          cloud: { price: '₦300,000/month', onboarding: '₦500,000' },
          onPremise: { licence: '₦9,000,000', implementation: '₦2,500,000', maintenance: '₦1,620,000' },
        },
        {
          name: 'Advanced Enterprise',
          audience:
            'Larger healthcare institutions and hospital groups needing multi-facility administration, centralised reporting and integrations.',
          intro: 'Everything in Multi-Specialty, plus:',
          includes: [
            'Multi-hospital and branch administration',
            'Centralised patient identity and cross-facility records',
            'Consolidated operational and financial reporting',
            'Inter-facility referrals',
            'Advanced workflow configuration',
            'API access and external system integrations, subject to scope',
            'Advanced audit and security controls',
            'Dedicated account management',
            'Up to 300 staff accounts and five facilities',
          ],
          cloud: { price: '₦550,000/month', onboarding: '₦1,000,000' },
          onPremise: { licence: '₦18,000,000', implementation: '₦4,500,000', maintenance: '₦3,240,000' },
        },
      ],
      packageNotes: [
        'Prices are in Nigerian Naira and exclude applicable taxes. On-premise maintenance is payable annually from the second year.',
        'Server hardware, networking equipment, internet connectivity and major infrastructure upgrades are not included in on-premise pricing.',
      ],
      addons: [
        { name: 'Telemedicine / virtual consultations' },
        { name: 'Patient mobile application' },
        { name: 'Advanced business intelligence and analytics' },
        { name: 'Additional facility' },
        { name: 'Additional 25 staff accounts' },
        { name: 'Historical patient record migration' },
        { name: 'Laboratory equipment integration' },
        { name: 'PACS / DICOM integration' },
        { name: 'NHIA / HMO custom integration' },
        { name: 'Additional on-site training' },
      ],
      addonNote:
        'Add-ons are quoted on request. Third-party services such as SMS, WhatsApp messaging and payment gateway charges are billed separately at the provider\'s rates.',
      implementation: [
        'Infrastructure and deployment assessment',
        'System installation and configuration',
        'Database and environment setup',
        'Initial data migration within the agreed scope',
        'User account and access configuration',
        'Staff onboarding and training',
        'Go-live assistance',
      ],
      implementationNote:
        'Additional data migration, custom integrations and specialised requirements may attract separate charges. Final scope is confirmed in a mutually agreed service and implementation agreement.',
    },
  },
];

export const statusLabel: Record<ProjectStatus, string> = {
  live: 'Live',
  beta: 'Beta',
  soon: 'Coming soon',
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const projectKinds = Array.from(new Set(projects.map((p) => p.kind)));
