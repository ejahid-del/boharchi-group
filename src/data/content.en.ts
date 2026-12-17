// Site content in English, translated from the BOHARCHI GROUP brochure (French).

export type Item = { title: string; text?: string };
export type Group = { title: string; text?: string; items: string[] };
export type Step = { n: string; title: string; text: string; check?: string };

export const cover = {
  tagline: 'Complexity is our field',
  sector: 'Luxury hospitality and complex developments',
  place: 'Casablanca, Morocco',
  span: 'From investment to operation',
  disciplines: [
    { title: 'Project management', text: 'Strategy, governance and delivery.' },
    { title: 'Architecture & Design', text: 'Identity, functionality, experience' },
    { title: 'Engineering', text: 'Feasibility, performance and technical excellence.' },
  ],
};

/* ───────────────────────── A · IDENTITY ───────────────────────── */

export const quiSommesNous = {
  code: 'A.01',
  title: 'Who we are',
  lead: ['Three disciplines', 'One vision'],
  body: [
    'BOHARCHI GROUP is an independent, multidisciplinary firm specialising in architecture, engineering and project management, based in Casablanca, Morocco.',
    'We bring together architects, engineers, interior architects and project management professionals to support investors, developers and asset owners throughout the development process, from initial feasibility to delivery and operation.',
    'Our approach combines architectural ambition, technical expertise and strategic oversight. By integrating these disciplines, we anticipate risks, optimise resources and transform complex challenges into structured, informed decisions.',
    'Specialising notably in hospitality and complex real estate developments, we place our clients’ interests at the heart of every assignment.',
  ],
  quote: ['A project’s success begins', 'with the quality of its decisions'],
};

export const vision = {
  code: 'A.02',
  title: 'Vision & philosophy',
  lead: ['Complexity demands clarity', 'Ambition demands rigour'],
  vision: [
    'To be a trusted multidisciplinary partner for complex real estate developments, combining architectural excellence, technical performance and strategic oversight.',
    'We believe that the true value of a project lies as much in its architectural expression as in its economic soundness, operational efficiency and long-term performance.',
  ],
  philosophy: [
    'We approach every project as an interconnected system. Architectural, technical, financial and operational decisions must remain consistent.',
    'Our methodology favours anticipation over reaction, coordination over fragmentation and informed decisions over assumptions.',
  ],
  values: [
    { title: 'Clarity', text: 'Structured, informed decisions.', icon: 'clarte' },
    { title: 'Anticipation', text: 'Identifying risks before they prove costly.', icon: 'anticipation' },
    { title: 'Integration', text: 'Connecting disciplines within a coherent process.', icon: 'integration' },
    { title: 'Responsibility', text: 'Defending the client’s interests and ensuring accountability.', icon: 'responsabilite' },
  ],
  closing: ['We do not simplify ambition', 'We simplify the path to achieving it'],
};

export const organisation = {
  code: 'A.03',
  title: 'Organisation',
  lead: ['An integrated structure', 'Extended expertise'],
  body: 'BOHARCHI GROUP draws on a multidisciplinary organisation combining in-house expertise and strategic partnerships in architecture and engineering.',
  root: {
    title: 'BOHARCHI GROUP',
    text: 'Multidisciplinary structure led by the founder',
    tags: 'Architecture · Engineering · Project management',
  },
  departments: [
    { title: 'Project management & owner’s representation (AMO)', text: 'Strategy, owner-side scheduling, coordination and reporting' },
    { title: 'Architecture & Design', text: 'Architectural concept, interior design, space planning and design coordination' },
    { title: 'Technical & execution team', text: '2 engineers · 1 technician · 5 site staff. Technical monitoring and on-site support' },
  ],
  internal: 'In-house structure',
  external: 'External partnerships',
  partnersTitle: 'Strategic partnerships',
  partners: [
    { name: 'JOUSSOUR', kind: 'Engineering consultancy (BET) + Engineering', text: 'Specialist studies · Technical design', note: 'Engineering support' },
    { name: 'RE STUDIO', kind: 'Architecture practice', text: 'Architectural concept · Design support', note: 'Architectural resources' },
  ],
};

export type Person = { slug: string; name: string; role: string; focus?: string; group?: string; bio: string[] };

