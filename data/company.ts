// Company content: services, process, engagement models, technology and FAQs.
// Edit here and every page that uses it (home, services, about, contact) updates.

export interface Service {
  id: string
  name: string
  summary: string
  detail: string
  includes: string[]
  tech: string[]
}

export const services: Service[] = [
  {
    id: 'web-applications',
    name: 'Web applications',
    summary: 'Customer portals, dashboards, marketplaces and internal tools that run in any browser and stay fast as you grow.',
    detail:
      'We build web applications with modern, well-supported frameworks, so the product is quick to load, easy to find on search engines and straightforward for any developer to maintain later.',
    includes: ['Customer portals and dashboards', 'Marketplaces and booking systems', 'Payments, login and third-party integrations', 'Company websites with a content editor'],
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  },
  {
    id: 'mobile-apps',
    name: 'Mobile apps',
    summary: 'iOS and Android apps from one codebase, with the native feel people expect and a release process you can repeat.',
    detail:
      'One shared codebase keeps cost and delivery time down without giving up native performance. We handle store listings, review guidelines and release builds, so launch day is uneventful.',
    includes: ['Cross-platform iOS and Android apps', 'App Store and Google Play releases', 'Push notifications and offline mode', 'The API and admin panel behind the app'],
    tech: ['React Native', 'Flutter', 'Firebase'],
  },
  {
    id: 'custom-software',
    name: 'Custom software and SaaS',
    summary: 'Software shaped around how your business already works: replace spreadsheets, connect systems and automate manual steps.',
    detail:
      'When off-the-shelf tools stop fitting, we build systems around your real workflow, from a first SaaS version for early customers to internal platforms that replace a tangle of spreadsheets.',
    includes: ['SaaS products from first version to scale', 'CRM, ERP and inventory systems', 'Subscription billing and multi-tenant accounts', 'Data migration from legacy tools'],
    tech: ['Python', 'Node.js', 'PostgreSQL', 'Redis'],
  },
  {
    id: 'ui-ux-design',
    name: 'UI/UX design',
    summary: 'Research, wireframes and interface design that make complex products easy to use.',
    detail:
      'You see and click through the product before any code is written. Designs are handed over as a component library, so what gets built matches what was approved.',
    includes: ['User flows and wireframes', 'Clickable prototypes', 'Design systems and component libraries', 'Usability reviews of existing products'],
    tech: ['Figma'],
  },
  {
    id: 'cloud-devops',
    name: 'Cloud and DevOps',
    summary: 'Hosting, deployment pipelines and monitoring, set up so releases are routine and downtime is rare.',
    detail:
      'We set up infrastructure that is documented, versioned and sized to your traffic, with automatic deployments, backups and alerts, so you are not paying for servers you do not need.',
    includes: ['AWS, Google Cloud and Vercel setup', 'Automated testing and deployment pipelines', 'Docker containers', 'Monitoring, backups and security hardening'],
    tech: ['AWS', 'Docker', 'GitHub Actions', 'Vercel'],
  },
  {
    id: 'ai-automation',
    name: 'AI integration and automation',
    summary: 'Add language models, smart search and automation to your product or internal workflows, with clear limits and costs.',
    detail:
      'We start with the task you want to speed up, measure whether AI actually helps, and only then build it in, with usage limits and human review where mistakes would be costly.',
    includes: ['Assistants that answer from your own documents', 'Document and email processing', 'Workflow automation between your tools', 'LLM features inside existing products'],
    tech: ['LLM APIs', 'Python', 'Vector databases'],
  },
  {
    id: 'maintenance',
    name: 'Maintenance and support',
    summary: 'We take over existing codebases, fix what is broken, keep dependencies current and add features as you need them.',
    detail:
      'Every takeover starts with a written code audit, so you know the state of what you own. After that, a monthly plan covers updates, fixes and small improvements.',
    includes: ['Code and security audits', 'Bug fixes and performance work', 'Framework and dependency upgrades', 'Monthly support plans'],
    tech: ['Any modern JavaScript or Python stack'],
  },
]

export const steps = [
  { name: 'Discover', text: 'We learn your goals, users and constraints, then agree scope, timeline and cost in writing.', output: 'Project brief and written estimate' },
  { name: 'Design', text: 'Wireframes and interface designs you can click through before any code is written.', output: 'Approved, clickable prototype' },
  { name: 'Build', text: 'Development in two-week sprints, with a demo of working software at the end of each one.', output: 'Working software every sprint' },
  { name: 'Launch', text: 'Testing, deployment and handover of the code, accounts and documentation.', output: 'A live product you own' },
  { name: 'Support', text: 'Monitoring, fixes and new features after launch, on a plan that suits you.', output: 'Ongoing care and improvements' },
]

export const engagements = [
  {
    name: 'Fixed-scope project',
    text: 'A defined scope, timeline and price, agreed before work starts.',
    bestFor: 'First product versions, websites and well-understood builds.',
  },
  {
    name: 'Dedicated team',
    text: 'Developers and a designer working as an extension of your team, billed monthly.',
    bestFor: 'Products with a roadmap that keeps evolving.',
  },
  {
    name: 'Support plan',
    text: 'A monthly block of hours for fixes, updates and small features.',
    bestFor: 'Software that is already live and needs looking after.',
  },
]

export const commitments = [
  { name: 'You own everything', text: 'Code, designs and accounts are yours from day one. Repositories and hosting sit under your name, not ours.' },
  { name: 'You see progress every two weeks', text: 'Each sprint ends with a demo of working software, not a status report.' },
  { name: 'You talk to the people building it', text: 'You get direct access to the developers on your project, with no account manager relaying messages.' },
  { name: 'Costs are agreed in writing', text: 'Scope and price are confirmed before work starts. Any change is estimated and approved before we do it.' },
]

export const stack = [
  { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Mobile', items: ['React Native', 'Flutter', 'Firebase'] },
  { group: 'Backend', items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'REST and GraphQL APIs'] },
  { group: 'Cloud and DevOps', items: ['AWS', 'Google Cloud', 'Vercel', 'Docker', 'GitHub Actions'] },
  { group: 'AI', items: ['LLM APIs', 'Retrieval and vector search', 'Workflow automation'] },
]

export const faqs = [
  {
    q: 'How much does a project cost?',
    a: 'It depends on scope. After a free call about what you need, we send a written estimate with a fixed price or a monthly rate, so you know the cost before anything starts.',
  },
  {
    q: 'How long does it take?',
    a: 'A company website typically takes two to four weeks. A first version of a web or mobile app typically takes six to twelve weeks. Your estimate includes a timeline broken down by sprint.',
  },
  {
    q: 'Do you work with clients in other countries?',
    a: 'Yes. We work remotely and schedule calls in the hours that overlap with your time zone. Progress, demos and documents are shared online throughout the project.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do. The source code, designs, domains and hosting accounts belong to you, and we hand over everything, including documentation, at launch.',
  },
  {
    q: 'Can you take over an existing project?',
    a: 'Yes. We start with a code audit that explains what is working, what is risky and what we recommend, then continue development or support from there.',
  },
  {
    q: 'Will you sign an NDA?',
    a: 'Yes. We are happy to sign a non-disclosure agreement before you share details about your idea or business.',
  },
]

export const budgets = ['Under $5,000', '$5,000 to $15,000', '$15,000 to $50,000', 'Over $50,000', 'Not sure yet']

export const timelines = ['As soon as possible', 'Within 3 months', 'In 3 months or more', 'Just exploring']
