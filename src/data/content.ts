// Tout le contenu du site, repris de la plaquette BOHARCHI GROUP (novembre 2026).
// Les phrases en anglais présentes dans le PDF sont des calques masqués à l'impression : non reprises.
// Le texte est recopié tel quel. Corrections assumées, signalées dans DESIGN.md :
//   - « Elmehdi » harmonisé en « El Mehdi » ;
//   - titre du 4e domaine d'ingénierie (la plaquette répétait « Design de produits & mobilier »)
//     remplacé par l'intitulé de la même page « Développement des énergies renouvelables » ;
//   - phrases coupées par la mise en page recollées (« … pour les bâtiments, les espaces urbains … »).

export type Item = { title: string; text?: string };
export type Group = { title: string; text?: string; items: string[] };
export type Step = { n: string; title: string; text: string; check?: string };

export const cover = {
  tagline: 'La complexité est notre domaine',
  sector: 'Hôtellerie de luxe et développements complexes',
  place: 'Casablanca, Maroc',
  span: 'De l’investissement à l’exploitation',
  disciplines: [
    { title: 'Management de projet', text: 'Stratégie, gouvernance et réalisation.' },
    { title: 'Architecture & Design', text: 'Identité, fonctionnalité, expérience' },
    { title: 'Ingénierie', text: 'Faisabilité, performance et excellence technique.' },
  ],
};

/* ───────────────────────── A · IDENTITÉ ───────────────────────── */

export const quiSommesNous = {
  code: 'A.01',
  title: 'Qui sommes-nous',
  lead: ['Trois disciplines', 'Une vision'],
  body: [
    'BOHARCHI GROUP est un cabinet indépendant et pluridisciplinaire spécialisé en architecture, ingénierie et management de projet, basé à Casablanca, au Maroc.',
    'Nous réunissons architectes, ingénieurs, architectes d’intérieur et professionnels du management de projet pour accompagner investisseurs, promoteurs et propriétaires d’actifs tout au long du développement, de la faisabilité initiale à la livraison et à l’exploitation.',
    'Notre approche associe ambition architecturale, expertise technique et pilotage stratégique. En intégrant ces disciplines, nous anticipons les risques, optimisons les ressources et transformons les défis complexes en décisions structurées et éclairées.',
    'Spécialisés notamment dans l’hôtellerie et les opérations immobilières complexes, nous plaçons les intérêts de nos clients au cœur de chaque mission.',
  ],
  quote: ['La réussite d’un projet commence', 'par la qualité de ses décisions'],
};

export const vision = {
  code: 'A.02',
  title: 'Vision & philosophie',
  lead: ['La complexité exige de la clarté', 'L’ambition exige de la rigueur'],
  vision: [
    'Être un partenaire pluridisciplinaire de confiance pour les opérations immobilières complexes, alliant excellence architecturale, performance technique et pilotage stratégique.',
    'Nous croyons que la véritable valeur d’un projet réside autant dans son expression architecturale que dans sa pertinence économique, son efficacité opérationnelle et sa performance à long terme.',
  ],
  philosophy: [
    'Nous abordons chaque projet comme un système interconnecté. Les décisions architecturales, techniques, financières et opérationnelles doivent rester cohérentes.',
    'Notre méthodologie privilégie l’anticipation à la réaction, la coordination à la fragmentation et les décisions éclairées aux suppositions.',
  ],
  values: [
    { title: 'Clarté', text: 'Décisions structurées et éclairées.', icon: 'clarte' },
    { title: 'Anticipation', text: 'Identifier les risques avant qu’ils ne coûtent cher.', icon: 'anticipation' },
    { title: 'Intégration', text: 'Relier les disciplines dans un processus cohérent.', icon: 'integration' },
    { title: 'Responsabilité', text: 'Défendre les intérêts du client et garantir la responsabilisation.', icon: 'responsabilite' },
  ],
  closing: ['Nous ne simplifions pas l’ambition', 'Nous simplifions le chemin pour la concrétiser'],
};

export const organisation = {
  code: 'A.03',
  title: 'Organisation',
  lead: ['Une structure intégrée', 'Une expertise élargie'],
  body: 'BOHARCHI GROUP s’appuie sur une organisation pluridisciplinaire associant expertise interne et partenariats stratégiques en architecture et en ingénierie.',
  root: {
    title: 'BOHARCHI GROUP',
    text: 'Structure pluridisciplinaire dirigée par le fondateur',
    tags: 'Architecture · Ingénierie · Management de projet',
  },
  departments: [
    { title: 'Management de projet & AMO', text: 'Stratégie, planning côté maître d’ouvrage, coordination et reporting' },
    { title: 'Architecture & Design', text: 'Concept architectural, design intérieur, aménagement et coordination des études' },
    { title: 'Équipe technique & exécution', text: '2 ingénieurs · 1 technicien · 5 agents de chantier. Suivi technique et accompagnement sur site' },
  ],
  internal: 'Structure interne',
  external: 'Partenariats externes',
  partnersTitle: 'Partenariats stratégiques',
  partners: [
    { name: 'JOUSSOUR', kind: 'BET + Ingénierie', text: 'Études spécialisées · Conception technique', note: 'Assistance en ingénierie' },
    { name: 'RE STUDIO', kind: 'Agence d’architecture', text: 'Concept architectural · Appui à la conception', note: 'Ressources architecturales' },
  ],
};

export type Person = { slug: string; name: string; role: string; focus?: string; group?: string; bio: string[] };