export const equipe = {
  code: 'A.04',
  title: 'Leadership & team',
  lead: ['Expertise', 'from office to site'],
  people: [
    {
      slug: 'charif-bouharaoui', name: 'Charif BOUHARAOUI', role: 'Founder and managing director',
      bio: [
        'Architect holding a master’s degree from the Universitat Politècnica de Catalunya (UPC – BarcelonaTech), with more than nine years of international experience in architecture, project management and luxury hospitality.',
        'A multidisciplinary approach integrating architectural design, technical coordination, investment strategy and owner’s representation in Europe and Africa.',
      ],
    },
    {
      slug: 'el-mehdi-jahid', name: 'El Mehdi JAHID', role: 'Senior civil engineer', focus: 'Engineering & project development', group: 'Engineering & project delivery',
      bio: [
        'Civil engineer holding a master’s degree from the Université Grenoble Alpes, with more than eight years of experience in structures, construction management and multidisciplinary coordination.',
        'Solid technical experience in the healthcare, education, residential, industrial and infrastructure sectors, complemented by strategic project development in Africa in renewable energy, water infrastructure and civil engineering.',
      ],
    },
    {
      slug: 'ayoub-lamghari', name: 'Ayoub LAMGHARI', role: 'Junior civil engineer', focus: 'Construction & technical coordination', group: 'Engineering & project delivery',
      bio: [
        'Civil engineer, a graduate of ESTEM, specialising in building, public works and infrastructure, with practical experience of site supervision, structural works and technical quality control.',
        'Field experience gained on infrastructure and residential projects, complemented by expertise in construction materials, structural analysis and multidisciplinary site coordination.',
      ],
    },
    {
      slug: 'lina-bouharaoui', name: 'Lina BOUHARAOUI', role: 'Head of interior design', focus: 'Interior architect', group: 'Interior design',
      bio: [
        'Interior architect, a graduate of Art’Com Sup Casablanca, with a multidisciplinary background combining interior architecture, creative design and space planning. An approach centred on the relationships between identity, functionality, materials and user experience, leading interior design from initial concept to detailed design and coordination of execution.',
      ],
    },
    {
      slug: 'fatima-zahra-manie', name: 'Fatima Zahra MANIE', role: 'Junior interior designer', focus: 'Design & development', group: 'Interior design',
      bio: [
        'Interior designer with practical experience in space planning, concept development, technical drawings and 3D visualisation.',
        'A creative approach, attentive to detail, combining functionality, aesthetics and sensitivity to materials, contributing to the design of spaces from initial concept to technical documents and coordination of execution.',
      ],
    },
    {
      slug: 'martin-noguera', name: 'Martín NOGUERA', role: 'Architect', focus: 'Design & development', group: 'Architectural design',
      bio: [
        'Spanish architect combining expertise in architectural design, building information modelling (BIM), digital development and technical coordination. Responsible for BIM methodologies, the coordination of multidisciplinary digital models and consistency between architectural design, engineering data and construction documents throughout the project.',
      ],
    },
    {
      slug: 'ahmed-bikjdaouen', name: 'Ahmed BIKJDAOUEN', role: 'Architect', focus: 'Design & development', group: 'Architectural design',
      bio: [
        'Architect trained at the Escuela Técnica Superior de Arquitectura de Sevilla (Universidad de Sevilla), with professional experience in architecture in Spain and Morocco. Joint first prize for the best final degree project in architecture at ETSAS in 2025. An approach combining architectural research, spatial quality, sensitivity to context and contemporary architectural expression.',
      ],
    },
    {
      slug: 'kawtar-ardouni', name: 'Kawtar ARDOUNI', role: 'Architectural technician', focus: 'Technical coordination', group: 'Architectural design',
      bio: [
        'Supporting the architectural and technical development of projects through construction drawings, detailed documentation and the coordination of construction information.',
        'A role focused on technical precision, design consistency and construction feasibility.',
      ],
    },
  ] as Person[],
  structureLead: ['A multidisciplinary structure', 'A coordinated approach'],
  chart: {
    direction: { label: 'General management', name: 'Charif BOUHARAOUI', role: 'Founder & managing director' },
    columns: [
      {
        label: 'Engineering & project delivery', sub: 'AMO / OPC',
        people: [{ name: 'El Mehdi JAHID', role: 'Senior civil engineer' }, { name: 'Ayoub LAMGHARI', role: 'Junior civil engineer' }],
      },
      {
        label: 'Architecture & design', sub: 'Architecture',
        people: [{ name: 'Martín NOGUERA', role: 'Architect — design & development / BIM Manager' }, { name: 'Ahmed BIKJDAOUEN', role: 'Architect — design & development' }],
      },
      {
        label: 'Architecture & design', sub: 'Interior design',
        people: [{ name: 'Lina BOUHARAOUI', role: 'Head of interior design' }, { name: 'Fatima Zahra MANIE', role: 'Junior interior designer' }],
      },
      {
        label: 'Technical & site supervision', sub: '',
        people: [{ name: 'Badr MIMOUNI', role: 'BET technician · Technical coordination' }, { name: '5 site staff', role: 'On-site work' }],
      },
    ],
    // Node shared by the Architecture and Interior design sub-teams (brochure p. 11).
    shared: { label: 'Architecture & design', name: 'Kawtar ARDOUNI', role: 'Architectural draughtsperson' } as { label: string; name: string; role: string } | undefined,
    missions: { label: 'AMO & OPC assignments', text: 'Engineering-led coordination with architecture and interior design' },
    result: { label: 'Integrated project delivery', text: 'Strategy · Design · Engineering · Execution' },
  },
  structureBody: [
    'BOHARCHI GROUP draws on an integrated organisation bringing together architects, civil engineers, interior designers and site technicians under single leadership.',
    'AMO and OPC (planning, scheduling and coordination) assignments are led by the engineering team in close collaboration with the architecture and interior design departments, ensuring consistency between design intent, technical requirements, budget and execution.',
    'With dedicated drafting, technical coordination and site staff resources, this structure ensures continuity between design, decision-making and delivery. Our strategic partnerships extend our architectural and technical capabilities, enabling us to mobilise the expertise suited to the scale and complexity of each project.',
  ],
  closing: ['Single leadership', 'Complementary expertise', 'Coordinated delivery'],
};

/* ───────────────────────── B · EXPERTISE ───────────────────────── */

