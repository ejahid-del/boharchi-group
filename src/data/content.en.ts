// Site content in English, taken from the official English BOHARCHI GROUP brochure (November 2026).
// Same shape as content.ts. Text is verbatim (British spelling kept); headings set in capitals or title case
// in the brochure are stored in sentence case, as in the French file. Corrections:
//   - typos: "Milestrones" -> "Milestones"; missing comma in "Identity, functionality, experience";
//     missing full stops after "an interconnected system" and "before they become costly";
//     "PROJECTS REFERENCES" -> "Project references"; no space before the question mark in "Why BOHARCHI?";
//   - "Elmehdi" (organisation chart) harmonised to "El Mehdi", as on the team page and in the French file;
//   - the 4th engineering field repeats the title "Product & Furniture Design" by mistake: replaced with
//     "Renewable energy development", the brochure's own name for that field (p. 21);
//   - paragraphs merged, and lines joined with "." or "·", where the French file keeps a single entry.
// RACI column "BOHA" kept as in the brochure (p. 34): the firm's short name, as on its site wear (p. 44).
// The English brochure has no contact page (C.06): the contact strings are kept from the earlier translation.

export type Item = { title: string; text?: string };
export type Group = { title: string; text?: string; items: string[] };
export type Step = { n: string; title: string; text: string; check?: string };

export const cover = {
  tagline: 'Complexity is our territory',
  sector: 'Luxury hospitality & complex development',
  place: 'Casablanca, Morocco',
  span: 'From investment to operation',
  disciplines: [
    { title: 'Project management', text: 'Strategy, governance & delivery.' },
    { title: 'Architecture & Design', text: 'Identity, functionality, experience' },
    { title: 'Engineering', text: 'Feasibility, performance & technical excellence.' },
  ],
};

/* ───────────────────────── A · IDENTITY ───────────────────────── */

export const quiSommesNous = {
  code: 'A.01',
  title: 'Who we are',
  lead: ['Three disciplines', 'One vision'],
  body: [
    'BOHARCHI GROUP is an independent, multidisciplinary consultancy specialising in architecture, engineering and project management, based in Casablanca, Morocco.',
    'We bring together architects, engineers, interior designers and project management professionals to support investors, developers and asset owners throughout the entire development process, from initial feasibility to project delivery and operation.',
    'Our approach combines architectural ambition, technical expertise and strategic oversight. By integrating these disciplines, we anticipate risks, optimise resources and transform complex development challenges into structured, informed decisions.',
    'With a particular focus on hospitality and complex real estate developments, we place the interests of our clients at the centre of every mission.',
  ],
  quote: ['The success of a project begins', 'with the quality of its decisions'],
};

export const vision = {
  code: 'A.02',
  title: 'Vision & philosophy',
  lead: ['Complexity requires clarity', 'Ambition requires discipline'],
  vision: [
    'To be a trusted multidisciplinary partner for complex real estate development, bringing together architectural excellence, technical performance and strategic management.',
    'We believe that the true value of a project lies not only in its architectural expression, but also in its economic relevance, operational efficiency and long-term performance.',
  ],
  philosophy: [
    'We approach each project as an interconnected system. Architectural, technical, financial and operational decisions must remain aligned.',
    'Our methodology favours anticipation over reaction, coordination over fragmentation and informed decisions over assumptions.',
  ],
  values: [
    { title: 'Clarity', text: 'Structured informed decisions.', icon: 'clarte' },
    { title: 'Anticipation', text: 'Identify risks before they become costly.', icon: 'anticipation' },
    { title: 'Integration', text: 'Connect disciplines into a coherent process.', icon: 'integration' },
    { title: 'Responsibility', text: 'Protect client interests & maintain accountability.', icon: 'responsabilite' },
  ],
  closing: ['We do not simplify ambition', 'We simplify the path to achieving it'],
};

export const organisation = {
  code: 'A.03',
  title: 'Organisation',
  lead: ['An integrated structure', 'An extended expertise'],
  body: 'BOHARCHI GROUP operates through a multidisciplinary organisational structure combining internal expertise with strategic partnerships in architecture and engineering.',
  root: {
    title: 'BOHARCHI GROUP',
    text: 'Founder-led multidisciplinary structure',
    tags: 'Architecture · Engineering · Project management',
  },
  departments: [
    { title: 'Project management & AMO', text: 'Owner-side strategy, planning, coordination and reporting' },
    { title: 'Architecture & Design', text: 'Architectural concept, interior design, space planning and design coordination' },
    { title: 'Technical delivery team', text: '2 engineers · 1 technician · 5 site agents. Technical follow-up and on-site support' },
  ],
  internal: 'Internal structure',
  external: 'External partnerships',
  partnersTitle: 'Strategic partnerships',
  partners: [
    { name: 'JOUSSOUR', kind: 'BET + Engineering', text: 'Specialist studies · Technical design', note: 'Engineering support' },
    { name: 'RE STUDIO', kind: 'Architecture studio', text: 'Architectural concept · Design support', note: 'Architectural resources' },
  ],
};

export type Person = { slug: string; name: string; role: string; focus?: string; group?: string; bio: string[] };