export const equipe = {
  code: 'A.04',
  title: 'Direction & équipe',
  lead: ['Expertise', 'du bureau au chantier'],
  people: [
    {
      slug: 'charif-bouharaoui', name: 'Charif BOUHARAOUI', role: 'Fondateur et directeur général',
      bio: [
        'Architecte titulaire d’un master de l’Universitat Politècnica de Catalunya (UPC – BarcelonaTech), avec plus de neuf ans d’expérience internationale en architecture, management de projet et hôtellerie de luxe.',
        'Une approche pluridisciplinaire intégrant conception architecturale, coordination technique, stratégie d’investissement et représentation du maître d’ouvrage en Europe et en Afrique.',
      ],
    },
    {
      slug: 'el-mehdi-jahid', name: 'El Mehdi JAHID', role: 'Ingénieur génie civil senior', focus: 'Ingénierie & développement de projets', group: 'Ingénierie & réalisation de projets',
      bio: [
        'Ingénieur en génie civil titulaire d’un master de l’Université Grenoble Alpes, avec plus de huit ans d’expérience en structures, management de travaux et coordination pluridisciplinaire.',
        'Une solide expérience technique dans les secteurs de la santé, de l’éducation, du résidentiel, de l’industrie et des infrastructures, complétée par le développement stratégique de projets en Afrique dans les énergies renouvelables, les infrastructures hydrauliques et le génie civil.',
      ],
    },
    {
      slug: 'ayoub-lamghari', name: 'Ayoub LAMGHARI', role: 'Ingénieur génie civil junior', focus: 'Travaux & coordination technique', group: 'Ingénierie & réalisation de projets',
      bio: [
        'Ingénieur en génie civil diplômé de l’ESTEM, spécialisé en bâtiment, travaux publics et infrastructures, avec une expérience pratique du suivi de chantier, des travaux de structure et du contrôle qualité technique.',
        'Une expérience de terrain acquise sur des projets d’infrastructures et résidentiels, complétée par une expertise en matériaux de construction, analyse structurelle et coordination pluridisciplinaire de chantier.',
      ],
    },
    {
      slug: 'lina-bouharaoui', name: 'Lina BOUHARAOUI', role: 'Responsable design intérieur', focus: 'Architecte d’intérieur', group: 'Design intérieur',
      bio: [
        'Architecte d’intérieur diplômée d’Art’Com Sup Casablanca, au parcours pluridisciplinaire associant architecture intérieure, design créatif et aménagement spatial. Une approche centrée sur les liens entre identité, fonctionnalité, matériaux et expérience utilisateur, pilotant la conception intérieure du concept initial aux études détaillées et à la coordination de l’exécution.',
      ],
    },
    {
      slug: 'fatima-zahra-manie', name: 'Fatima Zahra MANIE', role: 'Designer d’intérieur junior', focus: 'Conception & développement', group: 'Design intérieur',
      bio: [
        'Designer d’intérieur ayant une expérience pratique de l’aménagement spatial, du développement de concepts, des dessins techniques et de la visualisation 3D.',
        'Une approche créative et attentive aux détails, alliant fonctionnalité, esthétique et sensibilité aux matériaux, contribuant à la conception des espaces du concept initial aux documents techniques et à la coordination de l’exécution.',
      ],
    },
    {
      slug: 'martin-noguera', name: 'Martín NOGUERA', role: 'Architecte', focus: 'Conception & développement', group: 'Conception architecturale',
      bio: [
        'Architecte espagnol associant expertise en conception architecturale, modélisation des informations du bâtiment (BIM), développement numérique et coordination technique. Responsable des méthodologies BIM, de la coordination des maquettes numériques pluridisciplinaires et de la cohérence entre conception architecturale, données d’ingénierie et documents d’exécution tout au long du projet.',
      ],
    },
    {
      slug: 'ahmed-bikjdaouen', name: 'Ahmed BIKJDAOUEN', role: 'Architecte', focus: 'Conception & développement', group: 'Conception architecturale',
      bio: [
        'Architecte formé à l’Escuela Técnica Superior de Arquitectura de Sevilla (Universidad de Sevilla), avec une expérience professionnelle en architecture en Espagne et au Maroc. Premier prix ex æquo du meilleur projet de fin d’études en architecture à l’ETSAS en 2025. Une démarche associant recherche architecturale, qualité spatiale, sensibilité au contexte et expression architecturale contemporaine.',
      ],
    },
    {
      slug: 'kawtar-ardouni', name: 'Kawtar ARDOUNI', role: 'Technicienne en architecture', focus: 'Coordination technique', group: 'Conception architecturale',
      bio: [
        'Accompagnement du développement architectural et technique des projets par les plans d’exécution, la documentation détaillée et la coordination des informations d’exécution.',
        'Un rôle axé sur la précision technique, la cohérence de la conception et la faisabilité constructive.',
      ],
    },
  ] as Person[],
  structureLead: ['Une structure pluridisciplinaire', 'Une approche coordonnée'],
  chart: {
    direction: { label: 'Direction générale', name: 'Charif BOUHARAOUI', role: 'Fondateur & directeur général' },
    columns: [
      {
        label: 'Ingénierie & réalisation de projets', sub: 'AMO / OPC',
        people: [{ name: 'El Mehdi JAHID', role: 'Ingénieur génie civil senior' }, { name: 'Ayoub LAMGHARI', role: 'Ingénieur génie civil junior' }],
      },
      {
        label: 'Architecture & design', sub: 'Architecture',
        people: [{ name: 'Martín NOGUERA', role: 'Architecte — conception & développement / BIM Manager' }, { name: 'Ahmed BIKJDAOUEN', role: 'Architecte — conception & développement' }],
      },
      {
        label: 'Architecture & design', sub: 'Design intérieur',
        people: [{ name: 'Lina BOUHARAOUI', role: 'Responsable design intérieur' }, { name: 'Fatima Zahra MANIE', role: 'Designer d’intérieur junior' }],
      },
      {
        label: 'Technique & suivi de chantier', sub: '',
        people: [{ name: 'Badr MIMOUNI', role: 'Technicien BET · Coordination technique' }, { name: '5 agents de chantier', role: 'Interventions sur site' }],
      },
    ],
    // Nœud commun aux sous-équipes Architecture et Design intérieur (plaquette p. 11).
    shared: { label: 'Architecture & design', name: 'Kawtar ARDOUNI', role: 'Dessinatrice en architecture' } as { label: string; name: string; role: string } | undefined,
    missions: { label: 'Missions AMO & OPC', text: 'Coordination par l’ingénierie avec l’architecture et le design intérieur' },
    result: { label: 'Réalisation intégrée des projets', text: 'Stratégie · Conception · Ingénierie · Exécution' },
  },
  structureBody: [
    'BOHARCHI GROUP s’appuie sur une organisation intégrée réunissant architectes, ingénieurs génie civil, designers d’intérieur et techniciens de chantier sous une direction unique.',
    'Les missions AMO et OPC sont pilotées par l’équipe d’ingénierie en étroite collaboration avec les départements architecture et design intérieur, garantissant la cohérence entre intentions de conception, exigences techniques, budget et exécution.',
    'Grâce aux ressources dédiées au dessin, à la coordination technique et aux agents de chantier, cette structure assure la continuité entre conception, prise de décision et réalisation. Nos partenariats stratégiques étendent nos capacités architecturales et techniques, permettant de mobiliser les expertises adaptées à l’ampleur et à la complexité de chaque projet.',
  ],
  closing: ['Une direction', 'Des expertises complémentaires', 'Une réalisation coordonnée'],
};

/* ───────────────────────── B · EXPERTISE ───────────────────────── */