export const managementDeProjet = {
  code: 'B.01',
  title: 'Project management',
  lead: ['From investment strategy', 'Through to operation'],
  body: [
    'Our Project Management department represents the interests of investors, developers and asset owners throughout the development process. From initial feasibility to final handover, we coordinate architectural, technical, financial and operational requirements, giving the client a clear view of progress, risks and critical decisions.',
    'Our multidisciplinary team combines engineering, architecture and field expertise to anticipate difficulties, optimise resources and keep the project’s objectives under control.',
  ],
  quote: ['Your investment', 'Our responsibility: to protect it.'],
  servicesTitle: 'Integrated Services Structure',
  servicesLead: 'A coordinated owner-side approach from strategic definition to construction delivery.',
  hub: { title: 'Project management', text: 'Single point of coordination representing the client’s interests' },
  services: [
    { title: 'Owner’s representation & AMO', items: ['Feasibility and briefing', 'Investment strategy support', 'Consultant selection', 'Decision support', 'Contract monitoring'] },
    { title: 'Design management', items: ['Multidisciplinary coordination', 'Design reviews and validations', 'Interface management', 'Value optimisation', 'Integration of operator requirements'] },
    { title: 'Cost & schedule management', items: ['Budget preparation', 'Tender analysis', 'Master schedule', 'Critical path monitoring', 'Change and payment monitoring'] },
    { title: 'Construction management & OPC', items: ['Site coordination', 'Progress monitoring', 'Quality monitoring', 'Works phasing', 'Handover and snagging'] },
  ] as Group[],
  result: { label: 'Outcome', text: 'Clear governance · Controlled delivery · Better decisions · Reduced risk' },
  indicatorsTitle: 'Our project control indicators',
  indicators: [
    { title: 'Cost', text: 'Budget & commitments' },
    { title: 'Time', text: 'Schedule & milestones' },
    { title: 'Quality', text: 'Standards & compliance' },
    { title: 'Safety', text: 'HSE monitoring' },
    { title: 'Risk', text: 'Anticipation & mitigation' },
    { title: 'Scope', text: 'Requirements & changes' },
  ] as Item[],
};

export const architectureDesign = {
  code: 'B.02',
  title: 'Architecture & design',
  lead: ['Designing with intent', 'Building with precision'],
  body: [
    'Our Architecture & Design department designs architectural and interior spaces that respond to our clients’ ambitions, the identity of each project and the needs of future users.',
    'Combining architectural creativity, technical expertise and command of construction, our team develops solutions that balance spatial quality, functionality, economic feasibility and long-term performance.',
    'From initial concept to detailed design and site supervision, our integrated approach ensures continuity between architectural intent and built reality.',
  ],
  approachTitle: 'A coordinated design approach',
  approach: [
    { title: 'Architecture', items: ['Concept & spatial organisation', 'Massing & façade development', 'Detailed design & documentation', 'Architectural site supervision'] },
    { title: 'Interior design', items: ['Interior concepts & guest experience', 'Space planning & lighting intent', 'Materials, finishes & FF&E', 'Fit-out details & site supervision'] },
  ] as Group[],
  shared: { label: 'Shared design & technical resources', text: 'BIM management · Drafting · Visualisation · Technical coordination' },
  coordinated: { label: 'Coordinated design', text: 'Identity · Functionality · Buildability · Operational performance' },
  domainsTitle: 'Our areas of practice',
  domains: [
    { title: 'Architectural design', text: 'Development of architectural solutions suited to the context, brief, identity and construction requirements.', items: ['Feasibility & architectural briefing', 'Design and sketches', 'Spatial and massing development', 'Detailed architectural design', 'Construction documents', 'Architectural site supervision'], image: 'conception-architecturale' },
    { title: 'Interior architecture & design', text: 'Creation of functional, distinctive interior spaces suited to users and operational requirements.', items: ['Interior concepts & creative direction', 'Space planning', 'Materials & finishes', 'Architectural lighting', 'FF&E selection', 'Interior fit-out coordination'], image: 'design-interieur' },
    { title: 'Façade & envelope design', text: 'Development of envelopes combining architectural identity, environmental performance and construction feasibility.', items: ['Façade concepts', 'Material and cladding strategies', 'Curtain wall design coordination', 'Ventilated façade systems', 'Architectural details', 'Technical interface coordination'], image: 'facades-enveloppes' },
    { title: 'Product & furniture design', text: 'Design of bespoke furniture, architectural objects and integrated elements that reinforce the identity of each project.', items: ['Bespoke furniture design', 'Integrated joinery', 'Decorative objects', 'Material and assembly studies', 'Fabrication drawings', 'Prototype development'], image: 'design-mobilier' },
    { title: 'BIM & digital design', text: 'Digital methodologies supporting design development, technical integration and multidisciplinary collaboration.', items: ['BIM management', 'Architectural modelling', 'Multidisciplinary model coordination', 'Clash detection', 'Technical documentation', 'Architectural visualisation'], image: 'bim' },
  ],
  methodTitle: 'Our design methodology',
  method: [
    { n: '01', title: 'Understand', text: 'We listen to your ambitions, study the site and define the brief and constraints.' },
    { n: '02', title: 'Conceptualise', text: 'We shape the project’s identity, spatial organisation and architectural expression.' },
    { n: '03', title: 'Develop', text: 'We refine materials, structure and technical systems, taking costs into account.' },
    { n: '04', title: 'Coordinate', text: 'We harmonise BIM models, technical interfaces and documentation.' },
    { n: '05', title: 'Detail', text: 'We prepare construction details, specifications and tender documents.' },
    { n: '06', title: 'Monitor', text: 'We check progress, samples and prototypes to preserve the architectural intent.' },
  ] as Step[],
  principlesTitle: 'Our design principles',
  principlesText: 'We balance architectural identity, functionality, materiality, buildability, value and sustainability. Every design decision serves a purpose, creating distinctive, technically sound spaces designed to last.',
  principles: [
    { title: 'Identity', text: 'Distinctive architectural expression.' },
    { title: 'Functionality', text: 'Spaces designed around their use.' },
    { title: 'Materiality', text: 'Carefully chosen materials and details.' },
    { title: 'Buildability', text: 'Technically achievable solutions.' },
    { title: 'Value', text: 'Design aligned with investment objectives.' },
    { title: 'Sustainability', text: 'Long-term performance and adaptability.' },
  ] as Item[],
  deliverablesTitle: 'Typical deliverables',
  deliverablesHead: ['Design stage', 'Typical deliverables'],
  deliverables: [
    ['01', 'Feasibility', 'Site analysis, brief, preliminary studies'],
    ['02', 'Concept', 'Sketches, mood boards, plans, 3D perspectives'],
    ['03', 'Design development', 'Plans, sections, elevations, material palettes'],
    ['04', 'Technical studies', 'BIM models, details, specifications'],
    ['05', 'Tendering', 'Drawings, schedules, technical documents'],
    ['06', 'Construction', 'Design and material reviews, site reports'],
    ['07', 'Handover', 'Architectural inspections, snag clearance support'],
  ],
  documentationTitle: 'Visual documentation',
  documentationText: 'From sketches to detailed construction drawings and BIM models, our visual documentation makes complex information clear and accessible, supporting decision-making, technical coordination and precision in execution.',
  documentation: [
    { title: 'Concept sketches', text: 'Spatial ideas & architectural intent' },
    { title: 'Architectural plans', text: 'Layout, circulation & use' },
    { title: 'Sections & elevations', text: 'Volumes, levels & proportions' },
    { title: 'Construction details', text: 'Assemblies & technical interfaces' },
    { title: 'Materials & FF&E', text: 'Finishes, furniture & specifications' },
    { title: 'BIM models', text: 'Coordinated digital information' },
  ] as Item[],
};