export const equipe = {
  code: 'A.04',
  title: 'Leadership & team',
  lead: ['Expertise', 'from the office to the site'],
  people: [
    {
      slug: 'charif-bouharaoui', name: 'Charif BOUHARAOUI', role: 'Founder & managing director',
      bio: [
        'Architect holding a Master’s degree from the Universitat Politècnica de Catalunya (UPC – BarcelonaTech), with over nine years of international experience in architecture, project management and luxury hospitality.',
        'A multidisciplinary approach integrating architectural design, technical coordination, investment strategy and owner’s representation across Europe and Africa.',
      ],
    },
    {
      slug: 'el-mehdi-jahid', name: 'El Mehdi JAHID', role: 'Senior civil engineer', focus: 'Engineering & project development', group: 'Engineering & project delivery',
      bio: [
        'Civil engineer holding a Master’s degree from Université Grenoble Alpes, with over eight years of experience in structural engineering, construction management and multidisciplinary project coordination.',
        'A solid technical background covering healthcare, education, residential, industrial and infrastructure projects, complemented by strategic project development across Africa in renewable energy, water infrastructure and civil engineering.',
      ],
    },
    {
      slug: 'ayoub-lamghari', name: 'Ayoub LAMGHARI', role: 'Junior civil engineer', focus: 'Construction & technical coordination', group: 'Engineering & project delivery',
      bio: [
        'Civil engineer graduated from ESTEM, specialising in buildings, public works and infrastructure, with practical experience in construction monitoring, structural works and technical quality control.',
        'A field-oriented background developed through infrastructure and residential projects, complemented by expertise in construction materials, structural analysis and multidisciplinary site coordination.',
      ],
    },
    {
      slug: 'lina-bouharaoui', name: 'Lina BOUHARAOUI', role: 'Interior design manager', focus: 'Interior architect', group: 'Interior design',
      bio: [
        'Interior architect graduated from Art’Com Sup Casablanca, with a multidisciplinary background combining interior architecture, creative design and spatial development. An approach centred on the relationship between identity, functionality, materials and user experience, overseeing interior design development from initial concept to detailed design and execution coordination.',
      ],
    },
    {
      slug: 'fatima-zahra-manie', name: 'Fatima Zahra MANIE', role: 'Junior interior designer', focus: 'Design & development', group: 'Interior design',
      bio: [
        'Interior designer with practical experience in spatial design, concept development, technical drawings and 3D visualisation.',
        'A creative and detail-oriented approach combining functionality, aesthetics and material sensitivity, contributing to the development of interior environments from initial concept to technical documentation and execution coordination.',
      ],
    },
    {
      slug: 'martin-noguera', name: 'Martín NOGUERA', role: 'Architect', focus: 'Architectural design & development', group: 'Architectural design',
      bio: [
        'Spanish architect combining architectural design expertise with Building Information Modelling (BIM), digital project development and technical coordination. Responsible for managing BIM methodologies, coordinating multidisciplinary digital models and ensuring consistency between architectural design, engineering information and construction documentation throughout project development.',
      ],
    },
    {
      slug: 'ahmed-bikjdaouen', name: 'Ahmed BIKJDAOUEN', role: 'Architect', focus: 'Architectural design & development', group: 'Architectural design',
      bio: [
        'Architect trained at the Escuela Técnica Superior de Arquitectura de Sevilla (Universidad de Sevilla), with professional experience in architectural environments across Spain and Morocco. Awarded joint First Prize for the Best Final Architecture Project at ETSAS in 2025. A design approach combining architectural research, spatial quality, contextual sensitivity and contemporary architectural expression.',
      ],
    },
    {
      slug: 'kawtar-ardouni', name: 'Kawtar ARDOUNI', role: 'Architectural technician', focus: 'Technical coordination', group: 'Architectural design',
      bio: [
        'Supporting architectural and technical project development through construction drawings, detailed documentation and coordination of execution information.',
        'A role focused on technical precision, design consistency and construction feasibility.',
      ],
    },
  ] as Person[],
  structureLead: ['A multidisciplinary structure', 'A coordinated approach'],
  chart: {
    direction: { label: 'Executive leadership', name: 'Charif BOUHARAOUI', role: 'Founder & managing director' },
    columns: [
      {
        label: 'Engineering & project delivery', sub: 'AMO / OPC',
        people: [{ name: 'El Mehdi JAHID', role: 'Senior civil engineer' }, { name: 'Ayoub LAMGHARI', role: 'Junior civil engineer' }],
      },
      {
        label: 'Architecture & design', sub: 'Architecture',
        people: [{ name: 'Martín NOGUERA', role: 'Architect — design & development / BIM Manager' }, { name: 'Ahmed BIKJDAOUEN', role: 'Architect — architectural design & development' }],
      },
      {
        label: 'Architecture & design', sub: 'Interior design',
        people: [{ name: 'Lina BOUHARAOUI', role: 'Interior design manager' }, { name: 'Fatima Zahra MANIE', role: 'Junior interior designer' }],
      },
      {
        label: 'Technical & site operations', sub: '',
        people: [{ name: 'Badr MIMOUNI', role: 'BET technician · Technical coordination' }, { name: '5 site agents', role: 'Field operations' }],
      },
    ],
    // Node shared by the Architecture and Interior design sub-teams (brochure p. 12).
    shared: { label: 'Architecture & design', name: 'Kawtar ARDOUNI', role: 'Architectural drafter' } as { label: string; name: string; role: string } | undefined,
    missions: { label: 'AMO & OPC missions', text: 'Engineering-led coordination with architecture & interior design' },
    result: { label: 'Integrated project delivery', text: 'Strategy · Design · Engineering · Execution' },
  },
  structureBody: [
    'BOHARCHI GROUP operates through an integrated organisation bringing together architects, civil engineers, interior designers and technical site personnel under a unified direction.',
    'AMO and OPC missions are led by the engineering team in close collaboration with the architecture and interior design departments, ensuring consistency between design intent, technical requirements, budget and construction delivery.',
    'Supported by dedicated drafting resources, technical coordination and on-site agents, this structure ensures continuity between design development, decision-making and project execution. Our strategic partnerships further extend our architectural and engineering capabilities, allowing us to mobilise specialist expertise according to the scale and complexity of each project.',
  ],
  closing: ['One direction', 'Complementary expertise', 'Coordinated delivery'],
};

/* ───────────────────────── B · EXPERTISE ───────────────────────── */