export const managementDeProjet = {
  code: 'B.01',
  title: 'Management de projet',
  lead: ['De la stratégie d’investissement', 'À la mise en exploitation'],
  body: [
    'Notre département Management de projet représente les intérêts des investisseurs, promoteurs et propriétaires d’actifs tout au long du développement. De la faisabilité initiale à la réception finale, nous coordonnons les exigences architecturales, techniques, financières et opérationnelles, offrant au client une vision claire de l’avancement, des risques et des décisions critiques.',
    'Notre équipe pluridisciplinaire associe ingénierie, architecture et expertise de terrain pour anticiper les difficultés, optimiser les ressources et maîtriser les objectifs du projet.',
  ],
  quote: ['Votre investissement', 'Notre responsabilité : le protéger.'],
  servicesTitle: 'Structure intégrée des services',
  servicesLead: 'Une approche coordonnée côté maître d’ouvrage, de la stratégie à la réalisation des travaux',
  hub: { title: 'Management de projet', text: 'Point unique de coordination représentant les intérêts du client' },
  services: [
    { title: 'Représentation du maître d’ouvrage & AMO', items: ['Faisabilité et programmation', 'Appui à la stratégie d’investissement', 'Sélection des consultants', 'Aide à la décision', 'Suivi contractuel'] },
    { title: 'Management des études', items: ['Coordination pluridisciplinaire', 'Revues et validations des études', 'Gestion des interfaces', 'Optimisation de la valeur', 'Intégration des exigences de l’exploitant'] },
    { title: 'Gestion des coûts & du planning', items: ['Élaboration du budget', 'Analyse des offres', 'Planning directeur', 'Suivi du chemin critique', 'Suivi des modifications et paiements'] },
    { title: 'Management des travaux & OPC', items: ['Coordination de chantier', 'Suivi de l’avancement', 'Suivi qualité', 'Phasage des travaux', 'Réception et réserves'] },
  ] as Group[],
  result: { label: 'Résultat', text: 'Gouvernance claire · Réalisation maîtrisée · Meilleures décisions · Risques réduits' },
  indicatorsTitle: 'Nos indicateurs de maîtrise de projet',
  indicators: [
    { title: 'Coûts', text: 'Budget & engagements' },
    { title: 'Délais', text: 'Planning & jalons' },
    { title: 'Qualité', text: 'Normes & conformité' },
    { title: 'Sécurité', text: 'Suivi HSE' },
    { title: 'Risques', text: 'Anticipation & réduction' },
    { title: 'Périmètre', text: 'Exigences & modifications' },
  ] as Item[],
};

export const architectureDesign = {
  code: 'B.02',
  title: 'Architecture & design',
  lead: ['Concevoir avec intention', 'Construire avec précision'],
  body: [
    'Notre département Architecture & Design conçoit des espaces architecturaux et intérieurs répondant aux ambitions de nos clients, à l’identité de chaque projet et aux besoins des futurs usagers.',
    'Associant créativité architecturale, expertise technique et maîtrise de la construction, notre équipe élabore des solutions équilibrant qualité spatiale, fonctionnalité, faisabilité économique et performance à long terme.',
    'Du concept initial aux études détaillées et au suivi de chantier, notre approche intégrée assure la continuité entre intention architecturale et réalité construite.',
  ],
  approachTitle: 'Une démarche de conception coordonnée',
  approach: [
    { title: 'Architecture', items: ['Concept & organisation spatiale', 'Volumétrie & développement des façades', 'Études détaillées & documentation', 'Suivi architectural de chantier'] },
    { title: 'Design intérieur', items: ['Concepts intérieurs & expérience client', 'Aménagement & intentions d’éclairage', 'Matériaux, finitions & FF&E', 'Détails d’aménagement & suivi de chantier'] },
  ] as Group[],
  shared: { label: 'Ressources de conception & techniques mutualisées', text: 'Management BIM · Dessin · Visualisation · Coordination technique' },
  coordinated: { label: 'Conception coordonnée', text: 'Identité · Fonctionnalité · Constructibilité · Performance opérationnelle' },
  domainsTitle: 'Nos domaines d’intervention',
  domains: [
    { title: 'Conception architecturale', text: 'Développement de solutions architecturales adaptées au contexte, au programme, à l’identité et aux exigences constructives.', items: ['Faisabilité & programmation architecturale', 'Conception et esquisses', 'Développement spatial et volumétrique', 'Études architecturales détaillées', 'Documents d’exécution', 'Suivi architectural de chantier'], image: 'conception-architecturale' },
    { title: 'Architecture & design d’intérieur', text: 'Création d’espaces intérieurs fonctionnels et distinctifs adaptés aux usagers et aux exigences opérationnelles.', items: ['Concepts intérieurs & direction créative', 'Aménagement spatial', 'Matériaux & finitions', 'Éclairage architectural', 'Sélection FF&E', 'Coordination des aménagements intérieurs'], image: 'design-interieur' },
    { title: 'Conception de façades & enveloppes', text: 'Développement d’enveloppes associant identité architecturale, performance environnementale et faisabilité constructive.', items: ['Concepts de façades', 'Stratégies de matériaux et de revêtements', 'Coordination des études de murs-rideaux', 'Systèmes de façades ventilées', 'Détails architecturaux', 'Coordination des interfaces techniques'], image: 'facades-enveloppes' },
    { title: 'Design de produits & mobilier', text: 'Conception de mobilier sur mesure, d’objets architecturaux et d’éléments intégrés renforçant l’identité de chaque projet.', items: ['Design de mobilier sur mesure', 'Menuiseries intégrées', 'Objets décoratifs', 'Études de matériaux et d’assemblages', 'Plans de fabrication', 'Développement de prototypes'], image: 'design-mobilier' },
    { title: 'BIM & conception numérique', text: 'Méthodologies numériques au service du développement des études, de l’intégration technique et de la collaboration pluridisciplinaire.', items: ['Management BIM', 'Modélisation architecturale', 'Coordination des maquettes pluridisciplinaires', 'Détection des conflits', 'Documentation technique', 'Visualisation architecturale'], image: 'bim' },
  ],
  methodTitle: 'Notre méthodologie de conception',
  method: [
    { n: '01', title: 'Comprendre', text: 'Nous écoutons vos ambitions, étudions le site et définissons le programme et les contraintes.' },
    { n: '02', title: 'Conceptualiser', text: 'Nous façonnons l’identité du projet, son organisation spatiale et son expression architecturale.' },
    { n: '03', title: 'Développer', text: 'Nous affinons les matériaux, la structure et les systèmes techniques en tenant compte des coûts.' },
    { n: '04', title: 'Coordonner', text: 'Nous harmonisons les maquettes BIM, les interfaces techniques et la documentation.' },
    { n: '05', title: 'Détailler', text: 'Nous préparons les détails d’exécution, les spécifications et les dossiers de consultation.' },
    { n: '06', title: 'Assurer le suivi', text: 'Nous vérifions l’avancement, les échantillons et les prototypes pour préserver l’intention architecturale.' },
  ] as Step[],
  principlesTitle: 'Nos principes de conception',
  principlesText: 'Nous équilibrons identité architecturale, fonctionnalité, matérialité, constructibilité, valeur et durabilité. Chaque décision de conception répond à un objectif, créant des espaces distinctifs, techniquement fiables et conçus pour durer.',
  principles: [
    { title: 'Identité', text: 'Expression architecturale distinctive.' },
    { title: 'Fonctionnalité', text: 'Des espaces conçus selon leur usage.' },
    { title: 'Matérialité', text: 'Matériaux et détails soigneusement choisis.' },
    { title: 'Constructibilité', text: 'Solutions techniquement réalisables.' },
    { title: 'Valeur', text: 'Conception alignée sur les objectifs d’investissement.' },
    { title: 'Durabilité', text: 'Performance et adaptabilité à long terme.' },
  ] as Item[],
  deliverablesTitle: 'Livrables types',
  deliverablesHead: ['Phase de conception', 'Livrables types'],
  deliverables: [
    ['01', 'Faisabilité', 'Analyse du site, programme, études préliminaires'],
    ['02', 'Concept', 'Esquisses, planches d’ambiance, plans, perspectives 3D'],
    ['03', 'Développement des études', 'Plans, coupes, façades, palettes de matériaux'],
    ['04', 'Études techniques', 'Maquettes BIM, détails, spécifications'],
    ['05', 'Consultation', 'Plans, nomenclatures, documents techniques'],
    ['06', 'Travaux', 'Revues des études, des matériaux, rapports de chantier'],
    ['07', 'Réception', 'Inspections architecturales, appui à la levée des réserves'],
  ],
  documentationTitle: 'Documentation visuelle',
  documentationText: 'Des esquisses aux plans d’exécution détaillés et aux maquettes BIM, notre documentation visuelle rend les informations complexes claires et accessibles, facilitant la prise de décision, la coordination technique et la précision de l’exécution.',
  documentation: [
    { title: 'Esquisses conceptuelles', text: 'Idées spatiales & intention architecturale' },
    { title: 'Plans architecturaux', text: 'Aménagement, circulation & usage' },
    { title: 'Coupes & façades', text: 'Volumes, niveaux & proportions' },
    { title: 'Détails d’exécution', text: 'Assemblages & interfaces techniques' },
    { title: 'Matériaux & FF&E', text: 'Finitions, mobilier & spécifications' },
    { title: 'Maquettes BIM', text: 'Informations numériques coordonnées' },
  ] as Item[],
};