export const ingenierie = {
  code: 'B.03',
  title: 'Engineering',
  lead: ['Mastering technical complexity', 'Ensuring reliability'],
  body: [
    'Our Engineering department combines civil engineering, technical studies and multidisciplinary coordination to develop reliable, efficient and buildable solutions.',
    'Working closely with the architecture and project management teams, and with the support of our specialist partners, we address technical challenges from initial feasibility to detailed design and construction.',
    'Our approach balances structural integrity, building performance, construction costs and long-term operational requirements, so that technical decisions serve the overall objectives of each investment.',
  ],
  integratedTitle: 'Integrated technical expertise',
  integrated: [
    { title: 'Structures & civil engineering', items: ['Foundations and geotechnics', 'Concrete and steel structures', 'Civil engineering and infrastructure'] },
    { title: 'Building services engineering', items: ['HVAC and plumbing', 'Electrical installations', 'Fire safety coordination'] },
    { title: 'Infrastructure & development', items: ['Roads and utilities', 'Water infrastructure', 'Renewable energy development'] },
  ] as Group[],
  coordination: { label: 'Multidisciplinary technical coordination', text: 'Engineering partners · BIM · Architecture · Project management' },
  solutions: { label: 'Coordinated engineering solutions', text: 'Safety · Performance · Buildability · Value' },
  domainsTitle: 'Our areas of practice',
  domains: [
    { title: 'Structures & civil engineering', text: 'Development of structural solutions suited to architectural requirements, ground conditions and construction constraints.', items: ['Foundation design', 'Reinforced concrete structures', 'Steel structures', 'Structural analysis and design', 'Structural rehabilitation', 'Construction methods'], image: 'structures' },
    { title: 'Mechanical, electrical & plumbing', text: 'Development and coordination of building services systems for comfort, safety and operational efficiency.', items: ['HVAC systems', 'Plumbing and drainage', 'Electrical distribution', 'Fire protection systems', 'Building management systems', 'Technical equipment coordination'], image: 'fluides' },
    { title: 'Infrastructure & civil engineering', text: 'Technical development of infrastructure for buildings, urban spaces and industrial developments.', items: ['Roads and external works', 'Utility networks', 'Earthworks', 'Stormwater management', 'Infrastructure feasibility', 'Technical coordination'], image: 'infrastructures' },
    { title: 'Renewable energy development', text: 'Project development and technical studies promoting resource efficiency and sustainable infrastructure.', items: ['Renewable energy project development', 'Energy performance studies', 'Technical and economic feasibility', 'Energy optimisation', 'Environmental constraints assessment', 'Sustainable technical solutions'], image: 'energies-renouvelables' },
    { title: 'Technical advisory & value optimisation', text: 'Assessment and optimisation of technical solutions to improve project performance and reduce unnecessary expenditure.', items: ['Technical audits', 'Buildability reviews', 'Alternative technical solutions', 'Material optimisation', 'Engineering cost analysis', 'Technical risk assessment'], image: 'conseil-technique' },
  ],
  methodTitle: 'Our engineering methodology',
  methodText: 'We approach engineering as a decision-making process, not simply as an exercise in calculation. Every technical solution is assessed against the project’s architectural, financial, environmental and operational requirements.',
  methodLead: 'A clear process for transforming technical complexity into coordinated, buildable solutions.',
  method: [
    { n: '01', title: 'Assess', text: 'Understand the site, requirements and technical constraints.' },
    { n: '02', title: 'Analyse', text: 'Evaluate performance requirements and identify potential risks.' },
    { n: '03', title: 'Design', text: 'Develop and size appropriate technical solutions.' },
    { n: '04', title: 'Optimise', text: 'Compare alternatives, costs, materials and construction methods.' },
    { n: '05', title: 'Coordinate', text: 'Resolve interfaces between architecture, structure and technical systems.' },
    { n: '06', title: 'Verify', text: 'Review technical deliverables and monitor their implementation.' },
  ] as Step[],
  methodClosing: 'A structured path, from technical assessment to verified implementation.',
  principlesTitle: 'Our engineering principles',
  principlesText: 'Our engineering principles combine technical precision, safety and performance with economic and environmental responsibility. Every solution is developed with a view to long-term reliability and value for the project.',
  principles: [
    { title: 'Safety', text: 'Structural integrity and technical reliability.' },
    { title: 'Performance', text: 'Systems designed to measurable requirements.' },
    { title: 'Precision', text: 'Rigorous calculations and technical documentation.' },
    { title: 'Integration', text: 'Engineering coordinated across all disciplines.' },
    { title: 'Optimisation', text: 'Efficient use of materials and financial resources.' },
    { title: 'Sustainability', text: 'Responsible use of resources and long-term performance.' },
  ] as Item[],
  deliverablesTitle: 'Typical deliverables',
  deliverablesHead: ['Project stage', 'Typical deliverables'],
  deliverables: [
    ['01', 'Feasibility', 'Technical assessments, preliminary studies, feasibility reports'],
    ['02', 'Outline design — APS', 'Technical concepts, preliminary sizing, technical options'],
    ['03', 'Detailed design — APD', 'Design calculations, detailed technical drawings, equipment selection'],
    ['04', 'Technical coordination', 'Coordinated drawings, BIM models, interface reports'],
    ['05', 'Tendering — DCE', 'Specifications, bills of quantities, estimates, tender drawings'],
    ['06', 'Construction documents — EXE', 'Construction drawings, reinforcement drawings, installation diagrams'],
    ['07', 'Construction', 'Technical reviews, inspection reports, materials assessment'],
    ['08', 'Handover', 'Test and commissioning reports, review of as-built documentation'],
  ],
  africa: {
    title: 'Engineering in Africa',
    lead: 'Engineering beyond buildings',
    body: [
      'BOHARCHI GROUP extends its development capabilities to infrastructure, renewable energy and water projects in Africa.',
      'By combining technical expertise, strategic partnerships and project management, we support the identification, feasibility assessment and development of investment opportunities that meet the continent’s growing needs for infrastructure and resources.',
    ],
  },
};