export const managementDeProjet = {
  code: 'B.01',
  title: 'Project management',
  lead: ['From investment strategy', 'To operational delivery'],
  body: [
    'Our Project Management department represents the interests of investors, developers and asset owners throughout the entire development process. From initial feasibility to final handover, we coordinate architectural, technical, financial and operational requirements, providing the client with a clear understanding of project progress, risks and critical decisions.',
    'Our multidisciplinary team combines engineering, architecture and on-site expertise to anticipate challenges, optimise resources and maintain control over project objectives.',
  ],
  quote: ['Your investment', 'Our responsibility to protect it.'],
  servicesTitle: 'Integrated services structure',
  servicesLead: 'A coordinated owner-side approach from strategic definition to construction delivery',
  hub: { title: 'Project management', text: 'Single point of coordination representing the client’s interests' },
  services: [
    { title: 'Owner’s representation & AMO', items: ['Feasibility and programming', 'Investment strategy support', 'Consultant selection', 'Decision-making assistance', 'Contractual monitoring'] },
    { title: 'Design management', items: ['Multidisciplinary coordination', 'Design reviews and approvals', 'Interface management', 'Value engineering', 'Operator requirements integration'] },
    { title: 'Cost & planning management', items: ['Budget development', 'Tender analysis', 'Master planning', 'Critical path monitoring', 'Change and payment review'] },
    { title: 'Construction management & OPC', items: ['Site coordination', 'Progress monitoring', 'Quality follow-up', 'Construction sequencing', 'Handover and snagging'] },
  ] as Group[],
  result: { label: 'Outcome', text: 'Clear governance · Controlled delivery · Better decisions · Reduced risk' },
  indicatorsTitle: 'Our project control indicators',
  indicators: [
    { title: 'Cost', text: 'Budget & commitment' },
    { title: 'Time', text: 'Programme & milestones' },
    { title: 'Quality', text: 'Standards & conformity' },
    { title: 'Safety', text: 'HSE monitoring' },
    { title: 'Risk', text: 'Anticipation & mitigation' },
    { title: 'Scope', text: 'Requirements & changes' },
  ] as Item[],
};

export const architectureDesign = {
  code: 'B.02',
  title: 'Architecture & design',
  lead: ['Design with purpose', 'Build with precision'],
  body: [
    'Our Architecture & Design department develops architectural and interior environments that respond to the ambitions of our clients, the identity of each project and the needs of its future users.',
    'Combining architectural creativity, technical expertise and a strong understanding of construction, our team develops solutions that balance spatial quality, functionality, economic feasibility and long-term performance.',
    'From initial concept to detailed design and construction follow-up, our integrated approach maintains continuity between design intent and built reality.',
  ],
  approachTitle: 'One coordinated design approach',
  approach: [
    { title: 'Architecture', items: ['Concept & spatial planning', 'Building form & façade development', 'Detailed design & documentation', 'Architectural site follow-up'] },
    { title: 'Interior design', items: ['Interior concepts & guest experience', 'Space planning & lighting intent', 'Materials, finishes & FF&E', 'Fit-out details & site follow-up'] },
  ] as Group[],
  shared: { label: 'Shared design & technical resources', text: 'BIM management · Drafting · Visualisation · Engineering coordination' },
  coordinated: { label: 'Coordinated design delivery', text: 'Identity · Functionality · Buildability · Operational performance' },
  domainsTitle: 'Our fields of intervention',
  domains: [
    { title: 'Architectural design', text: 'Development of architectural solutions responding to context, programme, identity and construction requirements.', items: ['Feasibility & architectural programming', 'Concept design', 'Spatial and volumetric development', 'Detailed architectural design', 'Construction documentation', 'Architectural site follow-up'], image: 'conception-architecturale' },
    { title: 'Interior architecture & design', text: 'Creation of functional and distinctive interior environments adapted to their users and operational requirements.', items: ['Interior concepts & creative direction', 'Space planning', 'Materials & finishes', 'Architectural lighting', 'FF&E selection', 'Interior fit-out coordination'], image: 'design-interieur' },
    { title: 'Façade & envelope design', text: 'Development of building envelopes integrating architectural identity, environmental performance and constructive feasibility.', items: ['Façade concepts', 'Material and cladding strategies', 'Curtain wall design coordination', 'Ventilated façade systems', 'Architectural detailing', 'Technical interface coordination'], image: 'facades-enveloppes' },
    { title: 'Product & furniture design', text: 'Design of bespoke furniture, architectural objects and integrated elements that reinforce the identity of each project.', items: ['Custom furniture design', 'Integrated joinery', 'Decorative objects', 'Material and assembly studies', 'Manufacturing drawings', 'Prototype development'], image: 'design-mobilier' },
    { title: 'BIM & digital design', text: 'Digital methodologies supporting design development, technical integration and multidisciplinary collaboration.', items: ['BIM management', 'Architectural modelling', 'Multidisciplinary model coordination', 'Clash detection', 'Technical documentation', 'Architectural visualisation'], image: 'bim' },
  ],
  methodTitle: 'Our design methodology',
  method: [
    { n: '01', title: 'Understand', text: 'We listen to your ambitions, study the site and define the programme and constraints.' },
    { n: '02', title: 'Conceptualise', text: 'We shape the project’s identity, spatial organisation and architectural expression.' },
    { n: '03', title: 'Develop', text: 'We refine materials, structure and building systems with cost in mind.' },
    { n: '04', title: 'Coordinate', text: 'We align BIM models, engineering interfaces and technical documentation.' },
    { n: '05', title: 'Detail', text: 'We prepare construction details, specifications and tender documentation.' },
    { n: '06', title: 'Follow through', text: 'We review site progress, samples and mock-ups to maintain the design intent.' },
  ] as Step[],
  principlesTitle: 'Our design principles',
  principlesText: 'We balance architectural identity, functionality, materiality, buildability, value and durability. Every design decision serves a purpose, creating spaces that are distinctive, technically sound and built to last.',
  principles: [
    { title: 'Identity', text: 'Distinctive architectural expression.' },
    { title: 'Functionality', text: 'Spaces designed around their purpose.' },
    { title: 'Materiality', text: 'Considered materials and details.' },
    { title: 'Buildability', text: 'Technically achievable solutions.' },
    { title: 'Value', text: 'Design aligned with investment objectives.' },
    { title: 'Durability', text: 'Long-term performance and adaptability.' },
  ] as Item[],
  deliverablesTitle: 'Typical deliverables',
  deliverablesHead: ['Design phase', 'Typical deliverables'],
  deliverables: [
    ['01', 'Feasibility', 'Site analysis, programme, preliminary studies'],
    ['02', 'Concept', 'Sketches, moodboards, layouts, 3D perspectives'],
    ['03', 'Design development', 'Plans, sections, elevations, material palettes'],
    ['04', 'Technical design', 'BIM models, details, specifications'],
    ['05', 'Tender', 'Drawings, schedules, technical documents'],
    ['06', 'Construction', 'Design reviews, material reviews, site reports'],
    ['07', 'Handover', 'Architectural inspections, snagging support'],
  ],
  documentationTitle: 'Visual documentation',
  documentationText: 'From conceptual sketches to detailed construction drawings and BIM models, our visual documentation makes complex design information clear and accessible, facilitating decision-making, technical coordination and accurate execution.',
  documentation: [
    { title: 'Concept sketches', text: 'Spatial ideas & design intent' },
    { title: 'Architectural plans', text: 'Layouts, circulation & use' },
    { title: 'Sections & elevations', text: 'Volume, levels & proportions' },
    { title: 'Construction details', text: 'Assemblies & technical interfaces' },
    { title: 'Materials & FF&E', text: 'Finishes, furniture & specifications' },
    { title: 'BIM models', text: 'Coordinated digital information' },
  ] as Item[],
};

