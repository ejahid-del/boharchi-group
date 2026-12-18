// Current projects and project register, from the official English BOHARCHI GROUP brochure (pp. 37–39).
// Project names, places and periods exactly as in the brochure; sectors and scopes stored in sentence case,
// as in references.ts. Words split across table lines rejoined ("Telecommuni-cations", "2019–2022*").

export type Reference = { n: number; period: string; project: string; place: string; sector: string; scope: string };
export type Current = { project: string; place: string; year: string; mission: string; detail: string };

export const current: Current[] = [
  { project: "The Ritz-Carlton Marrakech — Royal Ranches", place: "Marrakech", year: "2026", mission: "AMO / Project management", detail: "Luxury hospitality development" },
  { project: "Four Seasons Malabata", place: "Tangier", year: "2026", mission: "To be confirmed", detail: "Mission under definition" },
  { project: "Allegro Agadir", place: "Agadir", year: "2026", mission: "Renovation / Project management", detail: "Hospitality renovation programme" },
  { project: "Barceló Palmeraie Oasis Resort", place: "Marrakech", year: "2026", mission: "AMO / PM / Technical coordination", detail: "Kids Club, playground & splash park scope" },
];

export const register: Reference[] = [
  { n: 1, period: "2026", project: "The Ritz-Carlton Marrakech — Royal Ranches", place: "Marrakech, Morocco", sector: "Luxury hospitality", scope: "AMO / Project management" },
  { n: 2, period: "2026", project: "Four Seasons Malabata", place: "Tangier, Morocco", sector: "Luxury hospitality", scope: "To be confirmed" },
  { n: 3, period: "2026", project: "Barceló Palmeraie — Kids Club & Splash Park", place: "Marrakech, Morocco", sector: "Hospitality & leisure", scope: "AMO / PM / Technical coordination" },
  { n: 4, period: "2026", project: "Allegro Agadir", place: "Agadir, Morocco", sector: "Hospitality", scope: "Renovation / Project management" },
  { n: 5, period: "2026", project: "Royal Hideaway Fès", place: "Fès, Morocco", sector: "Luxury hospitality", scope: "AMO / PM" },
  { n: 6, period: "2026", project: "Occidental Agdal Rabat", place: "Rabat, Morocco", sector: "Hospitality", scope: "AMO / PM" },
  { n: 7, period: "2026", project: "Private Villa — 250 m²", place: "Dar Bouazza, Morocco", sector: "Luxury residential", scope: "Interior design" },
  { n: 8, period: "2025–2026", project: "Royal Hideaway Rabat", place: "Rabat, Morocco", sector: "Luxury hospitality", scope: "AMO / PM" },
  { n: 9, period: "2024–2026", project: "Royal Hideaway Casablanca", place: "Casablanca, Morocco", sector: "Luxury hospitality", scope: "AMO / PM / Interior design of rooms & suites / Art design" },
  { n: 10, period: "2024–2025", project: "Barceló Palmeraie Oasis Resort", place: "Marrakech, Morocco", sector: "Luxury hospitality", scope: "AMO / PM" },
  { n: 11, period: "2024", project: "ONCORAD Hospital", place: "Casablanca, Morocco", sector: "Healthcare", scope: "Architecture / BIM" },
  { n: 12, period: "2024", project: "Mohammed V International Airport Extension", place: "Casablanca, Morocco", sector: "Airport infrastructure", scope: "Architecture / Coordination" },
  { n: 13, period: "2024", project: "Mohammed V Stadium Renovation", place: "Casablanca, Morocco", sector: "Sports", scope: "Architecture / Coordination" },
  { n: 14, period: "2023–2024", project: "Moulay Hassan Stadium", place: "Rabat, Morocco", sector: "Sports", scope: "Architecture / Parametric design" },
  { n: 15, period: "2023–2024", project: "Palais des Sports", place: "Rabat, Morocco", sector: "Sports", scope: "Architecture / Façade design" },
  { n: 16, period: "2023", project: "Luxury Apartment CFC — 175 m²", place: "Casablanca, Morocco", sector: "Luxury residential", scope: "Interior design / Coordination" },
  { n: 17, period: "2023", project: "Luxury Villa — 380 m²", place: "Bouskoura, Morocco", sector: "Luxury residential", scope: "Interior design / Coordination" },
  { n: 18, period: "2023", project: "Barceló Tanger", place: "Tangier, Morocco", sector: "Hospitality", scope: "Opening management" },
  { n: 19, period: "2022–2023", project: "Tangier Corniche", place: "Tangier, Morocco", sector: "Urban development", scope: "Architecture / BIM" },
  { n: 20, period: "2022–2023", project: "Azalaï Hotel", place: "Congo", sector: "Hospitality", scope: "Feasibility / Architectural concept" },
  { n: 21, period: "2022", project: "The Joker Restaurant by Milos", place: "Casablanca, Morocco", sector: "Food & beverage", scope: "Design / Project coordination" },
  { n: 22, period: "2022", project: "Milos Restaurant", place: "Casablanca, Morocco", sector: "Food & beverage", scope: "Interior design / Restaurant redesign" },
  { n: 23, period: "2021", project: "Luxury Villa Ibiza", place: "Ibiza, Spain", sector: "Luxury residential", scope: "Architecture / Interior design" },
  { n: 24, period: "2021", project: "Air Liquide Campus Renovation", place: "France", sector: "Industrial / Workplace", scope: "DET / Technical coordination" },
  { n: 25, period: "2020", project: "Saint-Clair-de-la-Tour School", place: "France", sector: "Education", scope: "OPC / Planning" },
  { n: 26, period: "2019–2022*", project: "Lanzarote Urban Belt", place: "Lanzarote, Spain", sector: "Urban development", scope: "Architecture / Landscape" },
  { n: 27, period: "2019–2022*", project: "Chinese Traditional Art Museum", place: "Shanghai, China", sector: "Cultural", scope: "Architecture / Competition" },
  { n: 28, period: "2019–2022*", project: "Santa Justa Railway Station", place: "Seville, Spain", sector: "Railway infrastructure", scope: "Architecture / Coordination" },
  { n: 29, period: "2019", project: "Hotel Kivir", place: "Seville, Spain", sector: "Boutique hospitality", scope: "Architecture / Interior design" },
  { n: 30, period: "2018–2019", project: "Development of 50+ Commercialised Products — PCL", place: "Orlando, USA", sector: "Product development", scope: "Industrial design / Product development" },
  { n: 31, period: "2018 onwards*", project: "Drôme-Ardèche Fibre-Optic Network — 100 Municipalities", place: "France", sector: "Telecommunications", scope: "Engineering / OPC / DET" },
  { n: 32, period: "2018", project: "Grand Stadium of Casablanca — World Cup 2026 Bid", place: "Casablanca, Morocco", sector: "Sports", scope: "Architecture / Winning competition" },
  { n: 33, period: "2018", project: "Residential Development — 84 Housing Units", place: "Chambéry, France", sector: "Residential", scope: "Construction management / OPC" },
  { n: 34, period: "2017–2021", project: "DÉDALO — Construction 3D Printing", place: "Seville, Spain", sector: "Research & innovation", scope: "R&D / Construction technology" },
  { n: 35, period: "2017–2018", project: "CHAVZA — Construction Material Systems", place: "Seville, Spain", sector: "Research & innovation", scope: "Materials / Technical optimisation" },
  { n: 36, period: "2017", project: "Atlético de Madrid Headquarters", place: "Madrid, Spain", sector: "Corporate / Workplace", scope: "Architecture / Interior design" },
  { n: 37, period: "2017", project: "SUD 2 Gerontology Centre", place: "Échirolles, France", sector: "Healthcare", scope: "Construction management / Handover" },
  { n: 38, period: "2017", project: "New Tarare Hospital", place: "Tarare, France", sector: "Healthcare", scope: "Construction management" },
  { n: 39, period: "2016", project: "Hotel Mercer Sevilla — Casa Palacio Castelar", place: "Seville, Spain", sector: "Luxury hospitality / Heritage", scope: "Architecture / Rehabilitation" },
  { n: 40, period: "2016", project: "R+6 Residential Building", place: "Rabat, Morocco", sector: "Residential", scope: "Structural engineering" },
  { n: 41, period: "2016", project: "Tangier University Hospital — CHU", place: "Tangier, Morocco", sector: "Healthcare", scope: "Structural engineering" },
  { n: 42, period: "2015–2016", project: "AYESA — Public & Railway Infrastructure", place: "Seville, Spain", sector: "Infrastructure", scope: "Architecture / Technical coordination" },
];

export const registerNote = "* Exact project dates to be confirmed.";
