// Tableaux « Projets en cours » et « Références de projets » de la plaquette (p. 36 à 38),
// transcrits puis contre-vérifiés ligne par ligne.

export type Reference = { n: number; period: string; project: string; place: string; sector: string; scope: string };
export type Current = { project: string; place: string; year: string; mission: string; detail: string };

export const current: Current[] = [
  { project: "The Ritz-Carlton Marrakech — Royal Ranches", place: "Marrakech", year: "2026", mission: "AMO / Management de projet", detail: "Développement hôtelier de luxe" },
  { project: "Four Seasons Malabata", place: "Tanger", year: "2026", mission: "À confirmer", detail: "Mission en cours de définition" },
  { project: "Allegro Agadir", place: "Agadir", year: "2026", mission: "Rénovation / Management de projet", detail: "Programme de rénovation hôtelière" },
  { project: "Barceló Palmeraie Oasis Resort", place: "Marrakech", year: "2026", mission: "AMO / PM / Coordination technique", detail: "Kids Club, aire de jeux & splash park" },
];

export const register: Reference[] = [
  { n: 1, period: "2026", project: "The Ritz-Carlton Marrakech — Royal Ranches", place: "Marrakech, Maroc", sector: "Hôtellerie de luxe", scope: "AMO / Management de projet" },
  { n: 2, period: "2026", project: "Four Seasons Malabata", place: "Tanger, Maroc", sector: "Hôtellerie de luxe", scope: "À confirmer" },
  { n: 3, period: "2026", project: "Barceló Palmeraie — Kids Club & Splash Park", place: "Marrakech, Maroc", sector: "Hôtellerie & loisirs", scope: "AMO / PM / Coordination technique" },
  { n: 4, period: "2026", project: "Allegro Agadir", place: "Agadir, Maroc", sector: "Hôtellerie", scope: "Rénovation / Management de projet" },
  { n: 5, period: "2026", project: "Royal Hideaway Fès", place: "Fès, Maroc", sector: "Hôtellerie de luxe", scope: "AMO / PM" },
  { n: 6, period: "2026", project: "Occidental Agdal Rabat", place: "Rabat, Maroc", sector: "Hôtellerie", scope: "AMO / PM" },
  { n: 7, period: "2026", project: "Villa privée — 250 m²", place: "Dar Bouazza, Maroc", sector: "Résidentiel de luxe", scope: "Design intérieur" },
  { n: 8, period: "2025–2026", project: "Royal Hideaway Rabat", place: "Rabat, Maroc", sector: "Hôtellerie de luxe", scope: "AMO / PM" },
  { n: 9, period: "2024–2026", project: "Royal Hideaway Casablanca", place: "Casablanca, Maroc", sector: "Hôtellerie de luxe", scope: "AMO / PM / Design intérieur chambres & suites / Art design" },
  { n: 10, period: "2024–2025", project: "Barceló Palmeraie Oasis Resort", place: "Marrakech, Maroc", sector: "Hôtellerie de luxe", scope: "AMO / PM" },
  { n: 11, period: "2024", project: "Hôpital ONCORAD", place: "Casablanca, Maroc", sector: "Santé", scope: "Architecture / BIM" },
  { n: 12, period: "2024", project: "Extension de l’aéroport international Mohammed V", place: "Casablanca, Maroc", sector: "Infrastructure aéroportuaire", scope: "Architecture / Coordination" },
  { n: 13, period: "2024", project: "Rénovation du stade Mohammed V", place: "Casablanca, Maroc", sector: "Sport", scope: "Architecture / Coordination" },
  { n: 14, period: "2023–2024", project: "Stade Moulay Hassan", place: "Rabat, Maroc", sector: "Sport", scope: "Architecture / Conception paramétrique" },
  { n: 15, period: "2023–2024", project: "Palais des Sports", place: "Rabat, Maroc", sector: "Sport", scope: "Architecture / Façades" },
  { n: 16, period: "2023", project: "Appartement de luxe CFC — 175 m²", place: "Casablanca, Maroc", sector: "Résidentiel de luxe", scope: "Design intérieur / Coordination" },
  { n: 17, period: "2023", project: "Villa de luxe — 380 m²", place: "Bouskoura, Maroc", sector: "Résidentiel de luxe", scope: "Design intérieur / Coordination" },
  { n: 18, period: "2023", project: "Barceló Tanger", place: "Tanger, Maroc", sector: "Hôtellerie", scope: "Management de l’ouverture" },
  { n: 19, period: "2022–2023", project: "Corniche de Tanger", place: "Tanger, Maroc", sector: "Aménagement urbain", scope: "Architecture / BIM" },
  { n: 20, period: "2022–2023", project: "Hôtel Azalaï", place: "Congo", sector: "Hôtellerie", scope: "Faisabilité / Concept architectural" },
  { n: 21, period: "2022", project: "The Joker Restaurant by Milos", place: "Casablanca, Maroc", sector: "Restauration & boissons", scope: "Design / Coordination de projet" },
  { n: 22, period: "2022", project: "Restaurant Milos", place: "Casablanca, Maroc", sector: "Restauration & boissons", scope: "Design intérieur / Refonte du restaurant" },
  { n: 23, period: "2021", project: "Villa de luxe Ibiza", place: "Ibiza, Espagne", sector: "Résidentiel de luxe", scope: "Architecture / Design intérieur" },
  { n: 24, period: "2021", project: "Rénovation du campus Air Liquide", place: "France", sector: "Industrie / Bureaux", scope: "DET / Coordination technique" },
  { n: 25, period: "2020", project: "École Saint-Clair-de-la-Tour", place: "France", sector: "Éducation", scope: "OPC / Planning" },
  { n: 26, period: "2019–2022*", project: "Ceinture urbaine de Lanzarote", place: "Lanzarote, Espagne", sector: "Aménagement urbain", scope: "Architecture / Paysage" },
  { n: 27, period: "2019–2022*", project: "Musée d’art traditionnel chinois", place: "Shanghai, Chine", sector: "Culture", scope: "Architecture / Concours" },
  { n: 28, period: "2019–2022*", project: "Gare de Santa Justa", place: "Séville, Espagne", sector: "Infrastructure ferroviaire", scope: "Architecture / Coordination" },
  { n: 29, period: "2019", project: "Hôtel Kivir", place: "Séville, Espagne", sector: "Hôtellerie boutique", scope: "Architecture / Design intérieur" },
  { n: 30, period: "2018–2019", project: "Développement de plus de 50 produits commercialisés — PCL", place: "Orlando, USA", sector: "Développement de produits", scope: "Design industriel / Développement de produits" },
  { n: 31, period: "2018 et après*", project: "Réseau fibre optique Drôme-Ardèche — 100 communes", place: "France", sector: "Télécommunications", scope: "Ingénierie / OPC / DET" },
  { n: 32, period: "2018", project: "Grand Stade de Casablanca — Candidature Mondial 2026", place: "Casablanca, Maroc", sector: "Sport", scope: "Architecture / Concours lauréat" },
  { n: 33, period: "2018", project: "Opération résidentielle — 84 logements", place: "Chambéry, France", sector: "Résidentiel", scope: "Management des travaux / OPC" },
  { n: 34, period: "2017–2021", project: "DÉDALO — Impression 3D dans la construction", place: "Séville, Espagne", sector: "Recherche & innovation", scope: "R&D / Technologie constructive" },
  { n: 35, period: "2017–2018", project: "CHAVZA — Systèmes de matériaux de construction", place: "Séville, Espagne", sector: "Recherche & innovation", scope: "Matériaux / Optimisation technique" },
  { n: 36, period: "2017", project: "Siège de l’Atlético de Madrid", place: "Madrid, Espagne", sector: "Entreprise / Bureaux", scope: "Architecture / Design intérieur" },
  { n: 37, period: "2017", project: "Centre de gérontologie SUD 2", place: "Échirolles, France", sector: "Santé", scope: "Management des travaux / Réception" },
  { n: 38, period: "2017", project: "Nouvel hôpital de Tarare", place: "Tarare, France", sector: "Santé", scope: "Management des travaux" },
  { n: 39, period: "2016", project: "Hôtel Mercer Sevilla — Casa Palacio Castelar", place: "Séville, Espagne", sector: "Hôtellerie de luxe / Patrimoine", scope: "Architecture / Réhabilitation" },
  { n: 40, period: "2016", project: "Immeuble résidentiel R+6", place: "Rabat, Maroc", sector: "Résidentiel", scope: "Ingénierie structurelle" },
  { n: 41, period: "2016", project: "Centre hospitalier universitaire de Tanger — CHU", place: "Tanger, Maroc", sector: "Santé", scope: "Ingénierie structurelle" },
  { n: 42, period: "2015–2016", project: "AYESA — Infrastructures publiques et ferroviaires", place: "Séville, Espagne", sector: "Infrastructure", scope: "Architecture / Coordination technique" },
];

export const registerNote = "* Dates exactes des projets à confirmer.";