export const ingenierie = {
  code: 'B.03',
  title: 'Engineering',
  lead: ['Engineering complexity', 'Delivering certainty'],
  body: [
    'Our Engineering department combines civil engineering, technical studies and multidisciplinary coordination to develop reliable, efficient and buildable solutions.',
    'Working closely with our architecture and project management teams, and supported by our specialist engineering partners, we address technical challenges from initial feasibility through detailed studies and construction.',
    'Our approach balances structural integrity, building performance, construction costs and long-term operational requirements, ensuring that technical decisions support the overall objectives of each investment.',
  ],
  integratedTitle: 'Integrated technical expertise',
  integrated: [
    { title: 'Structural & civil engineering', items: ['Foundations and geotechnics', 'Concrete and steel structures', 'Civil works and infrastructure'] },
    { title: 'Building engineering', items: ['HVAC and plumbing', 'Electrical systems', 'Fire protection coordination'] },
    { title: 'Infrastructure & development', items: ['Roads and utilities', 'Water infrastructure', 'Renewable energy development'] },
  ] as Group[],
  coordination: { label: 'Multidisciplinary technical coordination', text: 'Engineering partners · BIM · Architecture · Project management' },
  solutions: { label: 'Coordinated engineering solutions', text: 'Safety · Performance · Buildability · Value' },
  domainsTitle: 'Our fields of intervention',
  domains: [
    { title: 'Structural & civil engineering', text: 'Development of structural solutions adapted to architectural requirements, ground conditions and construction constraints.', items: ['Foundation studies', 'Reinforced concrete structures', 'Steel structures', 'Structural analysis and dimensioning', 'Structural rehabilitation', 'Construction methodologies'], image: 'structures' },
    { title: 'Mechanical, electrical & plumbing', text: 'Development and coordination of technical building systems supporting comfort, safety and operational efficiency.', items: ['HVAC systems', 'Plumbing and drainage', 'Electrical distribution', 'Fire protection systems', 'Building automation', 'Technical equipment coordination'], image: 'fluides' },
    { title: 'Infrastructure & civil works', text: 'Technical development of infrastructure supporting buildings, urban environments and industrial developments.', items: ['Roads and external works', 'Utility networks', 'Earthworks', 'Stormwater management', 'Infrastructure feasibility', 'Technical coordination'], image: 'infrastructures' },
    { title: 'Renewable energy development', text: 'Project development and technical studies supporting resource efficiency and sustainable infrastructure.', items: ['Renewable energy project development', 'Energy performance studies', 'Technical and economic feasibility', 'Energy optimisation', 'Environmental constraints assessment', 'Sustainable technical solutions'], image: 'energies-renouvelables' },
    { title: 'Technical consultancy & value engineering', text: 'Assessment and optimisation of technical solutions to improve project performance and reduce unnecessary expenditure.', items: ['Technical audits', 'Constructability reviews', 'Alternative technical solutions', 'Material optimisation', 'Engineering cost analysis', 'Technical risk assessment'], image: 'conseil-technique' },
  ],
  methodTitle: 'Our engineering methodology',
  methodText: 'We approach engineering as a decision-making process, not simply a calculation exercise. Each technical solution is evaluated against the project’s architectural, financial, environmental and operational requirements.',
  methodLead: 'A clear process for turning technical complexity into coordinated, buildable solutions.',
  method: [
    { n: '01', title: 'Assess', text: 'Understand the site, requirements and technical constraints.' },
    { n: '02', title: 'Analyse', text: 'Evaluate performance requirements and identify potential risks.' },
    { n: '03', title: 'Design', text: 'Develop and dimension appropriate engineering solutions.' },
    { n: '04', title: 'Optimise', text: 'Compare alternatives, costs, materials and construction methods.' },
    { n: '05', title: 'Coordinate', text: 'Resolve interfaces between architecture, structure and building systems.' },
    { n: '06', title: 'Verify', text: 'Review technical deliverables and monitor implementation.' },
  ] as Step[],
  methodClosing: 'A structured path from technical assessment to verified implementation.',
  principlesTitle: 'Our engineering principles',
  principlesText: 'Our engineering principles combine technical precision, safety and performance with economic and environmental responsibility. Every solution is developed with long-term reliability and project value in mind.',
  principles: [
    { title: 'Safety', text: 'Structural integrity and technical reliability.' },
    { title: 'Performance', text: 'Systems designed around measurable requirements.' },
    { title: 'Precision', text: 'Rigorous calculations and technical documentation.' },
    { title: 'Integration', text: 'Coordinated engineering across all disciplines.' },
    { title: 'Optimisation', text: 'Efficient use of materials and financial resources.' },
    { title: 'Sustainability', text: 'Responsible resource use and long-term performance.' },
  ] as Item[],
  deliverablesTitle: 'Typical deliverables',
  deliverablesHead: ['Project phase', 'Typical deliverables'],
  deliverables: [
    ['01', 'Feasibility', 'Technical assessments, preliminary studies, feasibility reports'],
    ['02', 'Preliminary design — APS', 'Engineering concepts, preliminary dimensioning, technical options'],
    ['03', 'Detailed design — APD', 'Calculation reports, developed technical plans, equipment selection'],
    ['04', 'Technical coordination', 'Coordinated drawings, BIM models, interface reports'],
    ['05', 'Tender — DCE', 'Technical specifications, quantities, cost estimates, tender drawings'],
    ['06', 'Execution — EXE', 'Detailed engineering drawings, reinforcement plans, installation schematics'],
    ['07', 'Construction', 'Technical reviews, inspection reports, material assessments'],
    ['08', 'Handover', 'Testing and commissioning records, as-built documentation review'],
  ],
  africa: {
    title: 'Engineering across Africa',
    lead: 'Engineering beyond buildings',
    body: [
      'BOHARCHI GROUP extends its project development capabilities to infrastructure, renewable energy and water projects across Africa.',
      'Combining technical expertise, strategic partnerships and project management, we support the identification, feasibility assessment and development of investment opportunities addressing the continent’s growing infrastructure and resource requirements.',
    ],
  },
};