export const ingenierie = {
  code: 'B.03',
  title: 'Ingénierie',
  lead: ['Maîtriser la complexité technique', 'Garantir la fiabilité'],
  body: [
    'Notre département Ingénierie associe génie civil, études techniques et coordination pluridisciplinaire pour développer des solutions fiables, efficaces et constructibles.',
    'En étroite collaboration avec les équipes architecture et management de projet, et avec l’appui de nos partenaires spécialisés, nous traitons les défis techniques de la faisabilité initiale aux études détaillées et aux travaux.',
    'Notre approche équilibre intégrité structurelle, performance du bâtiment, coûts de construction et exigences d’exploitation à long terme, afin que les décisions techniques servent les objectifs globaux de chaque investissement.',
  ],
  integratedTitle: 'Expertise technique intégrée',
  integrated: [
    { title: 'Structures & génie civil', items: ['Fondations et géotechnique', 'Structures béton et acier', 'Génie civil et infrastructures'] },
    { title: 'Ingénierie du bâtiment', items: ['CVC et plomberie', 'Installations électriques', 'Coordination de la sécurité incendie'] },
    { title: 'Infrastructures & développement', items: ['Voiries et réseaux', 'Infrastructures hydrauliques', 'Développement des énergies renouvelables'] },
  ] as Group[],
  coordination: { label: 'Coordination technique pluridisciplinaire', text: 'Partenaires ingénierie · BIM · Architecture · Management de projet' },
  solutions: { label: 'Solutions d’ingénierie coordonnées', text: 'Sécurité · Performance · Constructibilité · Valeur' },
  domainsTitle: 'Nos domaines d’intervention',
  domains: [
    { title: 'Structures & génie civil', text: 'Développement de solutions structurelles adaptées aux exigences architecturales, aux conditions du sol et aux contraintes constructives.', items: ['Études de fondations', 'Structures en béton armé', 'Structures métalliques', 'Analyse et dimensionnement structurels', 'Réhabilitation structurelle', 'Méthodes de construction'], image: 'structures' },
    { title: 'Fluides, électricité & plomberie', text: 'Développement et coordination des systèmes techniques du bâtiment pour le confort, la sécurité et l’efficacité opérationnelle.', items: ['Systèmes CVC', 'Plomberie et évacuation', 'Distribution électrique', 'Systèmes de protection incendie', 'Gestion technique du bâtiment', 'Coordination des équipements techniques'], image: 'fluides' },
    { title: 'Infrastructures & génie civil', text: 'Développement technique d’infrastructures pour les bâtiments, les espaces urbains et les opérations industrielles.', items: ['Voiries et aménagements extérieurs', 'Réseaux divers', 'Terrassements', 'Gestion des eaux pluviales', 'Faisabilité des infrastructures', 'Coordination technique'], image: 'infrastructures' },
    { title: 'Développement des énergies renouvelables', text: 'Développement de projets et études techniques favorisant l’efficacité des ressources et les infrastructures durables.', items: ['Développement de projets d’énergies renouvelables', 'Études de performance énergétique', 'Faisabilité technique et économique', 'Optimisation énergétique', 'Évaluation des contraintes environnementales', 'Solutions techniques durables'], image: 'energies-renouvelables' },
    { title: 'Conseil technique & optimisation de la valeur', text: 'Évaluation et optimisation des solutions techniques pour améliorer la performance du projet et réduire les dépenses inutiles.', items: ['Audits techniques', 'Revues de constructibilité', 'Solutions techniques alternatives', 'Optimisation des matériaux', 'Analyse des coûts d’ingénierie', 'Évaluation des risques techniques'], image: 'conseil-technique' },
  ],
  methodTitle: 'Notre méthodologie d’ingénierie',
  methodText: 'Nous abordons l’ingénierie comme un processus de décision, et non comme un simple exercice de calcul. Chaque solution technique est évaluée au regard des exigences architecturales, financières, environnementales et opérationnelles du projet.',
  methodLead: 'Un processus clair pour transformer la complexité technique en solutions coordonnées et constructibles.',
  method: [
    { n: '01', title: 'Évaluer', text: 'Comprendre le site, les exigences et les contraintes techniques.' },
    { n: '02', title: 'Analyser', text: 'Évaluer les exigences de performance et identifier les risques potentiels.' },
    { n: '03', title: 'Concevoir', text: 'Développer et dimensionner les solutions techniques adaptées.' },
    { n: '04', title: 'Optimiser', text: 'Comparer les alternatives, coûts, matériaux et méthodes de construction.' },
    { n: '05', title: 'Coordonner', text: 'Résoudre les interfaces entre architecture, structure et systèmes techniques.' },
    { n: '06', title: 'Vérifier', text: 'Examiner les livrables techniques et suivre leur mise en œuvre.' },
  ] as Step[],
  methodClosing: 'Un parcours structuré, de l’évaluation technique à la mise en œuvre vérifiée.',
  principlesTitle: 'Nos principes d’ingénierie',
  principlesText: 'Nos principes d’ingénierie associent précision technique, sécurité et performance à la responsabilité économique et environnementale. Chaque solution est développée dans une perspective de fiabilité à long terme et de valeur pour le projet.',
  principles: [
    { title: 'Sécurité', text: 'Intégrité structurelle et fiabilité technique.' },
    { title: 'Performance', text: 'Systèmes conçus selon des exigences mesurables.' },
    { title: 'Précision', text: 'Calculs rigoureux et documentation technique.' },
    { title: 'Intégration', text: 'Ingénierie coordonnée entre toutes les disciplines.' },
    { title: 'Optimisation', text: 'Utilisation efficace des matériaux et des ressources financières.' },
    { title: 'Durabilité', text: 'Usage responsable des ressources et performance à long terme.' },
  ] as Item[],
  deliverablesTitle: 'Livrables types',
  deliverablesHead: ['Phase du projet', 'Livrables types'],
  deliverables: [
    ['01', 'Faisabilité', 'Évaluations techniques, études préliminaires, rapports de faisabilité'],
    ['02', 'Avant-projet sommaire — APS', 'Concepts techniques, prédimensionnement, options techniques'],
    ['03', 'Avant-projet détaillé — APD', 'Notes de calcul, plans techniques détaillés, sélection des équipements'],
    ['04', 'Coordination technique', 'Plans coordonnés, maquettes BIM, rapports d’interfaces'],
    ['05', 'Consultation — DCE', 'Spécifications, quantitatifs, estimations, plans de consultation'],
    ['06', 'Exécution — EXE', 'Plans d’exécution, plans de ferraillage, schémas d’installation'],
    ['07', 'Travaux', 'Revues techniques, rapports d’inspection, évaluation des matériaux'],
    ['08', 'Réception', 'PV d’essais et de mise en service, revue des dossiers de récolement'],
  ],
  africa: {
    title: 'Ingénierie en Afrique',
    lead: 'L’ingénierie au-delà du bâtiment',
    body: [
      'BOHARCHI GROUP étend ses capacités de développement aux projets d’infrastructures, d’énergies renouvelables et d’eau en Afrique.',
      'En associant expertise technique, partenariats stratégiques et management de projet, nous accompagnons l’identification, l’évaluation de la faisabilité et le développement d’opportunités d’investissement répondant aux besoins croissants du continent en infrastructures et en ressources.',
    ],
  },
};