export const methodologie = {
  code: 'B.04',
  title: 'Project methodology',
  lead: ['Complex projects', 'Clear processes', 'Controlled delivery'],
  intro: 'Every project begins with an understanding of the client’s ambitions, constraints and investment objectives. Our methodology brings together architectural, technical, financial and operational issues in a structured development process. Each phase is built on coordinated design work, clearly defined responsibilities and essential validation milestones. By anticipating difficulties and ensuring continuity between design and execution, we help our clients make informed decisions, reduce uncertainty and keep control of their project, from initial investment to operation.',
  methodTitle: 'Our methodology',
  methodText: 'Our integrated methodology brings together project management, architecture and engineering throughout the development process. Each phase is structured around clear objectives, coordinated deliverables and client validation milestones, ensuring continuity between strategic decisions and project delivery.',
  stages: [
    { n: '01', title: 'Feasibility', text: 'Assess the site, investment objectives and viability.', check: 'Investment decision' },
    { n: '02', title: 'Project definition', text: 'Define the brief, scope, budget, schedule and roles.', check: 'Brief and framework validation' },
    { n: '03', title: 'Design & engineering', text: 'Develop and coordinate the design, technical solutions and costs.', check: 'Design validation' },
    { n: '04', title: 'Tendering', text: 'Prepare the documents, compare tenders and support the award.', check: 'Contract award' },
    { n: '05', title: 'Construction', text: 'Coordinate progress, quality, costs, interfaces and changes on site.', check: 'Readiness for handover' },
    { n: '06', title: 'Handover & close-out', text: 'Coordinate testing, snagging, documentation and the transition to operation.', check: 'Client acceptance' },
  ] as Step[],
  continuousLabel: 'Continuous across all phases',
  continuous: [
    { title: 'Project management', text: 'Schedule · Cost · Risk' },
    { title: 'Architecture & design', text: 'Architectural intent · User needs' },
    { title: 'Engineering', text: 'Feasibility · Coordination' },
  ] as Item[],
  methodClosing: 'A coordinated process, from the first decision to operation.',
  lifecycleTitle: 'Project lifecycle',
  lifecycleText: 'From feasibility to operation, our project lifecycle sets out a clear progression of responsibilities, deliverables and validation milestones, placing the client’s investment objectives at the heart of every decision.',
  lifecycleCenter: { title: 'Project lifecycle', text: 'From investment to operation' },
  lifecycle: [
    { n: '01', title: 'Feasibility', items: ['Site analysis & technical constraints', 'Initial budget & development potential', 'Technical and economic feasibility'], check: 'Informed investment decision' },
    { n: '02', title: 'Project definition', items: ['Statement of requirements & brief', 'Budget & master schedule', 'Consultant scopes & responsibilities'], check: 'Approved project framework' },
    { n: '03', title: 'Design & engineering', items: ['Architecture & interior design', 'Technical studies & BIM coordination', 'Design reviews & value optimisation'], check: 'Coordinated design package' },
    { n: '04', title: 'Tendering', items: ['Tender documents', 'Technical & financial tender analysis', 'Contractor selection support'], check: 'Contract awards validated by the client' },
    { n: '05', title: 'Construction', items: ['OPC & multidisciplinary coordination', 'Progress, cost and quality monitoring', 'Technical reviews & change management'], check: 'Readiness for handover' },
    { n: '06', title: 'Handover & operation', items: ['Coordination of testing & commissioning', 'Handover & snagging follow-up', 'Review of as-built documentation (DOE) & operation manuals'], check: 'Acceptance and handover to the client' },
  ],
  lifecycleFeedback: 'Lessons learned enrich future projects.',
  decisionTitle: 'Our decision-making process',
  decisionText: 'Our decision-making process transforms project issues into clear, evaluated options. By analysing impacts, comparing alternatives and structuring client validation, we promote prompt decisions consistent with technical, financial and operational objectives.',
  decision: [
    { n: '01', title: 'Identify', text: 'Identify the issue, constraint or opportunity requiring a decision.' },
    { n: '02', title: 'Analyse', text: 'Clarify context, causes, constraints, risks and impacts on the project.' },
    { n: '03', title: 'Develop options', text: 'Formulate realistic alternatives and clear technical responses.' },
    { n: '04', title: 'Evaluate', text: 'Compare impacts on cost, time, quality, risk and operational performance.' },
    { n: '05', title: 'Recommend', text: 'Present the preferred option, its rationale, its trade-offs and the client validation required.' },
    { n: '06', title: 'Implement & monitor', text: 'Translate the validated decision into coordinated actions, updated documents and implementation instructions. Then monitor execution, verify results and gather feedback for the next decision cycle.' },
  ] as Step[],
  decisionValidation: { label: 'Client validation', text: 'Validated options · Transparent impacts' },
  decisionCriteria: { label: 'Decision criteria', items: ['Technical feasibility', 'Budget and schedule impact', 'Quality and performance', 'Risk and buildability'] },
  decisionDeliverable: { label: 'Client deliverable', text: 'Clear options · visible impacts · documented recommendation · traceable validation · aligned action plan' },
  continuousMgmtTitle: 'Continuous project management',
  continuousMgmtText: 'Throughout the project lifecycle, management activities ensure the alignment of schedule, cost, quality, risk and the client’s objectives. This continuous control keeps decisions in step with the realities of delivery at every stage.',
  continuousMgmtCenter: { title: 'Project control', text: 'Continuous oversight of the whole development and delivery process' },
  activities: [
    { title: 'Planning', text: 'Schedule control, phasing and milestone management.' },
    { title: 'Coordination', text: 'Alignment of the architecture, engineering and delivery teams.' },
    { title: 'Cost control', text: 'Monitoring of budget and commitments, and assessment of financial impacts.' },
    { title: 'Client interface', text: 'Validation, trade-off decisions and alignment with objectives.' },
    { title: 'Reporting', text: 'Visibility of progress, issue tracking and decision support.' },
    { title: 'Quality & risk', text: 'Quality assurance, technical reviews and risk anticipation.' },
  ] as Item[],
  activitiesClosing: 'These activities continue through feasibility, design, tendering, construction and handover. They ensure continuity between strategic objectives, technical decisions and operation.',
  valueTitle: 'Value for the client',
  valueText: 'Our methodology gives the client greater clarity, control and coordination throughout the development process. The project is therefore easier to manage, less exposed to avoidable risks and more consistent with its original objectives.',
  benefitsLabel: 'Benefits for the client',
  benefitsLead: 'Greater clarity, control and consistency between vision and delivery.',
  benefits: [
    { title: 'Clear decisions', text: 'Structured information and evaluated options for faster, better-informed decisions.' },
    { title: 'Schedule visibility', text: 'Milestones, critical points and progress remain visible throughout the project lifecycle.' },
    { title: 'Cost control', text: 'Budget impacts are identified early to allocate resources better and limit avoidable costs.' },
    { title: 'Risk reduction', text: 'Difficulties are anticipated, assessed and addressed before they become critical for the project.' },
    { title: 'Better coordination', text: 'Architecture, engineering and delivery teams remain aligned on shared objectives and responsibilities.' },
    { title: 'Controlled delivery', text: 'The project progresses with clearer governance, better traceability and greater confidence in the outcome.' },
  ] as Item[],
};