export const methodologie = {
  code: 'B.04',
  title: 'Project methodology',
  lead: ['Complex projects', 'Clear processes', 'Controlled delivery'],
  intro: 'Every project begins with understanding the client’s ambitions, constraints and investment objectives. Our methodology brings together architectural, technical, financial and operational considerations within a structured development process. Each phase is supported by coordinated studies, clearly defined responsibilities and key validation milestones. By anticipating challenges and maintaining continuity between design and execution, we help our clients make informed decisions, reduce uncertainty and retain control over their projects from initial investment to operational delivery.',
  methodTitle: 'Our methodology',
  methodText: 'Our integrated methodology brings project management, architecture and engineering together throughout the development process. Each phase is structured around clear objectives, coordinated deliverables and client validation milestones, maintaining continuity between strategic decisions and project execution.',
  stages: [
    { n: '01', title: 'Feasibility', text: 'Assess the site, investment objectives and project viability.', check: 'Investment decision' },
    { n: '02', title: 'Project definition', text: 'Establish the brief, scope, budget, programme and responsibilities.', check: 'Brief & baseline approval' },
    { n: '03', title: 'Design & engineering', text: 'Develop and coordinate the design, technical studies and cost plan.', check: 'Design approval' },
    { n: '04', title: 'Procurement', text: 'Prepare tender packages, compare offers and support appointments.', check: 'Contract award' },
    { n: '05', title: 'Construction', text: 'Coordinate progress, quality, cost, interfaces and changes on site.', check: 'Readiness for reception' },
    { n: '06', title: 'Handover & close-out', text: 'Coordinate testing, snagging, records and transition to operation.', check: 'Client acceptance' },
  ] as Step[],
  continuousLabel: 'Continuous across all stages',
  continuous: [
    { title: 'Project management', text: 'Programme · Cost · Risk' },
    { title: 'Architecture & design', text: 'Design intent · User needs' },
    { title: 'Engineering', text: 'Feasibility · Coordination' },
  ] as Item[],
  methodClosing: 'One coordinated process — from the first decision to operational readiness.',
  lifecycleTitle: 'Project lifecycle',
  lifecycleText: 'From feasibility to operational handover, our project lifecycle establishes a clear progression of responsibilities, deliverables and validation milestones, keeping the client’s investment objectives at the centre of every decision.',
  lifecycleCenter: { title: 'Project lifecycle', text: 'Investment to operation' },
  lifecycle: [
    { n: '01', title: 'Feasibility', items: ['Site analysis & technical constraints', 'Initial budget & development potential', 'Technical and economic feasibility'], check: 'Informed investment decision' },
    { n: '02', title: 'Project definition', items: ['Project brief & programme', 'Budget & master schedule', 'Consultant scope & responsibilities'], check: 'Approved project baseline' },
    { n: '03', title: 'Design & engineering', items: ['Architecture & interior design', 'Engineering studies & BIM coordination', 'Design reviews & value engineering'], check: 'Coordinated design package' },
    { n: '04', title: 'Procurement', items: ['Tender documentation', 'Technical & financial offer analysis', 'Contractor selection assistance'], check: 'Client-approved appointments' },
    { n: '05', title: 'Construction', items: ['OPC & multidisciplinary coordination', 'Progress, cost & quality monitoring', 'Technical reviews & change management'], check: 'Readiness for reception' },
    { n: '06', title: 'Handover & operation', items: ['Testing & commissioning coordination', 'Reception & snagging follow-up', 'As-built & operational document review'], check: 'Client acceptance & handover' },
  ],
  lifecycleFeedback: 'Lessons learned inform future projects.',
  decisionTitle: 'Our decision-making process',
  decisionText: 'Our decision-making process transforms project issues into clear, evaluated options. By analysing implications, comparing alternatives and structuring client validation, we support timely decisions that remain aligned with technical, financial and operational objectives.',
  decision: [
    { n: '01', title: 'Identify', text: 'Recognise the issue, constraint or opportunity that requires a decision.' },
    { n: '02', title: 'Analyse', text: 'Clarify context, causes, constraints, risks and project implications.' },
    { n: '03', title: 'Develop options', text: 'Formulate realistic alternatives with clear technical responses.' },
    { n: '04', title: 'Evaluate', text: 'Compare impacts on cost, time, quality, risk and operational performance.' },
    { n: '05', title: 'Recommend', text: 'Present the preferred option with its rationale, trade-offs and required client validation.' },
    { n: '06', title: 'Implement & monitor', text: 'Translate the validated decision into coordinated actions, updated documents and implementation instructions. Then monitor execution, verify outcomes and capture feedback to inform the next decision cycle.' },
  ] as Step[],
  decisionValidation: { label: 'Client decision gate', text: 'Validated options · Transparent implications' },
  decisionCriteria: { label: 'Decision criteria', items: ['Technical feasibility', 'Budget and schedule impact', 'Quality and performance', 'Risk and constructability'] },
  decisionDeliverable: { label: 'Client output', text: 'Clear options · visible consequences · documented recommendation · traceable validation · aligned action plan' },
  continuousMgmtTitle: 'Continuous project management',
  continuousMgmtText: 'Throughout the project lifecycle, continuous management activities maintain alignment between programme, cost, quality, risk and client objectives. This ongoing control ensures that decisions remain connected to delivery realities at every stage.',
  continuousMgmtCenter: { title: 'Project control', text: 'Continuous oversight across the full development and delivery process' },
  activities: [
    { title: 'Planning', text: 'Programme control, sequencing and milestone management.' },
    { title: 'Coordination', text: 'Alignment of architecture, engineering and delivery teams.' },
    { title: 'Cost control', text: 'Budget tracking, commitments and cost impact assessment.' },
    { title: 'Client interface', text: 'Validation, arbitration and alignment with objectives.' },
    { title: 'Reporting', text: 'Clear progress visibility, issue tracking and decision support.' },
    { title: 'Quality & risk', text: 'Quality assurance, technical reviews and risk anticipation.' },
  ] as Item[],
  activitiesClosing: 'These activities continue throughout feasibility, design development, tendering, construction and handover. They ensure continuity between strategic objectives, technical decisions and operational delivery.',
  valueTitle: 'Value for the client',
  valueText: 'Our methodology gives clients greater clarity, stronger control and better coordination throughout the development process. The result is a project that is easier to manage, less exposed to avoidable risks and more consistent with its original objectives.',
  benefitsLabel: 'What the client gains',
  benefitsLead: 'More clarity, better control and stronger alignment between vision and delivery.',
  benefits: [
    { title: 'Clear decision-making', text: 'Structured information and evaluated options enable faster, more informed client decisions.' },
    { title: 'Time visibility', text: 'Milestones, critical issues and progress remain visible throughout the project lifecycle.' },
    { title: 'Cost control', text: 'Budget implications are identified early, supporting better allocation of resources and fewer avoidable costs.' },
    { title: 'Reduced risk', text: 'Issues are anticipated, assessed and managed before they become critical project problems.' },
    { title: 'Better coordination', text: 'Architecture, engineering and delivery teams remain aligned around shared objectives and responsibilities.' },
    { title: 'Controlled delivery', text: 'The project progresses with clearer governance, stronger traceability and greater confidence in the outcome.' },
  ] as Item[],
};