export const methodologie = {
  code: 'B.04',
  title: 'Méthodologie de projet',
  lead: ['Projets complexes', 'Processus clairs', 'Réalisation maîtrisée'],
  intro: 'Chaque projet commence par la compréhension des ambitions, des contraintes et des objectifs d’investissement du client. Notre méthodologie réunit les enjeux architecturaux, techniques, financiers et opérationnels dans un processus de développement structuré. Chaque phase repose sur des études coordonnées, des responsabilités clairement définies et des jalons de validation essentiels. En anticipant les difficultés et en assurant la continuité entre conception et exécution, nous aidons nos clients à prendre des décisions éclairées, à réduire l’incertitude et à garder la maîtrise de leur projet, de l’investissement initial à la mise en exploitation.',
  methodTitle: 'Notre méthodologie',
  methodText: 'Notre méthodologie intégrée réunit management de projet, architecture et ingénierie tout au long du développement. Chaque phase s’articule autour d’objectifs clairs, de livrables coordonnés et de jalons de validation client, assurant la continuité entre décisions stratégiques et réalisation du projet.',
  stages: [
    { n: '01', title: 'Faisabilité', text: 'Évaluer le site, les objectifs d’investissement et la viabilité.', check: 'Décision d’investissement' },
    { n: '02', title: 'Définition du projet', text: 'Définir le programme, le périmètre, le budget, le planning et les rôles.', check: 'Validation du programme et du cadre' },
    { n: '03', title: 'Conception & ingénierie', text: 'Développer et coordonner les études, les solutions techniques et les coûts.', check: 'Validation de la conception' },
    { n: '04', title: 'Consultation', text: 'Préparer les dossiers, comparer les offres et accompagner l’attribution.', check: 'Attribution des marchés' },
    { n: '05', title: 'Travaux', text: 'Coordonner avancement, qualité, coûts, interfaces et modifications sur site.', check: 'Aptitude à la réception' },
    { n: '06', title: 'Réception & clôture', text: 'Coordonner essais, réserves, dossiers et transition vers l’exploitation.', check: 'Acceptation du client' },
  ] as Step[],
  continuousLabel: 'En continu à toutes les phases',
  continuous: [
    { title: 'Management de projet', text: 'Planning · Coût · Risques' },
    { title: 'Architecture & design', text: 'Intention architecturale · Besoins des usagers' },
    { title: 'Ingénierie', text: 'Faisabilité · Coordination' },
  ] as Item[],
  methodClosing: 'Un processus coordonné, de la première décision à la mise en exploitation.',
  lifecycleTitle: 'Cycle de vie du projet',
  lifecycleText: 'De la faisabilité à la mise en exploitation, le cycle de vie de nos projets établit une progression claire des responsabilités, des livrables et des jalons de validation, plaçant les objectifs d’investissement du client au cœur de chaque décision.',
  lifecycleCenter: { title: 'Cycle de vie du projet', text: 'De l’investissement à l’exploitation' },
  lifecycle: [
    { n: '01', title: 'Faisabilité', items: ['Analyse du site & contraintes techniques', 'Budget initial & potentiel de développement', 'Faisabilité technique et économique'], check: 'Décision d’investissement éclairée' },
    { n: '02', title: 'Définition du projet', items: ['Cahier des charges & programme', 'Budget & planning directeur', 'Missions & responsabilités des consultants'], check: 'Cadre du projet approuvé' },
    { n: '03', title: 'Conception & ingénierie', items: ['Architecture & design intérieur', 'Études techniques & coordination BIM', 'Revues des études & optimisation de la valeur'], check: 'Dossier d’études coordonné' },
    { n: '04', title: 'Consultation', items: ['Dossiers de consultation', 'Analyse technique & financière des offres', 'Appui à la sélection des entreprises'], check: 'Attributions validées par le client' },
    { n: '05', title: 'Travaux', items: ['OPC & coordination pluridisciplinaire', 'Suivi de l’avancement, des coûts et de la qualité', 'Revues techniques & gestion des modifications'], check: 'Aptitude à la réception' },
    { n: '06', title: 'Réception & exploitation', items: ['Coordination des essais & mises en service', 'Réception & suivi des réserves', 'Revue du DOE & des dossiers d’exploitation'], check: 'Acceptation et remise au client' },
  ],
  lifecycleFeedback: 'Le retour d’expérience enrichit les futurs projets.',
  decisionTitle: 'Notre processus décisionnel',
  decisionText: 'Notre processus décisionnel transforme les problématiques du projet en options claires et évaluées. En analysant les impacts, en comparant les alternatives et en structurant la validation client, nous favorisons des décisions rapides et cohérentes avec les objectifs techniques, financiers et opérationnels.',
  decision: [
    { n: '01', title: 'Identifier', text: 'Identifier le problème, la contrainte ou l’opportunité nécessitant une décision.' },
    { n: '02', title: 'Analyser', text: 'Clarifier contexte, causes, contraintes, risques et impacts sur le projet.' },
    { n: '03', title: 'Élaborer les options', text: 'Formuler des alternatives réalistes et des réponses techniques claires.' },
    { n: '04', title: 'Évaluer', text: 'Comparer les impacts sur coûts, délais, qualité, risques et performance opérationnelle.' },
    { n: '05', title: 'Recommander', text: 'Présenter l’option privilégiée, sa justification, ses compromis et la validation client requise.' },
    { n: '06', title: 'Mettre en œuvre & suivre', text: 'Traduire la décision validée en actions coordonnées, documents actualisés et instructions de mise en œuvre. Puis suivre l’exécution, vérifier les résultats et recueillir les retours pour le prochain cycle décisionnel.' },
  ] as Step[],
  decisionValidation: { label: 'Validation par le client', text: 'Options validées · Impacts transparents' },
  decisionCriteria: { label: 'Critères de décision', items: ['Faisabilité technique', 'Impact budget et planning', 'Qualité et performance', 'Risques et constructibilité'] },
  decisionDeliverable: { label: 'Livrable client', text: 'Options claires · impacts visibles · recommandation documentée · validation traçable · plan d’action aligné' },
  continuousMgmtTitle: 'Management de projet continu',
  continuousMgmtText: 'Tout au long du cycle de vie du projet, les activités de management assurent l’alignement du planning, des coûts, de la qualité, des risques et des objectifs du client. Ce contrôle continu maintient les décisions en phase avec les réalités de la réalisation à chaque étape.',
  continuousMgmtCenter: { title: 'Maîtrise du projet', text: 'Pilotage continu de l’ensemble du développement et de la réalisation' },
  activities: [
    { title: 'Planification', text: 'Maîtrise du planning, phasage et gestion des jalons.' },
    { title: 'Coordination', text: 'Alignement des équipes architecture, ingénierie et réalisation.' },
    { title: 'Maîtrise des coûts', text: 'Suivi du budget, des engagements et évaluation des impacts financiers.' },
    { title: 'Interface client', text: 'Validation, arbitrage et alignement sur les objectifs.' },
    { title: 'Reporting', text: 'Visibilité sur l’avancement, suivi des problèmes et aide à la décision.' },
    { title: 'Qualité & risques', text: 'Assurance qualité, revues techniques et anticipation des risques.' },
  ] as Item[],
  activitiesClosing: 'Ces activités se poursuivent durant la faisabilité, les études, la consultation, les travaux et la réception. Elles assurent la continuité entre objectifs stratégiques, décisions techniques et mise en exploitation.',
  valueTitle: 'Valeur pour le client',
  valueText: 'Notre méthodologie apporte au client davantage de clarté, de maîtrise et de coordination tout au long du développement. Le projet est ainsi plus facile à piloter, moins exposé aux risques évitables et plus cohérent avec ses objectifs initiaux.',
  benefitsLabel: 'Les bénéfices pour le client',
  benefitsLead: 'Plus de clarté, de maîtrise et de cohérence entre la vision et la réalisation.',
  benefits: [
    { title: 'Décisions claires', text: 'Des informations structurées et des options évaluées pour des décisions plus rapides et éclairées.' },
    { title: 'Visibilité des délais', text: 'Jalons, points critiques et avancement restent visibles tout au long du cycle de vie du projet.' },
    { title: 'Maîtrise des coûts', text: 'Les impacts budgétaires sont identifiés en amont pour mieux répartir les ressources et limiter les coûts évitables.' },
    { title: 'Réduction des risques', text: 'Les difficultés sont anticipées, évaluées et traitées avant de devenir critiques pour le projet.' },
    { title: 'Meilleure coordination', text: 'Les équipes architecture, ingénierie et réalisation restent alignées sur des objectifs et responsabilités partagés.' },
    { title: 'Réalisation maîtrisée', text: 'Le projet avance avec une gouvernance plus claire, une meilleure traçabilité et une confiance accrue dans le résultat.' },
  ] as Item[],
};