export const gouvernance = {
  code: 'B.05',
  title: 'Governance & reporting',
  lead: ['Clear governance', 'Responsible delivery'],
  body: [
    'Effective governance rests on clearly defined responsibilities, reliable information and timely decisions. BOHARCHI GROUP establishes a structured management framework connecting investors, consultants, contractors and operators throughout the development process.',
    'Through continuous monitoring, coordinated communication and transparent reporting, we give clients the visibility they need to understand project performance, anticipate difficulties and keep control of their investment.',
  ],
  structureTitle: 'Project governance structure',
  structureText: 'As the central coordination interface, we connect stakeholders, facilitate the exchange of information and support the client’s decisions, while respecting the contractual responsibilities of each appointed party.',
  structure: {
    client: { title: 'Client / investor', text: 'Strategic direction & decision-making' },
    core: { title: 'BOHARCHI GROUP', text: 'Project governance & coordination', tags: 'Monitor · Evaluate · Recommend · Report' },
    parties: [
      { title: 'Architects & designers', text: 'Design' },
      { title: 'Engineers & consultants', text: 'Technical studies' },
      { title: 'Contractors & suppliers', text: 'Execution' },
      { title: 'Operators & users', text: 'Operational needs' },
    ] as Item[],
    shared: { title: 'Shared information & project control', text: 'Schedule · Budget · Quality · Risk · Decisions' },
    outcome: 'Coordinated project delivery',
  },
  principlesTitle: 'Our governance principles',
  principlesText: 'Our governance principles promote transparency, accountability and collaboration, ensuring that project information and decisions remain consistent with the client’s interests.',
  principles: [
    { title: 'Transparency', text: 'Clear, accessible information.' },
    { title: 'Accountability', text: 'Clearly defined roles and responsibilities.' },
    { title: 'Communication', text: 'Structured exchange of information.' },
    { title: 'Traceability', text: 'Documented actions and decisions.' },
    { title: 'Independence', text: 'Objective advice protecting the client’s interests.' },
    { title: 'Alignment', text: 'Objectives shared across all disciplines.' },
  ] as Item[],
  reportingTitle: 'Reporting methodology',
  reportingText: 'Reporting turns project information into actionable data. By identifying variances and risks and tracking decisions, we help the client understand not only the status of the project, but also the next actions to take.',
  reportingCenter: { title: 'Project intelligence', text: 'Continuous reporting' },
  reporting: [
    { n: '01', title: 'Collect', text: 'Project information' },
    { n: '02', title: 'Verify', text: 'Validate data' },
    { n: '03', title: 'Analyse', text: 'Identify variances' },
    { n: '04', title: 'Report', text: 'Communicate findings' },
    { n: '05', title: 'Decide', text: 'Agree actions' },
    { n: '06', title: 'Follow up', text: 'Track resolution' },
  ] as Step[],
  toolsTitle: 'Our project control & reporting tools',
  toolsText: 'We deploy digital project control solutions tailored to the scale, complexity and information needs of each project. From NFC-based site monitoring to BIM coordination and cloud-connected dashboards, our technologies link field observations, technical documentation and management information, giving the client greater visibility, traceability and control throughout the development process.',
  tools: [
    { title: 'Executive dashboard', text: 'Project performance, KPIs, milestones and decisions.' },
    { title: 'Master schedule', text: 'Milestones, dependencies and critical path monitoring.' },
    { title: 'Financial tracking', text: 'Budgets, commitments and expenditure forecasts.' },
    { title: 'Risk & action registers', text: 'Risks, actions, owners and resolution deadlines.' },
    { title: 'Progress reports', text: 'Observations, photos and construction progress.' },
    { title: 'Deliverables & decisions tracking', text: 'Submissions, reviews and pending validations.' },
  ] as Item[],
  frequencyTitle: 'Reporting frequency',
  frequencyText: 'Reporting frequency and communication channels are defined according to the scale, complexity and operational requirements of each assignment.',
  frequencyHead: ['Frequency', 'Communication & deliverables'],
  frequency: [
    ['Daily', 'Site observations and critical issues.'],
    ['Weekly', 'Progress reports, coordination meetings and action registers.'],
    ['Monthly', 'Executive dashboard, financial status and schedule review.'],
    ['Key milestones', 'Design reviews, technical assessments and validation packages.'],
    ['As required', 'Risk alerts, change requests and decision notes.'],
    ['Handover', 'Final reports, outstanding snags and documentation status.'],
  ],
  raciTitle: 'Responsibility management — RACI',
  raciText: 'Clear responsibilities reduce ambiguity and improve collaboration. Our matrices define who acts, who approves, who contributes and who must be kept informed throughout the project.',
  raciLegend: [
    { title: 'R', text: 'Responsible', note: 'Performs the task.' },
    { title: 'A', text: 'Accountable', note: 'Answers for the outcome.' },
    { title: 'C', text: 'Consulted', note: 'Provides expertise.' },
    { title: 'I', text: 'Informed', note: 'Receives information.' },
  ],
  raciHead: ['Activity', 'Client', 'BOHARCHI', 'Architect', 'BET', 'Contractor'],
  raci: [
    ['Project objectives', 'A', 'R', 'C', 'C', 'I'],
    ['Project brief', 'A', 'R', 'C', 'C', 'I'],
    ['Architectural design', 'C', 'C', 'A/R', 'C', 'I'],
    ['Technical studies', 'I', 'C', 'C', 'A/R', 'I'],
    ['Project coordination', 'I', 'A/R', 'C', 'C', 'C'],
    ['Budget validation', 'A', 'R', 'C', 'C', 'I'],
    ['Execution of works', 'I', 'C', 'C', 'C', 'A/R'],
    ['Progress reporting', 'I', 'A/R', 'C', 'C', 'C'],
    ['Final handover', 'A', 'R', 'C', 'C', 'C'],
  ],
  raciNote: 'Indicative matrix — adapted to contractual assignments and regulatory responsibilities. A/R = Accountable and Responsible. BET = Engineering consultancy.',
  escalationTitle: 'Issue escalation & management',
  escalationText: 'Issues are resolved at the appropriate level of responsibility. When a matter affects investment objectives, contractual commitments or major milestones, it is escalated with evaluated options and clear recommendations.',
  escalation: [
    { n: '01', title: 'Operational level', text: 'Day-to-day coordination and site issues.' },
    { n: '02', title: 'Technical level', text: 'Resolution of engineering and design issues.' },
    { n: '03', title: 'Management level', text: 'Impacts on cost, time and contracts.' },
    { n: '04', title: 'Client decision', text: 'Strategic and investment validations.' },
  ] as Step[],
};