export const gouvernance = {
  code: 'B.05',
  title: 'Governance & reporting',
  lead: ['Clear governance', 'Accountable delivery'],
  body: [
    'Effective governance relies on clearly defined responsibilities, reliable information and timely decisions. BOHARCHI GROUP establishes a structured management framework connecting investors, consultants, contractors and operators throughout project development.',
    'Through continuous monitoring, coordinated communication and transparent reporting, we provide clients with the visibility needed to understand project performance, anticipate challenges and maintain control over their investment.',
  ],
  structureTitle: 'Project governance structure',
  structureText: 'Acting as a central coordination interface, we connect project stakeholders, facilitate information exchange and support client decisions while respecting the contractual responsibilities of each appointed party.',
  structure: {
    client: { title: 'Client / investor', text: 'Strategic direction & decision-making' },
    core: { title: 'BOHARCHI GROUP', text: 'Project governance & coordination', tags: 'Monitor · Evaluate · Recommend · Report' },
    parties: [
      { title: 'Architects & designers', text: 'Design' },
      { title: 'Engineers & consultants', text: 'Technical studies' },
      { title: 'Contractors & suppliers', text: 'Execution' },
      { title: 'Operators & end users', text: 'Operational needs' },
    ] as Item[],
    shared: { title: 'Shared information & project controls', text: 'Programme · Budget · Quality · Risk · Decisions' },
    outcome: 'Coordinated project delivery',
  },
  principlesTitle: 'Our governance principles',
  principlesText: 'Our governance principles promote transparency, responsibility and collaboration, ensuring that project information and decisions remain aligned with the client’s interests.',
  principles: [
    { title: 'Transparency', text: 'Clear and accessible project information.' },
    { title: 'Accountability', text: 'Clearly defined roles and responsibilities.' },
    { title: 'Communication', text: 'Structured information exchange.' },
    { title: 'Traceability', text: 'Documented actions and decisions.' },
    { title: 'Independence', text: 'Objective advice protecting client interests.' },
    { title: 'Alignment', text: 'Shared objectives across all disciplines.' },
  ] as Item[],
  reportingTitle: 'Reporting methodology',
  reportingText: 'Reporting transforms project information into actionable intelligence. By identifying deviations, highlighting risks and tracking decisions, we help clients understand not only where the project stands, but what needs to happen next.',
  reportingCenter: { title: 'Project intelligence', text: 'Continuous reporting' },
  reporting: [
    { n: '01', title: 'Collect', text: 'Project information' },
    { n: '02', title: 'Verify', text: 'Validate the data' },
    { n: '03', title: 'Analyse', text: 'Identify deviations' },
    { n: '04', title: 'Report', text: 'Communicate findings' },
    { n: '05', title: 'Decide', text: 'Agree on actions' },
    { n: '06', title: 'Follow up', text: 'Monitor resolution' },
  ] as Step[],
  toolsTitle: 'Our management & reporting tools',
  toolsText: 'We implement digital management solutions adapted to the scale, complexity and information requirements of each project. From NFC-enabled site monitoring to BIM coordination and cloud-connected dashboards, our technologies connect field observations, technical documentation and management information, providing clients with greater visibility, traceability and control throughout project development.',
  tools: [
    { title: 'Executive dashboard', text: 'Project performance, KPIs, milestones and decisions.' },
    { title: 'Master programme', text: 'Milestones, dependencies and critical path monitoring.' },
    { title: 'Financial monitoring', text: 'Budgets, commitments and forecast expenditure.' },
    { title: 'Risk & action registers', text: 'Risks, actions, owners and resolution deadlines.' },
    { title: 'Site progress reports', text: 'Site observations, photos and construction progress.' },
    { title: 'Deliverable & decision trackers', text: 'Submissions, reviews and outstanding approvals.' },
  ] as Item[],
  frequencyTitle: 'Reporting frequency',
  frequencyText: 'Reporting frequency and communication channels are established according to the scale, complexity and operational requirements of each assignment.',
  frequencyHead: ['Frequency', 'Communication & deliverables'],
  frequency: [
    ['Daily', 'Site observations and critical issues.'],
    ['Weekly', 'Progress reports, coordination meetings and action logs.'],
    ['Monthly', 'Executive dashboard, financial status and programme review.'],
    ['Key milestones', 'Design reviews, technical assessments and validation packages.'],
    ['As required', 'Risk alerts, change requests and decision notes.'],
    ['Handover', 'Final reports, outstanding reserves and documentation status.'],
  ],
  raciTitle: 'Responsibility management — RACI',
  raciText: 'Clear responsibilities reduce ambiguity and improve collaboration. Our responsibility matrices define who acts, who validates, who contributes and who needs to remain informed throughout the project.',
  raciLegend: [
    { title: 'R', text: 'Responsible', note: 'Performs the task.' },
    { title: 'A', text: 'Accountable', note: 'Owns the outcome.' },
    { title: 'C', text: 'Consulted', note: 'Provides expertise.' },
    { title: 'I', text: 'Informed', note: 'Receives information.' },
  ],
  raciHead: ['Activity', 'Client', 'BOHA', 'Architect', 'BET', 'Contractor'],
  raci: [
    ['Project objectives', 'A', 'R', 'C', 'C', 'I'],
    ['Project programme', 'A', 'R', 'C', 'C', 'I'],
    ['Architectural studies', 'C', 'C', 'A/R', 'C', 'I'],
    ['Engineering studies', 'I', 'C', 'C', 'A/R', 'I'],
    ['Project coordination', 'I', 'A/R', 'C', 'C', 'C'],
    ['Budget approval', 'A', 'R', 'C', 'C', 'I'],
    ['Construction execution', 'I', 'C', 'C', 'C', 'A/R'],
    ['Progress reporting', 'I', 'A/R', 'C', 'C', 'C'],
    ['Final acceptance', 'A', 'R', 'C', 'C', 'C'],
  ],
  raciNote: 'Indicative matrix — adapted to contractual appointments and statutory responsibilities. A/R = Accountable and Responsible. BET = Engineering consultancy.',
  escalationTitle: 'Escalation & issue management',
  escalationText: 'Issues are resolved at the appropriate level of responsibility. When a matter affects investment objectives, contractual commitments or major project milestones, it is escalated with evaluated options and clear recommendations.',
  escalation: [
    { n: '01', title: 'Operational level', text: 'Routine coordination and site issues.' },
    { n: '02', title: 'Technical level', text: 'Engineering and design resolution.' },
    { n: '03', title: 'Management level', text: 'Cost, time and contractual impacts.' },
    { n: '04', title: 'Client decision', text: 'Strategic and investment approvals.' },
  ] as Step[],
};