export const gouvernance = {
  code: 'B.05',
  title: 'Gouvernance & reporting',
  lead: ['Gouvernance claire', 'Réalisation responsable'],
  body: [
    'Une gouvernance efficace repose sur des responsabilités clairement définies, des informations fiables et des décisions prises au bon moment. BOHARCHI GROUP établit un cadre de pilotage structuré reliant investisseurs, consultants, entreprises et exploitants tout au long du développement.',
    'Grâce au suivi continu, à la communication coordonnée et au reporting transparent, nous offrons aux clients la visibilité nécessaire pour comprendre la performance du projet, anticiper les difficultés et garder la maîtrise de leur investissement.',
  ],
  structureTitle: 'Structure de gouvernance du projet',
  structureText: 'En tant qu’interface centrale de coordination, nous relions les intervenants, facilitons les échanges d’informations et accompagnons les décisions du client, dans le respect des responsabilités contractuelles de chaque partie mandatée.',
  structure: {
    client: { title: 'Client / investisseur', text: 'Orientation stratégique & prise de décision' },
    core: { title: 'BOHARCHI GROUP', text: 'Gouvernance & coordination du projet', tags: 'Suivre · Évaluer · Recommander · Rendre compte' },
    parties: [
      { title: 'Architectes & designers', text: 'Conception' },
      { title: 'Ingénieurs & consultants', text: 'Études techniques' },
      { title: 'Entreprises & fournisseurs', text: 'Exécution' },
      { title: 'Exploitants & usagers', text: 'Besoins opérationnels' },
    ] as Item[],
    shared: { title: 'Informations partagées & maîtrise du projet', text: 'Planning · Budget · Qualité · Risques · Décisions' },
    outcome: 'Réalisation coordonnée du projet',
  },
  principlesTitle: 'Nos principes de gouvernance',
  principlesText: 'Nos principes de gouvernance favorisent transparence, responsabilité et collaboration, garantissant la cohérence des informations et décisions du projet avec les intérêts du client.',
  principles: [
    { title: 'Transparence', text: 'Informations claires et accessibles.' },
    { title: 'Responsabilité', text: 'Rôles et responsabilités clairement définis.' },
    { title: 'Communication', text: 'Échange structuré d’informations.' },
    { title: 'Traçabilité', text: 'Actions et décisions documentées.' },
    { title: 'Indépendance', text: 'Conseil objectif protégeant les intérêts du client.' },
    { title: 'Alignement', text: 'Objectifs partagés entre toutes les disciplines.' },
  ] as Item[],
  reportingTitle: 'Méthodologie de reporting',
  reportingText: 'Le reporting transforme les informations du projet en données exploitables. En identifiant les écarts et les risques et en suivant les décisions, nous aidons le client à comprendre non seulement l’état du projet, mais aussi les prochaines actions à entreprendre.',
  reportingCenter: { title: 'Intelligence du projet', text: 'Reporting continu' },
  reporting: [
    { n: '01', title: 'Collecter', text: 'Informations du projet' },
    { n: '02', title: 'Vérifier', text: 'Valider les données' },
    { n: '03', title: 'Analyser', text: 'Identifier les écarts' },
    { n: '04', title: 'Rendre compte', text: 'Communiquer les constats' },
    { n: '05', title: 'Décider', text: 'Convenir des actions' },
    { n: '06', title: 'Suivre', text: 'Suivre la résolution' },
  ] as Step[],
  toolsTitle: 'Nos outils de pilotage & reporting',
  toolsText: 'Nous mettons en œuvre des solutions de pilotage numérique adaptées à l’ampleur, à la complexité et aux besoins d’information de chaque projet. Du suivi de chantier par NFC à la coordination BIM et aux tableaux de bord connectés au cloud, nos technologies relient observations de terrain, documentation technique et informations de pilotage, offrant au client davantage de visibilité, de traçabilité et de maîtrise tout au long du développement.',
  tools: [
    { title: 'Tableau de bord direction', text: 'Performance du projet, KPI, jalons et décisions.' },
    { title: 'Planning directeur', text: 'Jalons, dépendances et suivi du chemin critique.' },
    { title: 'Suivi financier', text: 'Budgets, engagements et prévisions de dépenses.' },
    { title: 'Registres des risques & actions', text: 'Risques, actions, responsables et échéances de résolution.' },
    { title: 'Rapports d’avancement', text: 'Observations, photos et avancement des travaux.' },
    { title: 'Suivi des livrables & décisions', text: 'Soumissions, revues et validations en attente.' },
  ] as Item[],
  frequencyTitle: 'Fréquence du reporting',
  frequencyText: 'La fréquence du reporting et les canaux de communication sont définis selon l’ampleur, la complexité et les exigences opérationnelles de chaque mission.',
  frequencyHead: ['Fréquence', 'Communication & livrables'],
  frequency: [
    ['Quotidien', 'Observations de chantier et points critiques.'],
    ['Hebdomadaire', 'Rapports d’avancement, réunions de coordination et registres d’actions.'],
    ['Mensuel', 'Tableau de bord de direction, situation financière et revue du planning.'],
    ['Jalons clés', 'Revues des études, évaluations techniques et dossiers de validation.'],
    ['Selon les besoins', 'Alertes risques, demandes de modifications et notes de décision.'],
    ['Réception', 'Rapports finaux, réserves en cours et état de la documentation.'],
  ],
  raciTitle: 'Gestion des responsabilités — RACI',
  raciText: 'Des responsabilités claires réduisent l’ambiguïté et améliorent la collaboration. Nos matrices définissent qui agit, qui valide, qui contribue et qui doit rester informé tout au long du projet.',
  raciLegend: [
    { title: 'R', text: 'Réalisateur', note: 'Exécute la tâche.' },
    { title: 'A', text: 'Approbateur', note: 'Répond du résultat.' },
    { title: 'C', text: 'Consulté', note: 'Apporte son expertise.' },
    { title: 'I', text: 'Informé', note: 'Reçoit l’information.' },
  ],
  raciHead: ['Activité', 'Client', 'BOHARCHI', 'Architecte', 'BET', 'Entreprise'],
  raci: [
    ['Objectifs du projet', 'A', 'R', 'C', 'C', 'I'],
    ['Programme du projet', 'A', 'R', 'C', 'C', 'I'],
    ['Études architecturales', 'C', 'C', 'A/R', 'C', 'I'],
    ['Études techniques', 'I', 'C', 'C', 'A/R', 'I'],
    ['Coordination du projet', 'I', 'A/R', 'C', 'C', 'C'],
    ['Validation du budget', 'A', 'R', 'C', 'C', 'I'],
    ['Exécution des travaux', 'I', 'C', 'C', 'C', 'A/R'],
    ['Reporting d’avancement', 'I', 'A/R', 'C', 'C', 'C'],
    ['Réception finale', 'A', 'R', 'C', 'C', 'C'],
  ],
  raciNote: 'Matrice indicative — adaptée aux missions contractuelles et responsabilités réglementaires. A/R = Approbateur et réalisateur. BET = Bureau d’études techniques.',
  escalationTitle: 'Remontée & gestion des problèmes',
  escalationText: 'Les problèmes sont résolus au niveau de responsabilité approprié. Lorsqu’un sujet affecte les objectifs d’investissement, les engagements contractuels ou les jalons majeurs, il est remonté avec des options évaluées et des recommandations claires.',
  escalation: [
    { n: '01', title: 'Niveau opérationnel', text: 'Coordination courante et points de chantier.' },
    { n: '02', title: 'Niveau technique', text: 'Résolution des points d’ingénierie et de conception.' },
    { n: '03', title: 'Niveau management', text: 'Impacts sur coûts, délais et contrats.' },
    { n: '04', title: 'Décision client', text: 'Validations stratégiques et d’investissement.' },
  ] as Step[],
};