/* ───────────────────────── C · EXPERIENCE ───────────────────────── */

export const references = {
  code: 'C.01',
  title: 'Our references',
  lead: ['Multidisciplinary experience', 'Expertise without borders'],
  body: [
    'BOHARCHI GROUP brings together multidisciplinary experience in architecture, engineering and project management in Europe and Africa.',
    'From luxury hospitality and residential developments to complex technical systems and infrastructure, our collective expertise is built on practical experience, technical problem-solving and coordinated project delivery.',
  ],
  sectorsTitle: 'Sectors of experience',
  sectors: [
    { title: 'Hospitality', text: 'Hotels, resorts & leisure facilities' },
    { title: 'Real estate', text: 'Residential & mixed-use developments' },
    { title: 'Commercial', text: 'Offices & retail spaces' },
    { title: 'Industry', text: 'Industrial & technical facilities' },
    { title: 'Healthcare', text: 'Hospitals & medical facilities' },
    { title: 'Infrastructure', text: 'Civil engineering, energy & water' },
  ] as Item[],
  quote: 'Experience is measured not only by what has been built, but by the complexity of the challenges met.',
};

export const projets = {
  code: 'C.02',
  title: 'Selected projects',
  lead: ['Proven expertise', 'Built experience'],
  body: 'BOHARCHI GROUP draws on the collective experience of its multidisciplinary team, comprising more than 40 project references and several technical development programmes across four continents. Combining international experience with expertise in architecture, engineering and project management, our selected references demonstrate our ability to meet complex design requirements, coordinate technical disciplines and manage demanding projects.',
  currentTitle: 'Current projects',
  currentText: 'BOHARCHI GROUP is currently working on major hotel developments in Morocco, bringing its multidisciplinary expertise to luxury hotels, resorts and renovation projects.',
  currentFigures: [
    { value: '04', label: 'Current project references' },
    { value: '03', label: 'Cities' },
    { value: '100%', label: 'Hospitality sector' },
  ],
  registerTitle: 'Project Register',
  figuresText: 'BOHARCHI GROUP combines international experience, multidisciplinary expertise and a growing network of strategic partners. These figures reflect our collective capabilities and our ability to mobilise the appropriate resources for projects of varying scale and complexity.',
};