/* ───────────────────────── C · EXPERIENCE ───────────────────────── */

export const references = {
  code: 'C.01',
  title: 'Track record',
  lead: ['Experience across disciplines', 'Expertise beyond boundaries'],
  body: [
    'BOHARCHI GROUP brings together multidisciplinary experience in architecture, engineering and project management across Europe and Africa.',
    'From luxury hospitality and residential developments to complex building systems and infrastructure, our collective expertise is grounded in practical experience, technical problem-solving and coordinated project delivery.',
  ],
  sectorsTitle: 'Sectors of experience',
  sectors: [
    { title: 'Hospitality', text: 'Hotels, resorts & leisure facilities' },
    { title: 'Real estate', text: 'Residential & mixed-use developments' },
    { title: 'Commercial', text: 'Offices & retail environments' },
    { title: 'Industrial', text: 'Industrial & technical facilities' },
    { title: 'Healthcare', text: 'Hospitals & medical facilities' },
    { title: 'Infrastructure', text: 'Civil works, energy & water' },
  ] as Item[],
  quote: 'Experience is measured not only by what has been built, but by the complexity of the challenges resolved.',
};

export const projets = {
  code: 'C.02',
  title: 'Selected projects',
  lead: ['Proven expertise', 'Built experience'],
  body: 'BOHARCHI GROUP draws on the collective experience of its multidisciplinary team, encompassing 40+ project references and multiple technical development programmes across four continents. Combining international experience with expertise in architecture, engineering and project management, our selected references demonstrate our ability to address complex design requirements, coordinate technical disciplines and manage demanding project environments.',
  currentTitle: 'Current projects',
  currentText: 'BOHARCHI GROUP is currently involved in major hospitality developments across Morocco, bringing multidisciplinary expertise to luxury hotels, resort developments and renovation projects.',
  currentFigures: [
    { value: '04', label: 'Current project references' },
    { value: '03', label: 'Cities' },
    { value: '100%', label: 'Hospitality sector' },
  ],
  registerTitle: 'Project references',
  figuresText: 'BOHARCHI GROUP combines international experience, multidisciplinary expertise and a growing network of strategic partners. These figures reflect our collective capabilities and our ability to mobilise the right resources for projects of varying scale and complexity.',
};