/* ───────────────────────── C · EXPÉRIENCE ───────────────────────── */

export const references = {
  code: 'C.01',
  title: 'Nos références',
  lead: ['Une expérience pluridisciplinaire', 'Une expertise sans frontières'],
  body: [
    'BOHARCHI GROUP réunit une expérience pluridisciplinaire en architecture, ingénierie et management de projet en Europe et en Afrique.',
    'De l’hôtellerie de luxe et des opérations résidentielles aux systèmes techniques complexes et aux infrastructures, notre expertise collective repose sur l’expérience pratique, la résolution de problèmes techniques et la réalisation coordonnée des projets.',
  ],
  sectorsTitle: 'Secteurs d’expérience',
  sectors: [
    { title: 'Hôtellerie', text: 'Hôtels, resorts & équipements de loisirs' },
    { title: 'Immobilier', text: 'Opérations résidentielles & mixtes' },
    { title: 'Tertiaire', text: 'Bureaux & espaces commerciaux' },
    { title: 'Industrie', text: 'Installations industrielles & techniques' },
    { title: 'Santé', text: 'Hôpitaux & établissements médicaux' },
    { title: 'Infrastructure', text: 'Génie civil, énergie & eau' },
  ] as Item[],
  quote: 'L’expérience ne se mesure pas seulement à ce qui a été construit, mais à la complexité des défis relevés.',
};

export const projets = {
  code: 'C.02',
  title: 'Projets sélectionnés',
  lead: ['Expertise éprouvée', 'Expérience construite'],
  body: 'BOHARCHI GROUP s’appuie sur l’expérience collective de son équipe pluridisciplinaire, regroupant plus de 40 références de projets et plusieurs programmes de développement technique sur quatre continents. Associant expérience internationale et expertise en architecture, ingénierie et management de projet, nos références sélectionnées démontrent notre capacité à répondre à des exigences de conception complexes, à coordonner les disciplines techniques et à piloter des projets exigeants.',
  currentTitle: 'Projets en cours',
  currentText: 'BOHARCHI GROUP intervient actuellement sur d’importantes opérations hôtelières au Maroc, apportant son expertise pluridisciplinaire aux hôtels de luxe, aux resorts et aux projets de rénovation.',
  currentFigures: [
    { value: '04', label: 'Références de projets en cours' },
    { value: '03', label: 'Villes' },
    { value: '100%', label: 'Secteur hôtelier' },
  ],
  registerTitle: 'Références de projets',
  figuresText: 'BOHARCHI GROUP associe expérience internationale, expertise pluridisciplinaire et réseau croissant de partenaires stratégiques. Ces chiffres reflètent nos capacités collectives et notre aptitude à mobiliser les ressources adaptées à des projets d’ampleur et de complexité variées.',
};