export const figures = [
  { value: 40, suffix: '+', pad: 2, label: 'Project references & programmes' },
  { value: 14, suffix: '', pad: 2, label: 'Team members' },
  { value: 4, suffix: '', pad: 2, label: 'Continents' },
  { value: 6, suffix: '', pad: 2, label: 'Areas of expertise' },
  { value: 10, suffix: '+', pad: 2, label: 'Sectors of experience' },
  { value: 12, suffix: '+', pad: 2, label: 'Strategic partners' },
];

export const expertiseTechnique = {
  code: 'C.03',
  title: 'Technical expertise',
  lead: ['Technical intelligence', 'Precision in construction'],
  body: [
    'BOHARCHI GROUP combines architectural understanding and engineering expertise to develop solutions that are technically sound, buildable and economically optimised.',
    'Our multidisciplinary approach connects design ambition with the reality of construction.',
  ],
  portfolioTitle: 'Technical portfolio',
  portfolioText: 'Every technical solution is developed with regard to performance, material efficiency, buildability and long-term operational requirements.',
  portfolio: [
    { title: 'Façades & envelopes', text: 'Complex façades, cladding and glazing systems.' },
    { title: 'Construction details', text: 'Material interfaces, assemblies and construction details.' },
    { title: 'BIM & parametric design', text: 'Complex geometry and multidisciplinary modelling.' },
    { title: 'Structural systems', text: 'Concrete, steel and structural optimisation.' },
    { title: 'Building services systems', text: 'Integration of mechanical services, electrical systems and technical interfaces.' },
    { title: 'Bespoke interiors', text: 'Bespoke furniture, finishes and architectural fit-out.' },
  ] as Item[],
  drawings: [
    { title: 'Multidisciplinary coordination', image: 'coordination-pluridisciplinaire' },
    { title: 'Complex geometry', image: 'geometrie-complexe' },
    { title: 'Façade engineering', image: 'ingenierie-facades' },
    { title: 'Interior fit-out details', image: 'details-amenagement' },
  ],
};

export const chantier = {
  code: 'C.04',
  title: 'Site management',
  menuTitle: 'Site supervision',
  lead: ['On-site presence', 'Control of execution'],
  body: 'BOHARCHI GROUP maintains a direct link between design decisions and construction activities through site management, technical coordination and continuous monitoring. Our approach aims to anticipate difficulties, resolve technical interfaces and protect the client’s objectives throughout construction.',
  siteTitle: 'On-site expertise',
  siteText: 'Every site observation feeds into a structured process of assessment, coordination and follow-up, ensuring that identified issues are documented, assigned and tracked through to resolution.',
  site: [
    { title: 'Site supervision', text: 'Monitoring of works and field inspections.' },
    { title: 'Technical coordination', text: 'Coordination between contractors and consultants.' },
    { title: 'Progress monitoring', text: 'Schedule monitoring and milestone control.' },
    { title: 'Quality control', text: 'Monitoring of workmanship, materials and compliance.' },
    { title: 'HSE monitoring', text: 'Monitoring of health, safety and environmental requirements.' },
    { title: 'Issue resolution', text: 'Resolution of technical issues and corrective actions.' },
  ] as Item[],
};

export const pourquoi = {
  code: 'C.05',
  title: 'Why BOHARCHI?',
  lead: ['More than expertise', 'A commitment to your investment'],
  body: 'BOHARCHI GROUP combines strategic vision, architectural intelligence and technical expertise within a single management framework. Our approach goes beyond conventional consultancy. We anticipate difficulties, challenge unnecessary complexity and support the informed decisions that protect the client’s investment.',
  distinctTitle: 'What sets us apart',
  distinct: [
    { title: 'Integrated expertise', text: 'Architecture, engineering and management in synergy.' },
    { title: 'Client interests', text: 'Independent advice focused on protecting your investment.' },
    { title: 'Proactive management', text: 'Identifying risks before they become costly.' },
    { title: 'Investment optimisation', text: 'Balancing cost, performance and long-term value.' },
    { title: 'International experience', text: 'International expertise combined with knowledge of the local market.' },
    { title: 'Digital intelligence', text: 'Connected technologies supporting informed decisions.' },
    { title: 'Operational understanding', text: 'Connecting architectural ambition with construction and operational realities.' },
    { title: 'Adaptable resources', text: 'Expertise and resources matched to the complexity of each project.' },
    { title: 'Direct accountability', text: 'Clear responsibilities and transparent communication.' },
  ] as Item[],
  valueTitle: 'The value we bring',
  value: [
    { n: '01', title: 'Greater clarity.', text: 'Better-informed investment decisions.' },
    { n: '02', title: 'Less uncertainty.', text: 'Early identification of risks and constraints.' },
    { n: '03', title: 'Stronger control.', text: 'Continuous visibility of cost, time and quality.' },
    { n: '04', title: 'Better coordination.', text: 'Fewer technical clashes and avoidable delays.' },
    { n: '05', title: 'Long-term value.', text: 'Solutions aligned with operational and investment objectives.' },
  ] as Step[],
  network: 'BOHARCHI GROUP operates within an established network of international hotel groups, investors, engineering consultancies, construction companies and specialist contractors. These professional relationships strengthen our multidisciplinary capabilities and our ability to coordinate complex projects.',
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