export const figures = [
  { value: 40, suffix: '+', pad: 2, label: 'Project & programme references' },
  { value: 14, suffix: '', pad: 2, label: 'Team members' },
  { value: 4, suffix: '', pad: 2, label: 'Continents' },
  { value: 6, suffix: '', pad: 2, label: 'Fields of expertise' },
  { value: 10, suffix: '+', pad: 2, label: 'Sectors of experience' },
  { value: 12, suffix: '+', pad: 2, label: 'Strategic partners' },
];

export const expertiseTechnique = {
  code: 'C.03',
  title: 'Technical expertise',
  lead: ['Technical intelligence', 'Constructive precision'],
  body: [
    'BOHARCHI GROUP combines architectural understanding with engineering expertise to develop technically reliable, buildable and economically optimised solutions.',
    'Our multidisciplinary approach bridges the gap between design ambition and construction reality.',
  ],
  portfolioTitle: 'Technical portfolio',
  portfolioText: 'Every technical solution is developed with consideration for performance, material efficiency, constructability and long-term operational requirements.',
  portfolio: [
    { title: 'Façade & envelope', text: 'Complex façades, cladding and glazing systems.' },
    { title: 'Construction details', text: 'Material interfaces, assemblies and execution details.' },
    { title: 'BIM & parametric design', text: 'Complex geometry and multidisciplinary modelling.' },
    { title: 'Structural systems', text: 'Concrete, steel and structural optimisation.' },
    { title: 'Building systems', text: 'MEP integration and technical interfaces.' },
    { title: 'Bespoke interiors', text: 'Custom furniture, finishes and architectural fittings.' },
  ] as Item[],
  drawings: [
    { title: 'Multidisciplinary coordination', image: 'coordination-pluridisciplinaire' },
    { title: 'Complex geometry', image: 'geometrie-complexe' },
    { title: 'Façade engineering', image: 'ingenierie-facades' },
    { title: 'Interior detailing', image: 'details-amenagement' },
  ],
};

export const chantier = {
  code: 'C.04',
  title: 'Site management',
  menuTitle: 'Site management',
  lead: ['Presence on site', 'Control in execution'],
  body: 'BOHARCHI GROUP maintains a direct connection between design decisions and construction activities through active site management, technical coordination and continuous monitoring. Our approach focuses on anticipating difficulties, resolving technical interfaces and protecting the client’s objectives throughout construction.',
  siteTitle: 'On-site expertise',
  siteText: 'Every site observation feeds a structured process of assessment, coordination and follow-up, ensuring that identified issues are documented, assigned and monitored until resolution.',
  site: [
    { title: 'Site supervision', text: 'Construction monitoring and field inspections.' },
    { title: 'Technical coordination', text: 'Coordination between contractors and consultants.' },
    { title: 'Progress monitoring', text: 'Programme tracking and milestone control.' },
    { title: 'Quality control', text: 'Workmanship, materials and conformity monitoring.' },
    { title: 'HSE monitoring', text: 'Monitoring health, safety and environmental requirements.' },
    { title: 'Problem-solving', text: 'Technical issue resolution and corrective actions.' },
  ] as Item[],
};

export const pourquoi = {
  code: 'C.05',
  title: 'Why BOHARCHI?',
  lead: ['More than expertise', 'A commitment to your investment'],
  body: 'BOHARCHI GROUP brings together strategic vision, architectural intelligence and technical expertise within a single management framework. Our approach goes beyond conventional consultancy. We anticipate challenges, challenge unnecessary complexity and support informed decisions that protect the client’s investment.',
  distinctTitle: 'What makes us different',
  distinct: [
    { title: 'Integrated expertise', text: 'Architecture, engineering and management working together.' },
    { title: 'Client interests', text: 'Independent advice focused on protecting your investment.' },
    { title: 'Proactive management', text: 'Identifying risks before they become costly problems.' },
    { title: 'Investment optimisation', text: 'Balancing cost, performance and long-term value.' },
    { title: 'International experience', text: 'Global expertise combined with local market understanding.' },
    { title: 'Digital intelligence', text: 'Connected technologies supporting informed decisions.' },
    { title: 'Operational understanding', text: 'Connecting design ambition with construction and operational realities.' },
    { title: 'Scalable resources', text: 'Expertise and resources adapted to each project’s complexity.' },
    { title: 'Direct accountability', text: 'Clear responsibilities and transparent communication.' },
  ] as Item[],
  valueTitle: 'The value we bring',
  value: [
    { n: '01', title: 'Greater clarity.', text: 'Better-informed investment decisions.' },
    { n: '02', title: 'Reduced uncertainty.', text: 'Earlier identification of risks and constraints.' },
    { n: '03', title: 'Stronger control.', text: 'Continuous visibility over cost, time and quality.' },
    { n: '04', title: 'Better coordination.', text: 'Fewer technical conflicts and avoidable delays.' },
    { n: '05', title: 'Long-term value.', text: 'Solutions aligned with operational and investment objectives.' },
  ] as Step[],
  network: 'BOHARCHI GROUP operates within an established network of international hospitality groups, investors, engineering consultancies, construction companies and specialist contractors. These professional relationships reinforce our multidisciplinary capabilities and our ability to coordinate complex projects.',
  logos: [
    { file: 'infracorp-barcelo', alt: 'Infracorp and Barceló Hotel Group' },
    { file: 'joussour-sococonsult', alt: 'Joussour and Sococonsult' },
    { file: 'patrick-genard', alt: 'Patrick Genard & Asociados' },
    { file: 'ventec-sampol-infrasys', alt: 'Ventec, Sampol and Infra Sys' },
    { file: 'martinez-otero-sabin-montero-abanda', alt: 'Martínez Otero, Sabin Montero and Abanda' },
    { file: 'isaba', alt: 'Isaba' },
    { file: 'poima', alt: 'Poima' },
    { file: 'rachi-built', alt: 'Rachi Built' },
    { file: 'tecnitas', alt: 'Tecnitas' },
  ],
};

export const contact = {
  code: 'C.06',
  title: 'Contact',
  lead: ['Your next ambition', 'Our next challenge'],
};