export const figures = [
  { value: 40, suffix: '+', pad: 2, label: 'Références de projets & programmes' },
  { value: 14, suffix: '', pad: 2, label: 'Membres de l’équipe' },
  { value: 4, suffix: '', pad: 2, label: 'Continents' },
  { value: 6, suffix: '', pad: 2, label: 'Domaines d’expertise' },
  { value: 10, suffix: '+', pad: 2, label: 'Secteurs d’expérience' },
  { value: 12, suffix: '+', pad: 2, label: 'Partenaires stratégiques' },
];

export const expertiseTechnique = {
  code: 'C.03',
  title: 'Expertise technique',
  lead: ['Intelligence technique', 'Précision constructive'],
  body: [
    'BOHARCHI GROUP associe compréhension architecturale et expertise en ingénierie pour développer des solutions techniquement fiables, constructibles et économiquement optimisées.',
    'Notre approche pluridisciplinaire relie l’ambition de conception à la réalité de la construction.',
  ],
  portfolioTitle: 'Portfolio technique',
  portfolioText: 'Chaque solution technique est développée en tenant compte de la performance, de l’efficacité des matériaux, de la constructibilité et des exigences d’exploitation à long terme.',
  portfolio: [
    { title: 'Façades & enveloppes', text: 'Façades complexes, revêtements et systèmes vitrés.' },
    { title: 'Détails d’exécution', text: 'Interfaces matériaux, assemblages et détails d’exécution.' },
    { title: 'BIM & conception paramétrique', text: 'Géométrie complexe et modélisation pluridisciplinaire.' },
    { title: 'Systèmes structurels', text: 'Béton, acier et optimisation structurelle.' },
    { title: 'Systèmes techniques du bâtiment', text: 'Intégration des fluides, électricité et interfaces techniques.' },
    { title: 'Intérieurs sur mesure', text: 'Mobilier sur mesure, finitions et aménagements architecturaux.' },
  ] as Item[],
  drawings: [
    { title: 'Coordination pluridisciplinaire', image: 'coordination-pluridisciplinaire' },
    { title: 'Géométrie complexe', image: 'geometrie-complexe' },
    { title: 'Ingénierie des façades', image: 'ingenierie-facades' },
    { title: 'Détails d’aménagement intérieur', image: 'details-amenagement' },
  ],
};

export const chantier = {
  code: 'C.04',
  title: 'Management de chantier',
  menuTitle: 'Suivi de chantier',
  lead: ['Présence sur site', 'Maîtrise de l’exécution'],
  body: 'BOHARCHI GROUP maintient un lien direct entre les décisions de conception et les activités de construction grâce au management de chantier, à la coordination technique et au suivi continu. Notre approche vise à anticiper les difficultés, résoudre les interfaces techniques et protéger les objectifs du client tout au long des travaux.',
  siteTitle: 'Expertise sur site',
  siteText: 'Chaque observation de chantier alimente un processus structuré d’évaluation, de coordination et de suivi, garantissant que les problèmes identifiés sont documentés, attribués et suivis jusqu’à leur résolution.',
  site: [
    { title: 'Supervision de chantier', text: 'Suivi des travaux et inspections de terrain.' },
    { title: 'Coordination technique', text: 'Coordination entre entreprises et consultants.' },
    { title: 'Suivi de l’avancement', text: 'Suivi du planning et contrôle des jalons.' },
    { title: 'Contrôle qualité', text: 'Suivi de la mise en œuvre, des matériaux et de la conformité.' },
    { title: 'Suivi HSE', text: 'Suivi des exigences de santé, sécurité et environnement.' },
    { title: 'Résolution des problèmes', text: 'Résolution des points techniques et actions correctives.' },
  ] as Item[],
};

export const pourquoi = {
  code: 'C.05',
  title: 'Pourquoi BOHARCHI ?',
  lead: ['Plus qu’une expertise', 'Un engagement pour votre investissement'],
  body: 'BOHARCHI GROUP associe vision stratégique, intelligence architecturale et expertise technique au sein d’un cadre de pilotage unique. Notre approche va au-delà du conseil conventionnel. Nous anticipons les difficultés, remettons en question les complexités inutiles et accompagnons les décisions éclairées qui protègent l’investissement du client.',
  distinctTitle: 'Ce qui nous distingue',
  distinct: [
    { title: 'Expertise intégrée', text: 'Architecture, ingénierie et management en synergie.' },
    { title: 'Intérêts du client', text: 'Conseil indépendant axé sur la protection de votre investissement.' },
    { title: 'Management proactif', text: 'Identifier les risques avant qu’ils ne deviennent coûteux.' },
    { title: 'Optimisation de l’investissement', text: 'Équilibrer coûts, performance et valeur à long terme.' },
    { title: 'Expérience internationale', text: 'Expertise internationale associée à la connaissance du marché local.' },
    { title: 'Intelligence numérique', text: 'Technologies connectées au service de décisions éclairées.' },
    { title: 'Compréhension opérationnelle', text: 'Relier ambition architecturale, réalités constructives et opérationnelles.' },
    { title: 'Ressources adaptables', text: 'Expertises et ressources adaptées à la complexité de chaque projet.' },
    { title: 'Responsabilité directe', text: 'Responsabilités claires et communication transparente.' },
  ] as Item[],
  valueTitle: 'La valeur que nous apportons',
  value: [
    { n: '01', title: 'Davantage de clarté.', text: 'Des décisions d’investissement mieux éclairées.' },
    { n: '02', title: 'Moins d’incertitude.', text: 'Identification précoce des risques et contraintes.' },
    { n: '03', title: 'Une maîtrise renforcée.', text: 'Visibilité continue sur coûts, délais et qualité.' },
    { n: '04', title: 'Une meilleure coordination.', text: 'Moins de conflits techniques et de retards évitables.' },
    { n: '05', title: 'Une valeur à long terme.', text: 'Des solutions alignées sur les objectifs opérationnels et d’investissement.' },
  ] as Step[],
  network: 'BOHARCHI GROUP évolue au sein d’un réseau établi de groupes hôteliers internationaux, d’investisseurs, de bureaux d’études, d’entreprises de construction et d’entreprises spécialisées. Ces relations professionnelles renforcent nos capacités pluridisciplinaires et notre aptitude à coordonner des projets complexes.',
  logos: [
    { file: 'infracorp-barcelo', alt: 'Infracorp et Barceló Hotel Group' },
    { file: 'joussour-sococonsult', alt: 'Joussour et Sococonsult' },
    { file: 'patrick-genard', alt: 'Patrick Genard & Asociados' },
    { file: 'ventec-sampol-infrasys', alt: 'Ventec, Sampol et Infra Sys' },
    { file: 'martinez-otero-sabin-montero-abanda', alt: 'Martínez Otero, Sabin Montero et Abanda' },
    { file: 'isaba', alt: 'Isaba' },
    { file: 'poima', alt: 'Poima' },
    { file: 'rachi-built', alt: 'Rachi Built' },
    { file: 'tecnitas', alt: 'Tecnitas' },
  ],
};

export const contact = {
  code: 'C.06',
  title: 'Contact',
  lead: ['Votre prochaine ambition', 'Notre prochain défi'],
};
